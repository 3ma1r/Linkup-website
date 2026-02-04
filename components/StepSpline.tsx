"use client";

import dynamic from "next/dynamic";

const Spline = dynamic(() => import("@splinetool/react-spline/next"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full animate-pulse rounded-2xl bg-white/5" />
  )
});

type StepSplineProps = {
  scene: string;
  className?: string;
};

export default function StepSpline({ scene, className }: StepSplineProps) {
  return (
    <div
      className={`spline-transparent spline-fit spline-card-float pointer-events-none h-full w-full ${className ?? ""}`}
    >
      <Spline scene={scene} />
    </div>
  );
}
