export default function Photo() {
  return (
<div className="relative mx-auto size-60 lg:size-80">      {/* sensor rings */}
      <div aria-hidden="true" className="absolute -inset-3 rounded-full border-2 border-transparent border-t-cyan-400 border-b-cyan-400 rotate-45" />
      <div aria-hidden="true" className="absolute -inset-6 rounded-full border border-dashed border-cyan-400/40 motion-safe:animate-[spin_30s_linear_infinite]" />

      <img
        src="/profile.jpg"
        alt="Portrait of Shahariyar Shahan Jisan"
        className="relative size-full rounded-full border border-cyan-400/60 object-cover object-[center_25%]"
      />

      {/* live dot */}
      <span aria-hidden="true" className="absolute right-3 bottom-3 size-4 rounded-full border-2 border-[#0a0f13] bg-cyan-400" />
    </div>
  );
}