"use client";

import dynamic from "next/dynamic";

export const LayersScene = dynamic(() => import("./scenes").then((m) => m.LayersScene), { ssr: false });
export const IrisScene = dynamic(() => import("./scenes").then((m) => m.IrisScene), { ssr: false });
