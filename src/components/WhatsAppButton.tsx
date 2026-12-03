"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, MessageSquareText, Phone } from "lucide-react";
import { businessConfig } from "@/data/business";

export default function FloatingContact() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 print:hidden"
    >
      {businessConfig.phone ? (
        <motion.a
          href={businessConfig.phone.href}
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-3.5 text-xs font-semibold text-navy shadow-float transition-colors hover:border-navy/25"
          aria-label={`Call ${businessConfig.companyName} at ${businessConfig.phone.display}`}
          title="Call the business"
        >
          <Phone className="h-4 w-4 text-blue" aria-hidden="true" />
          <span className="hidden sm:inline">Call</span>
        </motion.a>
      ) : null}

      {businessConfig.whatsapp ? (
        <motion.a
          href={businessConfig.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.04 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-orange px-4 py-3 text-sm font-semibold text-midnight shadow-float transition-colors duration-300 hover:bg-orange/90 focus-visible:ring-2 focus-visible:ring-orange"
          aria-label={`Chat with ${businessConfig.companyName} on WhatsApp (opens in a new tab)`}
          title="Chat on WhatsApp"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </motion.a>
      ) : (
        <Link
          href="/#contact"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-orange px-4 py-3 text-sm font-semibold text-midnight shadow-float transition-[background-color,box-shadow,transform] duration-300 hover:bg-orange/90 motion-safe:hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-orange"
          aria-label="Go to the enquiry form"
          title="Send an enquiry"
        >
          <MessageSquareText className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">Enquiry</span>
        </Link>
      )}
    </motion.div>
  );
}
