import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const control = "mt-2 w-full rounded-md border border-input bg-background px-3.5 text-base placeholder:text-muted-foreground read-only:bg-muted";

function Field({ label, optional, children }: { label: string; optional?: boolean; children: ReactNode }) {
  return <label className="block"><span className="font-semibold">{label}</span>{optional && <span className="text-muted-foreground"> (optional)</span>}{children}</label>;
}

type Extra = { label: string; optional?: boolean };

export const TextField = ({ label, optional, ...props }: Extra & InputHTMLAttributes<HTMLInputElement>) => <Field label={label} optional={optional}><input {...props} required={!optional} className={`${control} h-12`} /></Field>;

export const TextArea = ({ label, optional, ...props }: Extra & TextareaHTMLAttributes<HTMLTextAreaElement>) => <Field label={label} optional={optional}><textarea rows={5} {...props} required={!optional} className={`${control} py-3`} /></Field>;

export const SelectField = ({ label, optional, options, placeholder, ...props }: Extra & { options: (string | [string, string])[]; placeholder: string } & SelectHTMLAttributes<HTMLSelectElement>) => (
  <Field label={label} optional={optional}>
    <select {...props} required={!optional} className={`${control} h-12`}>
      <option value="">{placeholder}</option>
      {options.map((option) => { const [value, text] = Array.isArray(option) ? option : [option, option]; return <option key={value} value={value}>{text}</option>; })}
    </select>
  </Field>
);

/** Shown after a form is sent, or when saving failed so the enquiry is not lost. */
export function FormResult({ status, success, whatsappUrl }: { status: "idle" | "sending" | "sent" | "failed"; success: string; whatsappUrl: string }) {
  return (
    <div aria-live="polite">
      {status === "sent" && <p className="rounded-md bg-accent p-4 font-medium text-accent-foreground">{success}</p>}
      {status === "failed" && (
        <div className="rounded-md border border-destructive p-4">
          <p className="font-semibold">Your request was not saved. Nothing you typed is lost.</p>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block">Send it to us on WhatsApp instead</a>
        </div>
      )}
    </div>
  );
}
