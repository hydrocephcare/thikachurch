import { WHATSAPP_NUMBER } from "@/lib/constants";
import type { TablesInsert } from "@/integrations/supabase/types";

export type FormStatus = "idle" | "sending" | "sent" | "failed";

/** The database client is loaded only when someone sends a form, so public pages stay light. */
export async function saveOrder(row: TablesInsert<"order_requests">) {
  const { supabase } = await import("@/integrations/supabase/client");
  const { error } = await supabase.from("order_requests").insert(row);
  if (error) throw error;
}

export async function saveContact(row: TablesInsert<"contact_submissions">) {
  const { supabase } = await import("@/integrations/supabase/client");
  const { error } = await supabase.from("contact_submissions").insert(row);
  if (error) throw error;
}

export function whatsappMessage(intro: string, details: Record<string, string>) {
  const lines = Object.entries(details).filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent([intro, "", ...lines].join("\n"))}`;
}
