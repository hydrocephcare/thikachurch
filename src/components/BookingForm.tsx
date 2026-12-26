import { useEffect, useState, type FormEvent } from "react";
import { onAuthStateChanged, signInWithPopup, type User } from "firebase/auth";
import { firebaseAuth, googleProvider } from "@/integrations/firebase/client";
import { FormResult, SelectField, TextArea, TextField } from "@/components/form";
import { saveOrder, whatsappMessage, type FormStatus } from "@/lib/submit";

const empty = { name: "", phone: "", business: "", projectType: "", date: "", time: "", message: "" };
const types = ["Business website", "Online shop", "School or education platform", "Church or organisation website", "Portfolio or personal brand", "Custom web application", "Marketplace or classifieds", "Website redesign", "Other"];
const times = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];

export default function BookingForm() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [signInError, setSignInError] = useState(false);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<FormStatus>("idle");
  const field = (key: keyof typeof empty, maxLength?: number) => ({ name: key, value: form[key], maxLength, onChange: (event: { target: { value: string } }) => setForm({ ...form, [key]: event.target.value }) });

  useEffect(() => onAuthStateChanged(firebaseAuth, (current) => {
    setUser(current);
    setReady(true);
    if (current?.displayName) setForm((value) => ({ ...value, name: value.name || current.displayName! }));
  }), []);

  const signIn = async () => {
    setSignInError(false);
    try { await signInWithPopup(firebaseAuth, googleProvider); } catch { setSignInError(true); }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    try {
      // Bookings share the quote-request table, which exists in the live
      // database; the separate appointment_requests table was never created.
      const details = [`CONSULTATION: ${form.date} at ${form.time} EAT`, form.business && `Business: ${form.business.trim()}`, form.message.trim()].filter(Boolean).join("\n");
      await saveOrder({ name: form.name.trim(), email: user?.email ?? null, phone: form.phone.trim().slice(0, 20), website_type: form.projectType, timeline: "Consultation booking", requirements: details.slice(0, 1000) });
      setForm({ ...empty, name: form.name });
      setStatus("sent");
    } catch { setStatus("failed"); }
  };

  if (!ready) return <p className="min-h-64 text-muted-foreground">Checking your account</p>;
  if (!user) return (
    <div>
      <h2 className="h2">First, sign in</h2>
      <p className="mt-3 max-w-lg text-lg text-muted-foreground">We use your Google account only to confirm your email address. There is no new password to create.</p>
      <button type="button" onClick={signIn} className="btn-main mt-7">Continue with Google</button>
      {signInError && <p role="alert" className="mt-4 font-medium text-destructive">Sign-in did not finish. Try again, or book on WhatsApp instead.</p>}
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-5">
      <h2 className="h2">Choose a time</h2>
      <p className="text-muted-foreground">Signed in as {user.email}</p>
      <div className="grid gap-5 sm:grid-cols-2"><TextField label="Date" type="date" min={new Date().toISOString().slice(0, 10)} {...field("date")} /><SelectField label="Time (EAT)" placeholder="Choose a time" options={times} {...field("time")} /></div>
      <SelectField label="What do you need?" placeholder="Choose a project type" options={types} {...field("projectType")} />
      <div className="grid gap-5 sm:grid-cols-2"><TextField label="Your name" autoComplete="name" {...field("name", 100)} /><TextField label="Phone or WhatsApp" type="tel" autoComplete="tel" placeholder="07XX XXX XXX" {...field("phone", 20)} /></div>
      <TextField label="Business or organisation" optional {...field("business", 120)} />
      <TextArea label="What would you like to discuss?" optional {...field("message", 800)} />
      <button type="submit" disabled={status === "sending"} className="btn-main w-full sm:w-auto">{status === "sending" ? "Sending" : "Request this time"}</button>
      <FormResult status={status} success="Request received. We will check the time and confirm with you." whatsappUrl={whatsappMessage("Hi, I'd like to book a website consultation.", { Name: form.name, Phone: form.phone, Email: user.email ?? "", Business: form.business, Project: form.projectType, Date: form.date, Time: form.time && `${form.time} EAT`, Notes: form.message })} />
    </form>
  );
}
