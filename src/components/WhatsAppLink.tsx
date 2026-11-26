"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { whatsappUrl } from "@/lib";

/** Link para conversar no WhatsApp. O número não é exibido nem fica no HTML gerado. */
export default function WhatsAppLink({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const [href, setHref] = useState<string | null>(null);
  useEffect(() => setHref(whatsappUrl(profile.links.whatsapp, profile.whatsappMessage)), []);
  if (!profile.links.whatsapp) return null;
  return (
    <a href={href ?? "#contato"} target={href ? "_blank" : undefined} rel="noreferrer" className={className}>
      {children}
    </a>
  );
}
