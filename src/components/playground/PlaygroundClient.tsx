"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Palette,
  Play,
  RefreshCw,
  RotateCcw,
  Sliders,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SandboxPreset {
  id: string;
  name: string;
  html: string;
  css: string;
  js: string;
}

const SANDBOX_PRESETS: SandboxPreset[] = [
  {
    id: "sticker",
    name: "Kinetic Sticker",
    html: `<div class="wrap">
  <button id="stickerBtn" class="sticker">Design</button>
  <p class="hint">Click the sticker to cycle verbs</p>
</div>`,
    css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #FAF9F6;
  font-family: system-ui, sans-serif;
}
.wrap { text-align: center; }
.sticker {
  font-size: 2rem;
  font-weight: 700;
  padding: 12px 28px;
  border-radius: 16px;
  border: 3px solid #141819;
  background: #F59563;
  color: #141819;
  box-shadow: 5px 5px 0 #141819;
  cursor: pointer;
  transform: rotate(-3deg);
  transition: transform 0.25s cubic-bezier(.22,1,.36,1), box-shadow 0.2s;
}
.sticker:active {
  transform: translate(3px, 3px) rotate(0deg);
  box-shadow: 2px 2px 0 #141819;
}
.hint { color: #454747; font-size: 0.85rem; margin-top: 14px; }`,
    js: `const words = ["Design", "Build", "Develop", "Create"];
const tilts = [-3, 2.5, -2, 3];
let i = 0;
const btn = document.getElementById("stickerBtn");
btn.addEventListener("click", () => {
  i = (i + 1) % words.length;
  btn.textContent = words[i];
  btn.style.transform = "rotate(" + tilts[i] + "deg) scale(1.06)";
  setTimeout(() => {
    btn.style.transform = "rotate(" + tilts[i] + "deg) scale(1)";
  }, 160);
});`,
  },
  {
    id: "counter",
    name: "Elastic Counter",
    html: `<div class="card">
  <span class="label">Interactive State</span>
  <h2 id="count">0</h2>
  <div class="row">
    <button id="dec">-</button>
    <button id="inc">+</button>
  </div>
</div>`,
    css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #F5F3EE;
  font-family: system-ui, sans-serif;
}
.card {
  background: #fff;
  border: 1px solid #E8E5DF;
  border-radius: 22px;
  padding: 28px 36px;
  text-align: center;
  box-shadow: 0 16px 36px -14px rgba(20,24,25,0.12);
}
.label { font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #F59563; font-weight: 700; }
h2 { font-size: 3rem; margin: 8px 0 16px; color: #141819; transition: transform 0.2s; }
.row { display: flex; gap: 10px; justify-content: center; }
button {
  width: 44px; height: 44px; border-radius: 999px; border: 1px solid #E8E5DF;
  background: #141819; color: #fff; font-size: 1.2rem; cursor: pointer;
}
button:hover { background: #F59563; color: #141819; }`,
    js: `let count = 0;
const el = document.getElementById("count");
function bump(next) {
  count = next;
  el.textContent = count;
  el.style.transform = "scale(1.18)";
  setTimeout(() => (el.style.transform = "scale(1)"), 140);
}
document.getElementById("inc").onclick = () => bump(count + 1);
document.getElementById("dec").onclick = () => bump(count - 1);`,
  },
];

function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const a = sNorm * Math.min(lNorm, 1 - lNorm);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = lNorm - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

export function PlaygroundClient() {
  // 1. Live Sandbox State
  const [presetIdx, setPresetIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html");
  const [htmlCode, setHtmlCode] = useState(SANDBOX_PRESETS[0].html);
  const [cssCode, setCssCode] = useState(SANDBOX_PRESETS[0].css);
  const [jsCode, setJsCode] = useState(SANDBOX_PRESETS[0].js);
  const [copiedCode, setCopiedCode] = useState(false);

  const selectPreset = (idx: number) => {
    setPresetIdx(idx);
    setHtmlCode(SANDBOX_PRESETS[idx].html);
    setCssCode(SANDBOX_PRESETS[idx].css);
    setJsCode(SANDBOX_PRESETS[idx].js);
  };

  const resetSandbox = () => {
    selectPreset(presetIdx);
  };

  const sandboxDocument = useMemo(() => {
    const safeCss = cssCode.replace(/<\/style/gi, "<\\/style");
    const safeJs = jsCode.replace(/<\/script/gi, "<\\/script");
    return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>${safeCss}</style>
</head>
<body>
  ${htmlCode}
  <script>
    try {
      ${safeJs}
    } catch (err) {
      document.body.insertAdjacentHTML('beforeend', '<pre style="color:#dc2626;font-size:12px;padding:12px;">' + String(err) + '</pre>');
    }
  </script>
</body>
</html>`;
  }, [htmlCode, cssCode, jsCode]);

  const copyCurrentCode = async () => {
    const combined = `<!-- HTML -->\n${htmlCode}\n\n/* CSS */\n${cssCode}\n\n// JS\n${jsCode}`;
    try {
      await navigator.clipboard.writeText(combined);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  // 2. Colour Palette Generator
  const [baseHue, setBaseHue] = useState(20);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const palette = useMemo(
    () => [
      { label: "Paper", hex: hslToHex(baseHue, 26, 97) },
      { label: "Soft Tint", hex: hslToHex(baseHue, 85, 91) },
      { label: "Accent", hex: hslToHex(baseHue, 88, 67) },
      { label: "Muted", hex: hslToHex((baseHue + 145) % 360, 42, 48) },
      { label: "Ink", hex: hslToHex((baseHue + 190) % 360, 14, 10) },
    ],
    [baseHue]
  );

  // 3. Gradient Studio
  const [gradAngle, setGradAngle] = useState(135);
  const [gradStart, setGradStart] = useState("#FAF9F6");
  const [gradMid, setGradMid] = useState("#FFE4D4");
  const [gradEnd, setGradEnd] = useState("#F59563");
  const [copiedGrad, setCopiedGrad] = useState(false);

  const gradientCss = `linear-gradient(${gradAngle}deg, ${gradStart} 0%, ${gradMid} 50%, ${gradEnd} 100%)`;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-8 sm:pt-36">
      {/* Header */}
      <div className="mb-14">
        <span className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-orange)]">
          <span className="h-px w-6 bg-[var(--accent-orange)]" />
          Interactive Lab
        </span>
        <h1 className="text-hero font-editorial font-semibold text-[var(--text-primary)]">
          Developer Playground
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          A sandbox of frontend craft: live HTML/CSS/JS execution inside an isolated iframe,
          colour palette harmonizer, and CSS gradient studio.
        </p>
      </div>

      {/* 1. Live HTML / CSS / JS Sandboxed Editor */}
      <section className="mb-12 rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-card sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-orange)]">
              <Code2 className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-editorial text-2xl font-semibold">Live Code Sandbox</h2>
              <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                Isolated iframe (sandbox=&quot;allow-scripts&quot;, no access to host storage or APIs)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SANDBOX_PRESETS.map((preset, idx) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => selectPreset(idx)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  presetIdx === idx
                    ? "border-[#141819] bg-[var(--accent-orange)] text-[#141819]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {preset.name}
              </button>
            ))}

            <button
              type="button"
              onClick={resetSandbox}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-orange)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={copyCurrentCode}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-button)] px-3.5 py-1.5 text-xs font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
            >
              {copiedCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedCode ? "Copied" : "Copy All"}</span>
            </button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] lg:col-span-6">
            <div className="flex border-b border-[var(--border-subtle)] px-3 pt-2">
              {(["html", "css", "js"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "border-b-2 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors",
                    activeTab === tab
                      ? "border-[var(--accent-orange)] text-[var(--accent-orange)]"
                      : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
            <textarea
              aria-label={`${activeTab.toUpperCase()} code editor`}
              spellCheck={false}
              value={activeTab === "html" ? htmlCode : activeTab === "css" ? cssCode : jsCode}
              onChange={(e) => {
                if (activeTab === "html") setHtmlCode(e.target.value);
                else if (activeTab === "css") setCssCode(e.target.value);
                else setJsCode(e.target.value);
              }}
              className="min-h-[300px] w-full flex-1 resize-none bg-transparent p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)] focus:outline-none sm:text-sm"
            />
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#E8E5DF] bg-[#FAF9F6] px-4 py-2 text-xs text-[#454747]">
              <span className="font-mono font-semibold">Live Preview</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#48B86B]">
                <Play className="h-3 w-3" /> Sandboxed
              </span>
            </div>
            <iframe
              title="Playground Live Output"
              sandbox="allow-scripts"
              srcDoc={sandboxDocument}
              className="h-[300px] w-full border-0"
            />
          </div>
        </div>
      </section>

      {/* 2. Palette Generator + Gradient Studio */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Colour Palette Generator */}
        <section className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-[var(--accent-orange)]" />
              <h2 className="font-editorial text-2xl font-semibold">Palette Generator</h2>
            </div>
            <button
              type="button"
              onClick={() => setBaseHue(Math.floor(Math.random() * 360))}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-semibold hover:border-[var(--accent-orange)]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Harmonize</span>
            </button>
          </div>

          <div className="mb-4 flex items-center gap-3">
            <label htmlFor="hue-slider" className="font-mono text-xs text-[var(--text-secondary)]">
              Hue: {baseHue}°
            </label>
            <input
              id="hue-slider"
              type="range"
              min={0}
              max={359}
              value={baseHue}
              onChange={(e) => setBaseHue(Number(e.target.value))}
              className="h-2 flex-1 cursor-pointer accent-[var(--accent-orange)]"
            />
          </div>

          <div className="grid grid-cols-5 gap-2">
            {palette.map((swatch) => (
              <button
                key={swatch.label}
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(swatch.hex);
                    setCopiedHex(swatch.hex);
                    window.setTimeout(() => setCopiedHex(null), 1500);
                  } catch {
                    // Ignore
                  }
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] text-left transition-transform hover:-translate-y-0.5"
              >
                <div className="h-20 w-full" style={{ backgroundColor: swatch.hex }} />
                <div className="bg-[var(--bg-secondary)] p-2">
                  <p className="truncate text-[10px] font-semibold text-[var(--text-primary)]">
                    {swatch.label}
                  </p>
                  <p className="font-mono text-[10px] text-[var(--text-secondary)]">
                    {copiedHex === swatch.hex ? "Copied!" : swatch.hex}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Gradient Studio */}
        <section className="rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="h-5 w-5 text-[var(--accent-orange)]" />
              <h2 className="font-editorial text-2xl font-semibold">Gradient Studio</h2>
            </div>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(`background: ${gradientCss};`);
                  setCopiedGrad(true);
                  window.setTimeout(() => setCopiedGrad(false), 1600);
                } catch {
                  // Ignore
                }
              }}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-button)] px-3.5 py-1.5 text-xs font-semibold text-[var(--bg-primary)] hover:bg-[var(--accent-orange)] hover:text-[#141819]"
            >
              {copiedGrad ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedGrad ? "Copied CSS" : "Copy CSS"}</span>
            </button>
          </div>

          <div
            className="mb-4 h-28 w-full rounded-2xl border border-[var(--border-subtle)]"
            style={{ background: gradientCss }}
          />

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <input
                aria-label="Gradient start color"
                type="color"
                value={gradStart}
                onChange={(e) => setGradStart(e.target.value)}
                className="h-8 w-8 cursor-pointer rounded-lg border-0 bg-transparent"
              />
              <input
                aria-label="Gradient middle color"
                type="color"
                value={gradMid}
                onChange={(e) => setGradMid(e.target.value)}
                className="h-8 w-8 cursor-pointer rounded-lg border-0 bg-transparent"
              />
              <input
                aria-label="Gradient end color"
                type="color"
                value={gradEnd}
                onChange={(e) => setGradEnd(e.target.value)}
                className="h-8 w-8 cursor-pointer rounded-lg border-0 bg-transparent"
              />
            </div>

            <div className="flex flex-1 items-center gap-2">
              <label htmlFor="grad-angle" className="font-mono text-xs text-[var(--text-secondary)]">
                {gradAngle}°
              </label>
              <input
                id="grad-angle"
                type="range"
                min={0}
                max={360}
                value={gradAngle}
                onChange={(e) => setGradAngle(Number(e.target.value))}
                className="h-2 flex-1 cursor-pointer accent-[var(--accent-orange)]"
              />
            </div>
          </div>
          <p className="mt-3 truncate rounded-xl bg-[var(--bg-secondary)] px-3 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
            background: {gradientCss};
          </p>
        </section>
      </div>
    </div>
  );
}
