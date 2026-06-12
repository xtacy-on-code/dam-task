export default function LoadingState() {
  return (
    <div className="relative min-h-screen bg-[#080808] flex items-start justify-center px-5 py-10 overflow-hidden">

      {/* Top accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(160,30,20,0.7), transparent)" }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative w-full max-w-[400px] mx-auto">

        {/* Real header — always visible */}
        <div className="flex items-center gap-3 mb-6">
          <img src="/dam-lockup.png" alt="DAM" className="h-10 w-auto" />
          <div className="w-px h-3.5 bg-white/12" />
          <span className="text-white/28 text-[11px] tracking-[2px] uppercase">Analysis</span>
        </div>

        {/* Animated status line */}
        <div className="flex items-center gap-2 mb-6">
          <span className="w-[7px] h-[7px] rounded-full bg-[rgba(190,55,40,0.8)] animate-pulse" />
          <span className="text-[11px] tracking-[2px] uppercase text-white/25">Analysing claim…</span>
        </div>

        {/* Outer card */}
        <div
          className="rounded-[20px] p-2.5 flex flex-col gap-1.5"
          style={{
            background: "rgba(14,14,14,0.92)",
            border: "1px solid rgba(255,255,255,0.07)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.8)",
          }}
        >

          {/* Claim skeleton */}
          <div
            className="rounded-[13px] px-5 py-[18px] space-y-3"
            style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div className="h-2.5 w-12 rounded animate-pulse bg-white/[0.07]" />
            <div className="h-[15px] w-full rounded animate-pulse bg-white/[0.06]" />
            <div className="h-[15px] w-[72%] rounded animate-pulse bg-white/[0.06]" />
          </div>

          {/* Verdict skeleton */}
          <div
            className="rounded-[13px] px-5 py-[18px] relative overflow-hidden space-y-3"
            style={{ background: "rgba(80,8,8,0.25)", border: "1px solid rgba(130,22,22,0.3)" }}
          >
            <div className="absolute left-0 top-[20%] bottom-[20%] w-0.5 rounded-r bg-[rgba(200,60,50,0.3)]" />
            <div className="flex justify-between">
              <div className="h-2.5 w-14 rounded animate-pulse bg-[rgba(160,40,30,0.3)]" />
              <div className="h-2.5 w-[72px] rounded animate-pulse bg-[rgba(160,40,30,0.3)]" />
            </div>
            <div className="h-[22px] w-[78%] rounded animate-pulse bg-[rgba(160,40,30,0.25)]" />
            <div className="h-3 w-[36%] rounded animate-pulse bg-[rgba(160,40,30,0.2)]" />
          </div>

          {/* Risk Signs skeleton */}
          <div
            className="rounded-[13px] px-5 py-[18px]"
            style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div className="h-2.5 w-16 rounded animate-pulse bg-white/[0.07] mb-4" />
            <div className="space-y-4">
              {[["38%", "100%", "68%"], ["44%", "100%", "55%"], ["52%", "90%", "40%"]].map(([t, l1, l2], i) => (
                <div key={i} className="flex gap-2.5 items-start">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 animate-pulse bg-white/[0.07]" />
                  <div className="flex-1 space-y-2">
                    <div className={`h-3.5 rounded animate-pulse bg-white/[0.06]`} style={{ width: t }} />
                    <div className={`h-3 rounded animate-pulse bg-white/[0.05]`} style={{ width: l1 }} />
                    <div className={`h-3 rounded animate-pulse bg-white/[0.05]`} style={{ width: l2 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps skeleton */}
          <div
            className="rounded-[13px] px-5 py-[18px]"
            style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div className="h-2.5 w-32 rounded animate-pulse bg-white/[0.07] mb-4" />
            <div className="space-y-3">
              {["85%", "95%", "70%"].map((w, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-[22px] h-[22px] rounded-full shrink-0 animate-pulse bg-white/[0.07]" />
                  <div className="flex-1 pt-1">
                    <div className="h-3.5 rounded animate-pulse bg-white/[0.05]" style={{ width: w }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Evidence skeleton */}
          <div
            className="rounded-[13px] px-5 py-[18px] flex items-center justify-between"
            style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div className="h-2.5 w-28 rounded animate-pulse bg-white/[0.07]" />
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="opacity-20">
              <path d="M5 7l4 4 4-4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

        </div>
      </div>
    </div>
  );
}