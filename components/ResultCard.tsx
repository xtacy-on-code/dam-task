"use client";

import { useState } from "react";
import { mockResult } from "@/lib/MockData";

export default function ResultCard() {
  const [evidenceOpen, setEvidenceOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#080808] flex items-start justify-center px-5 py-10 overflow-hidden">

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Top accent line — replaces the glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(160,30,20,0.7), transparent)",
        }}
      />

      {/* Content */}
      <div className="relative w-full max-w-[400px] mx-auto">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <img src="/dam-lockup.png" alt="DAM" className="h-10 w-auto" />
          <div className="w-px h-3.5 bg-white/12" />
          <span className="text-white/28 text-[11px] tracking-[2px] uppercase">Analysis</span>
          <span className="ml-auto text-white/22 text-[11px] border border-white/[0.09] rounded-full px-3 py-0.5">
            Sample output
          </span>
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

          {/* Claim */}
          <div
            className="rounded-[13px] px-5 py-[18px]"
            style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <p className="text-[10px] uppercase tracking-[2.5px] text-white/28 mb-2.5">Claim</p>
            <p className="text-white/78 text-[15px] leading-[1.65] italic">"{mockResult.claim}"</p>
          </div>

          {/* Verdict */}
          <div
            className="rounded-[13px] px-5 py-[18px] relative overflow-hidden"
            style={{ background: "rgba(80,8,8,0.35)", border: "1px solid rgba(130,22,22,0.4)" }}
          >
            <div
              className="absolute left-0 top-[20%] bottom-[20%] w-0.5 rounded-r"
              style={{ background: "rgba(200,60,50,0.6)" }}
            />
            <p className="text-[10px] uppercase tracking-[2.5px] text-[rgba(210,80,65,0.85)] mb-2">Verdict</p>
            <p className="text-white text-[20px] font-[650] tracking-[-0.3px] leading-tight">
              {mockResult.verdict}
            </p>
            <p className="text-white/30 text-[12px] mt-1.5">Confidence: {mockResult.confidence}</p>
          </div>

          {/* Risk Signs */}
          <div
            className="rounded-[13px] px-5 py-[18px]"
            style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <p className="text-[10px] uppercase tracking-[2.5px] text-white/28 mb-3">Risk Signs</p>
            <div className="space-y-3.5">
              {mockResult.riskSigns.map((risk) => (
                <div key={risk.id}>
                  <p className="text-white/88 text-[14px] font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[rgba(190,55,40,0.85)] shrink-0" />
                    {risk.title}
                  </p>
                  <p className="text-white/42 text-[13px] leading-relaxed mt-1 pl-3.5">
                    {risk.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div
            className="rounded-[13px] px-5 py-[18px]"
            style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <p className="text-[10px] uppercase tracking-[2.5px] text-white/28 mb-3">Suggested Next Steps</p>
            <ul className="space-y-2.5 list-none">
              {mockResult.nextSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="shrink-0 mt-[1px] w-[22px] h-[22px] rounded-full flex items-center justify-center text-[10px] font-bold text-[rgba(210,100,85,0.85)]"
                    style={{ background: "rgba(100,15,15,0.5)", border: "1px solid rgba(130,30,30,0.4)" }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-white/68 text-[14px] leading-[1.55]">{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Evidence */}
          <div
            className="rounded-[13px] px-5 py-[18px]"
            style={{ background: "rgba(255,255,255,0.028)", border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <button
              onClick={() => setEvidenceOpen(!evidenceOpen)}
              className="w-full flex items-center justify-between"
              aria-expanded={evidenceOpen}
            >
              <p className="text-[10px] uppercase tracking-[2.5px] text-white/28">Sources Checked</p>
              <svg
                className="shrink-0 transition-transform duration-300"
                style={{ transform: evidenceOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                width="18" height="18" viewBox="0 0 18 18" fill="none"
              >
                <path d="M5 7l4 4 4-4" stroke="rgba(255,255,255,0.3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              className="overflow-hidden transition-all duration-300 ease-in-out flex flex-col gap-1.5"
              style={{
                maxHeight: evidenceOpen ? "500px" : "0px",
                opacity: evidenceOpen ? 1 : 0,
                marginTop: evidenceOpen ? "12px" : "0px",
              }}
            >
              {mockResult.evidence.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-[10px] px-3.5 py-2.5 transition-colors duration-150"
                  style={{ background: "rgba(70,8,8,0.28)", border: "1px solid rgba(110,18,18,0.32)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(100,12,12,0.4)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(150,30,30,0.5)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(70,8,8,0.28)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(110,18,18,0.32)";
                  }}
                >
                  <p className="text-white/78 text-[13px] font-medium flex items-center justify-between">
                    {item.source}
                    <span className="text-[rgba(190,65,50,0.65)] text-[12px]">↗</span>
                  </p>
                  <p className="text-white/30 text-[12px] mt-0.5 leading-relaxed">{item.note}</p>
                </a>
              ))}
            </div>
          </div>

        </div>

        <p className="text-center text-white/14 text-[11px] tracking-[1px] pt-4">
          Analysed by DAM · Defence Against Misinformation
        </p>

      </div>
    </div>
  );
}