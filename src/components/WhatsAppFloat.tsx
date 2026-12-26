import { WHATSAPP_URL } from "@/lib/constants";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.300-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.400-.7-2.400-1.300-3.300-2.900-.2-.4.2-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.8.8-1 1.900-.7 3 .5 1.600 1.500 3 2.800 4.100 1.800 1.500 3.300 2 4.700 1.900.9-.1 1.800-.7 2.100-1.500.2-.6.2-1 .1-1.100 0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

export default function WhatsAppFloat() {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#0f7a41] text-white shadow-lg hover:bg-[#0b6535]">
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
