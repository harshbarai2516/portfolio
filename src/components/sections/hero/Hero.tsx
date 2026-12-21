"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import type { IssueMeta, Profile } from "@/types";
import { easeOutExpo } from "@/lib/motion";
import { useLocalTime } from "@/hooks/useLocalTime";
import RevealText from "@/components/ui/RevealText";
import RotatingWord from "@/components/ui/RotatingWord";
import MagneticLink from "@/components/ui/MagneticLink";
import IdCard from "./IdCard";
import HeroBackdrop from "./HeroBackdrop";

type Props = { profile: Profile; issue: IssueMeta };

export default function Hero({ profile, issue }: Props) {
  const time = useLocalTime(profile.timezone);
  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");
  const MagneticLinkWithChildren = MagneticLink as unknown as React.FC<
    React.AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
      className?: string;
      children?: React.ReactNode;
    }
  >;

  // cursor glint, like sunlight catching the water
  const gx = useMotionValue(600);
  const gy = useMotionValue(300);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${gx}px ${gy}px, rgba(255,255,255,0.6), transparent 65%)`;

  function onMove(e: React.MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    gx.set(e.clientX - r.left);
    gy.set(e.clientY - r.top);
  }

  return (
    <section
      id="top"
      data-thread-start
      onMouseMove={onMove}
      className="relative isolate overflow-hidden"
    >
      <HeroBackdrop />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: spotlight }}
      />

    </section>
  );
}