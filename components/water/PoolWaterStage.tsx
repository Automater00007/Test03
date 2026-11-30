"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photo } from "@/lib/photos";

const PoolWaterCanvas = dynamic(() => import("./PoolWaterCanvas"), { ssr: false });

/** Live water with a photograph underneath for no-WebGL / reduced-motion users. */
export default function PoolWaterStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let webgl = false;
    try {
      const probe = document.createElement("canvas");
      webgl = !!(probe.getContext("webgl2") || probe.getContext("webgl"));
    } catch {
      webgl = false;
    }
    if (reduce || !webgl) return;

    const onFail = () => setLive(false);
    node.addEventListener("ss:pool-water-failed", onFail);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      node.removeEventListener("ss:pool-water-failed", onFail);
    };
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      <Image
        src={photo("pool")}
        alt="The swimming pool at Still Season by Defoy"
        title="The swimming pool at Still Season by Defoy"
        fill
        sizes="(min-width: 768px) 60vw, 100vw"
        quality={82}
        className="object-cover"
      />
      {live ? <PoolWaterCanvas /> : null}
    </div>
  );
}
