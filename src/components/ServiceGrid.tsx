"use client";

import { useReducedMotion, type TargetAndTransition } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { useReveal } from "./Reveal";
import {
  Activity,
  AudioLines,
  BarChart3,
  Bot,
  Boxes,
  CheckCircle2,
  Code2,
  Database,
  FileText,
  Globe,
  HardDrive,
  Image as ImageIcon,
  Mail,
  Network,
  Radio,
  Search,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Animated "what you can use credits for" tiles.
 * Each service gets a matching icon and a motion style that fits it (AI twinkles, functions flicker,
 * containers bob, databases pulse, networks spin…). Text is plain HTML in a <ul>, so it stays fully indexable.
 */

type Motion = "twinkle" | "flicker" | "bob" | "pulse" | "spin" | "wave" | "blink" | "nudge";

const rules: [RegExp, LucideIcon, Motion][] = [
  [/rpm|tpm|throughput|quota|rate limit|usage tier/i, Activity, "wave"],
  [/backup|recovery|guard|secur|compliance/i, ShieldCheck, "pulse"],
  [/vector|search/i, Search, "nudge"],
  [/embedding/i, Network, "spin"],
  [/image|dall|vision|video|sora|veo\b/i, ImageIcon, "twinkle"],
  [/speech|tts|whisper|audio|voice/i, AudioLines, "wave"],
  [/realtime|stream/i, Radio, "blink"],
  [/fine-?tun/i, SlidersHorizontal, "nudge"],
  [/cod(e|ing)/i, Code2, "blink"],
  [/agent|tool use|assistant/i, Bot, "bob"],
  [/document|long-context|pdf/i, FileText, "bob"],
  [/kubernetes|aks|eks|gke|container|ecs|docker/i, Boxes, "bob"],
  [/multi-region|multi-cloud|transfer|peering|network|global|region|load balanc/i, Globe, "spin"],
  [/hosting|app service|web app/i, Server, "blink"],
  [/function|lambda|serverless|cloud run|flex/i, Zap, "flicker"],
  [/bigquery|analytic|synapse|warehouse|redshift/i, BarChart3, "wave"],
  [/sql|db|database|cosmos|rds|dynamo|spanner|firestore|cluster/i, Database, "pulse"],
  [/storage|blob|s3|cdn|cloudfront|bucket|archive/i, HardDrive, "pulse"],
  [/smtp|email|mail/i, Mail, "nudge"],
  [/gpt|openai|bedrock|sagemaker|vertex|gemini|tpu|\bai\b|ml|model|reasoning|chat|claude/i, Sparkles, "twinkle"],
  [/vm|virtual machine|ec2|compute|lightsail|gpu|instance|server/i, Server, "blink"],
  [/monitor|log|observab/i, Activity, "wave"],
  [/devops|pipeline|build/i, Wrench, "nudge"],
];

export function serviceIcon(label: string): { Icon: LucideIcon; motion: Motion } {
  for (const [re, Icon, motion] of rules) if (re.test(label)) return { Icon, motion };
  return { Icon: CheckCircle2, motion: "pulse" };
}

const loops: Record<Motion, TargetAndTransition> = {
  twinkle: { rotate: [0, -12, 12, 0], scale: [1, 1.18, 1], transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" } },
  flicker: { opacity: [1, 0.35, 1, 0.6, 1], scale: [1, 1.1, 1], transition: { duration: 0.9, repeat: Infinity } },
  bob: { y: [0, -3, 0], transition: { duration: 1, repeat: Infinity, ease: "easeInOut" } },
  pulse: { scale: [1, 1.15, 1], transition: { duration: 1.1, repeat: Infinity, ease: "easeInOut" } },
  spin: { rotate: 360, transition: { duration: 2.4, repeat: Infinity, ease: "linear" } },
  wave: { scaleY: [1, 0.7, 1.15, 1], transition: { duration: 0.9, repeat: Infinity, ease: "easeInOut" } },
  blink: { opacity: [1, 0.4, 1], transition: { duration: 1.2, repeat: Infinity, ease: "easeInOut" } },
  nudge: { x: [0, 2, -2, 0], rotate: [0, 6, -6, 0], transition: { duration: 1.2, repeat: Infinity, ease: "easeInOut" } },
};

/** Same motion as the hover loop, but played twice on reveal (so touch devices see it too). */
function playTwice(t: TargetAndTransition, delay: number): TargetAndTransition {
  return { ...t, transition: { ...(t.transition as object), repeat: 1, delay } };
}

function Tile({ label, color, i, compact }: { label: string; color: string; i: number; compact?: boolean }) {
  const reduce = useReducedMotion();
  const { Icon, motion: kind } = serviceIcon(label);
  const delay = Math.min(i * 0.06, 0.5);
  const ref = useRef<HTMLLIElement>(null);
  useReveal(ref, delay);
  return (
    <m.li
      ref={ref}
      initial={false}
      whileInView="shown"
      whileHover="hover"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        shown: {},
      }}
      className={
        compact
          ? "group relative flex items-center gap-3 overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-sm text-white/80"
          : "group glass relative flex items-center gap-4 overflow-hidden rounded-2xl px-5 py-4 text-white/85 transition-colors hover:border-[color:var(--c)]/40"
      }
      style={{ ["--c" as string]: color }}
    >
      {/* hover sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full opacity-0 transition duration-700 group-hover:translate-x-full group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${color}14, transparent)` }}
      />
      <span className={`relative grid shrink-0 place-items-center rounded-full ${compact ? "size-7" : "size-9"}`} style={{ background: `${color}1f` }}>
        {/* soft ring: pings on reveal, keeps pinging while hovered */}
        <m.span
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: `0 0 0 1px ${color}66`, opacity: 0 }}
          variants={
            reduce
              ? undefined
              : {
                  shown: { opacity: [0, 0.9, 0], scale: [1, 1.6, 1.9], transition: { delay: delay + 0.2, duration: 0.9 } },
                  hover: { opacity: [0, 0.8, 0], scale: [1, 1.5, 1.8], transition: { duration: 0.9, repeat: Infinity } },
                }
          }
        />
        {/* service-specific icon motion: twice on reveal, looping on hover */}
        <m.span
          className="relative grid place-items-center"
          variants={reduce ? undefined : { shown: playTwice(loops[kind], delay + 0.25), hover: loops[kind] }}
        >
          <Icon className={compact ? "size-3.5" : "size-[18px]"} style={{ color }} aria-hidden />
        </m.span>
      </span>
      <span className="relative">{label}</span>
    </m.li>
  );
}

export function ServiceGrid({ items, color, compact = false, className = "" }: { items: string[]; color: string; compact?: boolean; className?: string }) {
  return (
    <ul className={className || (compact ? "grid gap-2 sm:grid-cols-2" : "grid gap-3 sm:grid-cols-2 lg:grid-cols-3")}>
      {items.map((u, i) => (
        <Tile key={u} label={u} color={color} i={i} compact={compact} />
      ))}
    </ul>
  );
}
