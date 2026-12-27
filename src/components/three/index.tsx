"use client";

import dynamic from "next/dynamic";

export const HeroScene = dynamic(() => import("./scenes").then((m) => m.HeroScene), { ssr: false });
export const SingleScene = dynamic(() => import("./scenes").then((m) => m.SingleScene), { ssr: false });
export const StackScene = dynamic(() => import("./scenes").then((m) => m.StackScene), { ssr: false });
export const LogoScene = dynamic(() => import("./scenes").then((m) => m.LogoScene), { ssr: false });
