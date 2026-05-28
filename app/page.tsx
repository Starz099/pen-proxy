"use client";

import { useState } from "react";

type FontName = "dreamOnly" | "lefty" | "signericaFat";

const fonts: Array<{
  name: FontName;
  label: string;
  className: string;
}> = [
  { name: "dreamOnly", label: "Dream Only", className: "font-dream-only" },
  { name: "lefty", label: "Lefty", className: "font-lefty" },
  {
    name: "signericaFat",
    label: "Signerica Fat",
    className: "font-signerica-fat",
  },
];

export default function Page() {
  const [selectedFont, setSelectedFont] = useState<FontName>("dreamOnly");

  const activeFont =
    fonts.find((font) => font.name === selectedFont) ?? fonts[0];

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#f7f3eb_0%,#fffdf8_45%,#f2ece2_100%)] p-4 sm:p-6 lg:p-10">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-3xl border border-black/10 bg-white/75 shadow-[0_24px_80px_rgba(0,0,0,0.12)] backdrop-blur-sm sm:min-h-[calc(100vh-3rem)] lg:grid-cols-2">
        <section className="flex flex-col justify-between gap-6 border-b border-black/10 p-6 font-sans sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/50">
              Font selector
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-black sm:text-4xl">
              Pick a font
            </h1>
            <p className="mt-3 max-w-md text-sm leading-6 text-black/65 sm:text-base">
              Select a font on the left and preview it on the right. Dream Only
              remains the global default for the app.
            </p>
          </div>

          <div className="grid gap-3">
            {fonts.map((font) => {
              const isSelected = font.name === selectedFont;

              return (
                <button
                  key={font.name}
                  type="button"
                  onClick={() => setSelectedFont(font.name)}
                  className={`rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-black bg-black text-white shadow-lg shadow-black/10"
                      : "border-black/10 bg-white text-black hover:border-black/25 hover:bg-black/5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium uppercase tracking-[0.18em] opacity-70">
                      {font.label}
                    </span>
                    <span className="text-xs opacity-60">
                      {isSelected ? "Selected" : "Choose"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-8 lg:p-10">
          <div className="w-full max-w-xl rounded-3xl bg-[#111111] p-8 font-sans text-white shadow-2xl shadow-black/20 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/55">
              Preview
            </p>
            <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">
              {activeFont.label}
            </h2>
            <div
              className={`mt-8 text-3xl leading-relaxed sm:text-4xl ${activeFont.className}`}
            >
              The quick brown fox jumps over the lazy dog.
            </div>
            <p className="mt-6 text-sm leading-6 text-white/70">
              This preview uses the selected font while the rest of the app
              keeps Dream Only as the global default.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
