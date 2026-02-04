"use client";

import dynamic from "next/dynamic";

const Spline = dynamic(() => import("@splinetool/react-spline/next"), {
  ssr: false,
  loading: () => (
    <div className="h-[520px] w-full animate-pulse bg-transparent" />
  )
});

export default function PhoneSpline() {
  return (
    <div className="spline-transparent pointer-events-none relative h-[520px] w-full bg-transparent">
      <Spline scene="https://prod.spline.design/J0Obz5DG7QDddwTA/scene.splinecode" />
    </div>
  );
}
