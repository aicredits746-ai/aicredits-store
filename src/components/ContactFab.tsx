"use client";

import { motion } from "motion/react";
import { Send } from "lucide-react";
import { tgLink } from "@/lib/site";
import { track } from "@/lib/analytics";

export function ContactFab() {
  return (
    <motion.a
      href={tgLink("Hi! I have a question about buying credits.")}
      target="_blank"
      rel="noreferrer"
      onClick={() => track("generate_lead", { method: "telegram", location: "floating_button" })}
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 18 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-teal to-sky py-3 pr-5 pl-3 font-semibold text-ink shadow-[0_10px_40px_-8px_rgba(46,230,184,.7)] sm:right-6 sm:bottom-6"
      aria-label="Contact us on Telegram"
    >
      <span className="relative grid size-8 place-items-center rounded-full bg-ink/90">
        <Send className="size-4 text-teal" />
        <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-teal bg-lime" />
      </span>
      <span className="hidden sm:inline">Contact us</span>
    </motion.a>
  );
}
