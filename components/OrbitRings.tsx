export default function OrbitRings() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div className="absolute h-[460px] w-[460px] rounded-full border border-white/10 opacity-60" />
      <div className="absolute h-[540px] w-[540px] rounded-full border border-white/10 opacity-40" />
      <div className="absolute h-[620px] w-[620px] rounded-full border border-white/10 opacity-30" />
      <div className="absolute h-[560px] w-[560px] animate-ring rounded-full border border-white/20" />
      <div className="absolute h-[380px] w-[380px] animate-ring rounded-full border border-white/10 [animation-duration:32s]" />
    </div>
  );
}
