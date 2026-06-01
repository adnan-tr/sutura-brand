import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sutura — Brand Identity Playground" },
      { name: "description", content: "Interactive mobile playground for Sutura's secondary brand colors across packaging and atelier interiors." },
    ],
  }),
  component: Playground,
});

type Swatch = { name: string; color: string };

const SWATCHES: Swatch[] = [
  { name: "Onyx Black", color: "#1A1A1A" },
  { name: "Midnight Blue", color: "#0B2545" },
  { name: "Royal Navy", color: "#134074" },
  { name: "Forest Green", color: "#1B3B2F" },
  { name: "Emerald", color: "#0F5132" },
  { name: "Deep Burgundy", color: "#3F0C10" },
  { name: "Oxblood", color: "#5C1A1B" },
  { name: "Cocoa", color: "#3E2A1F" },
  { name: "Slate", color: "#2C3539" },
  { name: "Cream", color: "#EDE4D3" },
];

const GOLD = "#D4AF37";
const DRESS_BLACK = "#1A1A1A";

type Mode = "single" | "compare";
type ShopVariant = "A" | "B";
type ZoomTarget = null | "shopA" | "shopB" | "shopCompare" | "packaging";

function Playground() {
  const [mode, setMode] = useState<Mode>("single");
  const [variant, setVariant] = useState<ShopVariant>("A");
  const [zoom, setZoom] = useState<ZoomTarget>(null);

  const [secondaryA, setSecondaryA] = useState(SWATCHES[0].color);
  const [secondaryB, setSecondaryB] = useState(SWATCHES[1].color);
  const [activeTarget, setActiveTarget] = useState<"A" | "B">("A");

  const accent2 = "#1A1A1A";
  const accent3 = "#EDE4D3";
  const accent4 = "#3F0C10";
  const paletteCount = 3;

  function pickSwatch(color: string) {
    if (mode === "single") {
      setSecondaryA(color);
    } else {
      if (activeTarget === "A") setSecondaryA(color);
      else setSecondaryB(color);
    }
  }

  return (
    <div style={{ background: "linear-gradient(135deg,#0d0a07 0%,#1a1208 40%,#0e0c18 100%)", minHeight: "100vh", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", color: "#f0e8d8" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --gold: #D4AF37;
          --gold-light: #F5DC8A;
          --gold-dark: #9A7B1C;
          --cream: #F0E8D8;
          --ink: #0d0a07;
        }
        body { background: linear-gradient(135deg,#0d0a07 0%,#1a1208 40%,#0e0c18 100%); }
        .svg-gold-accent { fill: var(--primary-gold); }
        .svg-secondary-accent { fill: var(--secondary-color); transition: fill 0.45s ease; }
        .svg-accent-2 { fill: var(--accent-2); transition: fill 0.45s ease; }
        .svg-accent-3 { fill: var(--accent-3); transition: fill 0.45s ease; }
        .svg-accent-4 { fill: var(--accent-4); transition: fill 0.45s ease; }
        .swatch-dot { transition: transform .18s ease, box-shadow .18s ease; flex-shrink:0; cursor:pointer; }
        .swatch-dot:hover { transform: scale(1.2); }
        .swatch-dot.active {
          box-shadow: 0 0 0 2.5px #0d0a07, 0 0 0 4.5px #D4AF37, 0 0 12px rgba(212,175,55,0.6);
          transform: scale(1.15);
        }
        .panel {
          background: linear-gradient(160deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%);
          border: 1px solid rgba(212,175,55,0.18);
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 1px 0 rgba(212,175,55,0.12) inset;
          backdrop-filter: blur(12px);
          overflow: hidden;
          position: relative;
        }
        .panel::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,0.5), transparent);
        }
        .brand-mark { font-family: 'Cormorant Garamond', 'Times New Roman', serif; letter-spacing: 0.55em; font-weight: 300; color: #F0E8D8; }
        .chip {
          padding: 7px 16px; font-size: 9.5px; letter-spacing: 0.2em; text-transform: uppercase;
          border: 1px solid rgba(212,175,55,0.3);
          background: rgba(255,255,255,0.05);
          cursor: pointer; color: rgba(240,232,216,0.65);
          border-radius: 999px; transition: all .22s;
          white-space: nowrap; backdrop-filter: blur(4px);
        }
        .chip:hover { border-color: rgba(212,175,55,0.7); color: #F5DC8A; background: rgba(212,175,55,0.08); }
        .chip.active {
          background: linear-gradient(135deg,#C8991E,#D4AF37);
          color: #0d0a07; border-color: #D4AF37;
          box-shadow: 0 4px 16px rgba(212,175,55,0.4);
          font-weight: 600;
        }
        .tap { cursor:zoom-in; position:relative; }
        .tap::after {
          content:'⤢'; position:absolute; top:10px; right:10px; width:28px; height:28px;
          border-radius:50%;
          background: rgba(212,175,55,0.15);
          border: 1px solid rgba(212,175,55,0.4);
          color: #D4AF37;
          display:flex; align-items:center; justify-content:center; font-size:13px;
          box-shadow:0 2px 8px rgba(0,0,0,.3); pointer-events:none;
          backdrop-filter: blur(4px);
        }
        @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .gold-shimmer {
          background: linear-gradient(90deg, #C8991E 0%, #F5DC8A 40%, #D4AF37 60%, #C8991E 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite;
        }
        /* ── RESPONSIVE LAYOUT ── */
        .playground-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          padding: 24px 16px 60px;
          max-width: 1400px;
          margin: 0 auto;
        }
        @media (min-width: 768px) {
          .playground-grid {
            grid-template-columns: 1fr 1fr;
            padding: 32px 28px 60px;
            gap: 24px;
          }
        }
        @media (min-width: 1100px) {
          .playground-grid {
            grid-template-columns: 1fr 1fr;
            padding: 40px 56px 80px;
            gap: 32px;
          }
        }
        .compare-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .header-inner {
          max-width: 1400px;
          margin: 0 auto;
        }
        .header-controls {
          display: flex;
          gap: 6px;
          overflow-x: auto;
          padding-bottom: 4px;
          scrollbar-width: none;
        }
        .header-controls::-webkit-scrollbar { display:none; }
        .swatches-row {
          display: flex;
          gap: 9px;
          overflow-x: auto;
          padding: 4px 0;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }
        .swatches-row::-webkit-scrollbar { display:none; }
        .section-full { grid-column: 1 / -1; }
      `}</style>

      {/* ── Top bar ── */}
      <header style={{
        position: "sticky", top: 0, zIndex: 20,
        background: "rgba(13,10,7,0.92)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(212,175,55,0.2)",
        padding: "14px 20px 12px",
        boxShadow: "0 4px 32px rgba(0,0,0,0.5)",
      }}>
        <div className="header-inner">
          {/* Brand + mode row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <div className="brand-mark gold-shimmer" style={{ fontSize: 20 }}>S U T U R A</div>
              <div style={{ fontSize: 8, letterSpacing: "0.35em", color: "rgba(212,175,55,0.6)", marginTop: 4 }}>BRAND PLAYGROUND</div>
            </div>
            {/* Decorative gold ornament */}
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap: 3 }}>
              <div style={{ width: 48, height: 1.5, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
              <div style={{ fontSize: 10, color: GOLD, letterSpacing: "0.4em" }}>✦</div>
              <div style={{ width: 48, height: 1.5, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
            </div>
          </div>

          {/* Mode / Variant chips */}
          <div className="header-controls">
            <button id="btn-single" className={`chip ${mode === "single" ? "active" : ""}`} onClick={() => setMode("single")}>Single</button>
            <button id="btn-compare" className={`chip ${mode === "compare" ? "active" : ""}`} onClick={() => setMode("compare")}>Compare</button>
            <span style={{ width: 1, background: "rgba(212,175,55,0.2)", margin: "0 4px", flexShrink: 0 }} />
            <button id="btn-atelierA" className={`chip ${variant === "A" ? "active" : ""}`} onClick={() => setVariant("A")}>Atelier I</button>
            <button id="btn-atelierB" className={`chip ${variant === "B" ? "active" : ""}`} onClick={() => setVariant("B")}>Atelier II</button>
            {mode === "compare" && (
              <>
                <span style={{ width: 1, background: "rgba(212,175,55,0.2)", margin: "0 4px", flexShrink: 0 }} />
                <button id="btn-editA" className={`chip ${activeTarget === "A" ? "active" : ""}`} onClick={() => setActiveTarget("A")}>Edit A</button>
                <button id="btn-editB" className={`chip ${activeTarget === "B" ? "active" : ""}`} onClick={() => setActiveTarget("B")}>Edit B</button>
              </>
            )}
          </div>

          {/* Color swatches */}
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid rgba(212,175,55,0.15)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 9, letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(212,175,55,0.7)", fontWeight: 600 }}>
                {mode === "compare" ? (activeTarget === "A" ? "Color · Side A" : "Color · Side B") : "Brand Color"}
              </span>
              <span style={{ fontSize: 9, color: "#D4AF37", fontWeight: 700, letterSpacing: ".1em",
                background: "rgba(212,175,55,0.12)", padding: "3px 10px", borderRadius: 99,
                border: "1px solid rgba(212,175,55,0.3)" }}>
                {nameOf(mode === "single" ? secondaryA : activeTarget === "A" ? secondaryA : secondaryB)}
              </span>
            </div>
            <div className="swatches-row">
              {SWATCHES.map((s) => {
                const current = mode === "single" ? secondaryA : activeTarget === "A" ? secondaryA : secondaryB;
                const isActive = s.color === current;
                return (
                  <button
                    key={s.color}
                    id={`swatch-${s.name.replace(/\s/g, "-").toLowerCase()}`}
                    title={s.name}
                    onClick={() => pickSwatch(s.color)}
                    className={`swatch-dot ${isActive ? "active" : ""}`}
                    style={{
                      width: 30, height: 30, borderRadius: "50%", background: s.color,
                      border: s.color === "#EDE4D3" ? "1.5px solid rgba(212,175,55,0.4)" : "1px solid rgba(255,255,255,0.08)",
                      cursor: "pointer", padding: 0,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main>
        <div className="playground-grid">
          {/* Boutique */}
          {mode === "single" ? (
            <ColorScope secondary={secondaryA} accent2={accent2} accent3={accent3} accent4={accent4}>
              <section
                id="atelier-panel"
                className="panel tap"
                style={{ padding: 16, animation: "fadeIn .3s ease" }}
                onClick={() => setZoom("shopA")}
              >
                <SectionLabel>Atelier {variant} · {nameOf(secondaryA)}</SectionLabel>
                {variant === "A" ? <AtelierA /> : <AtelierB />}
              </section>
            </ColorScope>
          ) : (
            <div
              id="atelier-compare-panel"
              className="panel tap"
              style={{ padding: 16, animation: "fadeIn .3s ease" }}
              onClick={() => setZoom("shopCompare")}
            >
              <SectionLabel>Compare Ateliers · A vs B</SectionLabel>
              <div className="compare-grid">
                <ColorScope secondary={secondaryA} accent2={accent2} accent3={accent3} accent4={accent4}>
                  <div style={{ outline: activeTarget === "A" ? `2px solid ${GOLD}` : "1px solid #EFE7D6", borderRadius: 10, overflow: "hidden" }}>
                    <div style={{ fontSize: 9, letterSpacing: ".2em", textAlign: "center", padding: "6px 0", color: "#666", background: "#faf9f6" }}>A · {nameOf(secondaryA)}</div>
                    {variant === "A" ? <AtelierA /> : <AtelierB />}
                  </div>
                </ColorScope>
                <ColorScope secondary={secondaryB} accent2={accent2} accent3={accent3} accent4={accent4}>
                  <div style={{ outline: activeTarget === "B" ? `2px solid ${GOLD}` : "1px solid #EFE7D6", borderRadius: 10, overflow: "hidden" }}>
                    <div style={{ fontSize: 9, letterSpacing: ".2em", textAlign: "center", padding: "6px 0", color: "#666", background: "#faf9f6" }}>B · {nameOf(secondaryB)}</div>
                    {variant === "A" ? <AtelierA /> : <AtelierB />}
                  </div>
                </ColorScope>
              </div>
            </div>
          )}

          {/* Packaging Suite */}
          {mode === "single" ? (
            <ColorScope secondary={secondaryA} accent2={accent2} accent3={accent3} accent4={accent4}>
              <section
                id="packaging-panel"
                className="panel tap"
                style={{ padding: 16, animation: "fadeIn .3s ease" }}
                onClick={() => setZoom("packaging")}
              >
                <SectionLabel>Packaging Suite · {nameOf(secondaryA)}</SectionLabel>
                <PackagingSVG paletteCount={paletteCount} />
              </section>
            </ColorScope>
          ) : (
            <div
              id="packaging-compare-panel"
              className="panel tap"
              style={{ padding: 16, animation: "fadeIn .3s ease" }}
              onClick={() => setZoom("packaging")}
            >
              <SectionLabel>Compare Packaging · A vs B</SectionLabel>
              <div className="compare-grid">
                <ColorScope secondary={secondaryA} accent2={accent2} accent3={accent3} accent4={accent4}>
                  <div style={{ outline: activeTarget === "A" ? `2px solid ${GOLD}` : "1px solid #EFE7D6", borderRadius: 10, overflow: "hidden", padding: 8 }}>
                    <div style={{ fontSize: 9, letterSpacing: ".2em", textAlign: "center", padding: "4px 0 8px", color: "#666" }}>A · {nameOf(secondaryA)}</div>
                    <PackagingSVG paletteCount={paletteCount} />
                  </div>
                </ColorScope>
                <ColorScope secondary={secondaryB} accent2={accent2} accent3={accent3} accent4={accent4}>
                  <div style={{ outline: activeTarget === "B" ? `2px solid ${GOLD}` : "1px solid #EFE7D6", borderRadius: 10, overflow: "hidden", padding: 8 }}>
                    <div style={{ fontSize: 9, letterSpacing: ".2em", textAlign: "center", padding: "4px 0 8px", color: "#666" }}>B · {nameOf(secondaryB)}</div>
                    <PackagingSVG paletteCount={paletteCount} />
                  </div>
                </ColorScope>
              </div>
            </div>
          )}
        </div>
      </main>



      {/* Zoom modal */}
      {zoom && (
        <ZoomOverlay onClose={() => setZoom(null)}>
          {zoom === "shopA" && (
            <ColorScope secondary={secondaryA} accent2={accent2} accent3={accent3} accent4={accent4}>
              <ZoomCard title={`Atelier ${variant} · ${nameOf(secondaryA)}`}>
                {variant === "A" ? <AtelierA /> : <AtelierB />}
              </ZoomCard>
            </ColorScope>
          )}
          {zoom === "shopCompare" && (
            <ZoomCard title="Ateliers Comparison">
              <div style={{ display: "grid", gap: 10 }}>
                <ColorScope secondary={secondaryA} accent2={accent2} accent3={accent3} accent4={accent4}>
                  <div>
                    <div style={{ fontSize: 10, letterSpacing: ".2em", textAlign: "center", padding: "6px 0", color: "#666" }}>A · {nameOf(secondaryA)}</div>
                    {variant === "A" ? <AtelierA /> : <AtelierB />}
                  </div>
                </ColorScope>
                <ColorScope secondary={secondaryB} accent2={accent2} accent3={accent3} accent4={accent4}>
                  <div>
                    <div style={{ fontSize: 10, letterSpacing: ".2em", textAlign: "center", padding: "6px 0", color: "#666" }}>B · {nameOf(secondaryB)}</div>
                    {variant === "A" ? <AtelierA /> : <AtelierB />}
                  </div>
                </ColorScope>
              </div>
            </ZoomCard>
          )}
          {zoom === "packaging" && (
            <ZoomCard title="Packaging Suite Comparison">
              {mode === "single" ? (
                <ColorScope secondary={secondaryA} accent2={accent2} accent3={accent3} accent4={accent4}>
                  <PackagingSVG paletteCount={paletteCount} />
                </ColorScope>
              ) : (
                <div style={{ display: "grid", gap: 12 }}>
                  <ColorScope secondary={secondaryA} accent2={accent2} accent3={accent3} accent4={accent4}>
                    <div style={{ paddingBottom: 10, borderBottom: "1px solid #EFE7D6" }}>
                      <div style={{ fontSize: 10, letterSpacing: ".2em", textAlign: "center", padding: "6px 0", color: "#666" }}>A · {nameOf(secondaryA)}</div>
                      <PackagingSVG paletteCount={paletteCount} />
                    </div>
                  </ColorScope>
                  <ColorScope secondary={secondaryB} accent2={accent2} accent3={accent3} accent4={accent4}>
                    <div>
                      <div style={{ fontSize: 10, letterSpacing: ".2em", textAlign: "center", padding: "6px 0", color: "#666" }}>B · {nameOf(secondaryB)}</div>
                      <PackagingSVG paletteCount={paletteCount} />
                    </div>
                  </ColorScope>
                </div>
              )}
            </ZoomCard>
          )}
        </ZoomOverlay>
      )}
    </div>
  );
}

function ZoomOverlay({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 100,
        background: "rgba(8,6,4,0.92)",
        backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center",
        padding: 14, animation: "fadeIn .2s ease",
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "absolute", top: 16, right: 16, width: 38, height: 38, borderRadius: "50%",
          border: "1px solid rgba(212,175,55,0.4)",
          background: "rgba(13,10,7,0.9)",
          color: GOLD, fontSize: 18, cursor: "pointer", zIndex: 2,
        }}
        aria-label="Close"
      >✕</button>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 840 }}>
        {children}
      </div>
    </div>
  );
}

function ZoomCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="panel" style={{ padding: 14 }}>
      <SectionLabel>{title}</SectionLabel>
      {children}
    </div>
  );
}

function ColorScope({
  secondary, accent2, accent3, accent4, children,
}: {
  secondary: string; accent2: string; accent3: string; accent4: string; children: React.ReactNode;
}) {
  return (
    <div
      style={{
        ["--primary-gold" as string]: GOLD,
        ["--secondary-color" as string]: secondary,
        ["--accent-2" as string]: accent2,
        ["--accent-3" as string]: accent3,
        ["--accent-4" as string]: accent4,
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: 9, letterSpacing: "0.35em", textTransform: "uppercase",
      color: "rgba(212,175,55,0.7)", marginBottom: 12, textAlign: "center",
      display: "flex", alignItems: "center", gap: 8, justifyContent: "center",
    }}>
      <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.3))" }} />
      {children}
      <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg, rgba(212,175,55,0.3), transparent)" }} />
    </div>
  );
}

function nameOf(color: string) {
  return (SWATCHES.find((s) => s.color === color)?.name ?? color).toUpperCase();
}

function isLight(hex: string) {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 170;
}

/* ---------- Couture Evening Gown — headless dress form ---------- */
function HijabMannequin({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* Ground shadow */}
      <ellipse cx="170" cy="346" rx="82" ry="8" fill="#000" opacity="0.22" />

      {/* ── MANNEQUIN STAND ── */}
      <rect x="165" y="330" width="10" height="16" rx="2" fill="#3a322b" />
      <rect x="146" y="344" width="48" height="6" rx="2" fill="#3a322b" />
      <line x1="146" y1="344" x2="194" y2="344" stroke={GOLD} strokeWidth="0.8" opacity="0.6" />

      {/* ── FULL BALLGOWN SKIRT — layered tulle ── */}
      {/* Deepest base layer */}
      <path d="M140 222 Q88 270 58 335 L282 335 Q252 270 200 222 Z"
        fill="#0e0c0a" stroke={GOLD} strokeWidth="0.4" opacity="0.9" />
      {/* Middle layer left sweep */}
      <path d="M140 222 Q82 274 52 338 L130 338 Q108 280 142 226 Z"
        fill="#131008" opacity="0.95" />
      {/* Middle layer right sweep */}
      <path d="M200 222 Q258 274 288 338 L210 338 Q232 280 198 226 Z"
        fill="#131008" opacity="0.95" />
      {/* Front center panel — gathered */}
      <path d="M152 224 Q138 278 144 332 L196 332 Q202 278 188 224 Z"
        fill="#1a1612" opacity="0.9" />
      {/* Outermost tulle layer — widest */}
      <path d="M148 226 Q94 276 60 340 L280 340 Q246 276 192 226 Z"
        fill="#0d0b09" opacity="0.6" stroke={GOLD} strokeWidth="0.3" />

      {/* Skirt fold / pleat lines */}
      <path d="M152 226 Q136 278 130 332" stroke={GOLD} strokeWidth="0.7" fill="none" opacity="0.5" />
      <path d="M161 224 Q150 278 148 332" stroke={GOLD} strokeWidth="0.5" fill="none" opacity="0.4" />
      <path d="M170 223 Q170 278 170 332" stroke={GOLD} strokeWidth="0.5" fill="none" opacity="0.4" />
      <path d="M179 224 Q190 278 192 332" stroke={GOLD} strokeWidth="0.5" fill="none" opacity="0.4" />
      <path d="M188 226 Q204 278 210 332" stroke={GOLD} strokeWidth="0.7" fill="none" opacity="0.5" />
      <path d="M145 228 Q120 280 110 334" stroke={GOLD} strokeWidth="0.4" fill="none" opacity="0.35" />
      <path d="M195 228 Q220 280 230 334" stroke={GOLD} strokeWidth="0.4" fill="none" opacity="0.35" />

      {/* Gold hem embroidery */}
      <path d="M58 336 Q170 344 282 336" fill="none" stroke={GOLD} strokeWidth="1.5" opacity="0.65" />
      <path d="M62 332 Q170 340 278 332" fill="none" stroke={GOLD} strokeWidth="0.6" opacity="0.3" />

      {/* Gold beading scatter on skirt */}
      {([[85,295],[100,310],[118,322],[138,330],[160,326],[170,334],[180,326],[202,330],[222,322],[240,310],[255,295],[75,318],[265,318]] as [number,number][]).map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="1.4" fill={GOLD} opacity="0.75" />
      ))}

      {/* Floral embroidery motifs */}
      {([[112,290],[170,300],[228,290],[95,312],[245,312]] as [number,number][]).map(([cx,cy],i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="5" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.45" />
          <circle cx={cx} cy={cy} r="2" fill={GOLD} opacity="0.55" />
          <line x1={cx-5} y1={cy} x2={cx+5} y2={cy} stroke={GOLD} strokeWidth="0.5" opacity="0.35" />
          <line x1={cx} y1={cy-5} x2={cx} y2={cy+5} stroke={GOLD} strokeWidth="0.5" opacity="0.35" />
        </g>
      ))}

      {/* ── BODICE — sweetheart fitted ── */}
      <path d="M138 150 Q138 130 152 122 Q162 115 170 118 Q178 115 188 122 Q202 130 202 150 L198 222 L142 222 Z"
        fill="#0e0c0a" stroke={GOLD} strokeWidth="0.8" />
      {/* Sweetheart neckline dip */}
      <path d="M150 124 Q160 110 170 118 Q180 110 190 124"
        fill="#131008" stroke={GOLD} strokeWidth="0.8" />
      {/* Bodice sheen highlight — subtle gold glint */}
      <path d="M148 152 Q148 134 158 126 L155 160 Z"
        fill={GOLD} opacity="0.06" />
      {/* Corset boning lines */}
      <line x1="158" y1="124" x2="154" y2="220" stroke={GOLD} strokeWidth="0.7" opacity="0.5" />
      <line x1="170" y1="119" x2="170" y2="222" stroke={GOLD} strokeWidth="0.7" opacity="0.5" />
      <line x1="182" y1="124" x2="186" y2="220" stroke={GOLD} strokeWidth="0.7" opacity="0.5" />
      {/* Bodice ruched texture */}
      <path d="M152 145 Q170 142 188 145" fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.35" />
      <path d="M150 158 Q170 155 190 158" fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.35" />
      <path d="M149 171 Q170 168 191 171" fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.35" />
      <path d="M148 184 Q170 181 192 184" fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.35" />

      {/* Sweetheart neckline gold beading */}
      {([148,153,158,163,168,172,177,182,187,191] as number[]).map((cx,i) => (
        <circle key={i} cx={cx} cy={122 + Math.abs(Math.sin(i*0.65))*6} r="1.6" fill={GOLD} opacity="0.9" />
      ))}
      {/* Second bead row */}
      {([152,158,164,170,176,182,188] as number[]).map((cx,i) => (
        <circle key={i} cx={cx} cy={128 + Math.abs(Math.sin(i*0.7))*4} r="1" fill={GOLD} opacity="0.6" />
      ))}

      {/* Waist cinch gold belt */}
      <rect x="140" y="213" width="60" height="9" rx="2.5" fill="#C8991E" />
      <rect x="140" y="213" width="60" height="9" rx="2.5" fill="url(#gownGoldH)" opacity="0.8" />
      <rect x="165" y="210" width="10" height="15" rx="2" fill="#9A7B1C" />
      <rect x="167" y="212" width="6" height="11" rx="1" fill="#F5DC8A" opacity="0.75" />
      <line x1="140" y1="217" x2="200" y2="217" stroke="#F5DC8A" strokeWidth="0.5" opacity="0.5" />

      {/* ── OFF-SHOULDER GLOVES ── */}
      {/* Left glove */}
      <path d="M138 150 Q112 162 98 205 Q94 225 104 232 Q118 224 120 205 Q130 170 144 158 Z"
        fill="#0e0c0a" stroke={GOLD} strokeWidth="0.6" />
      {/* Right glove */}
      <path d="M202 150 Q228 162 242 205 Q246 225 236 232 Q222 224 220 205 Q210 170 196 158 Z"
        fill="#0e0c0a" stroke={GOLD} strokeWidth="0.6" />
      {/* Glove highlight left — gold sheen */}
      <path d="M136 158 Q118 170 108 205" stroke={GOLD} strokeWidth="1.5" fill="none" opacity="0.15" strokeLinecap="round" />
      {/* Gold cuff left */}
      <path d="M98 218 Q110 232 122 226" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M100 214 Q112 228 124 222" fill="none" stroke={GOLD} strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
      {/* Gold cuff right */}
      <path d="M242 218 Q230 232 218 226" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M240 214 Q228 228 216 222" fill="none" stroke={GOLD} strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
      {/* Glove cuff beading left */}
      {([98,104,110,116,122] as number[]).map((cx,i) => (
        <circle key={i} cx={cx} cy={225-i*0.8} r="1.2" fill={GOLD} opacity="0.8" />
      ))}
      {/* Glove cuff beading right */}
      {([218,224,230,236,242] as number[]).map((cx,i) => (
        <circle key={i} cx={cx} cy={221+i*0.8} r="1.2" fill={GOLD} opacity="0.8" />
      ))}

      {/* ── HIDDEN GRADIENT for belt ── */}
      <defs>
        <linearGradient id="gownGoldH" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#C8991E" />
          <stop offset="50%" stopColor="#F5DC8A" />
          <stop offset="100%" stopColor="#C8991E" />
        </linearGradient>
      </defs>
    </g>
  );
}

/* ---------- Atelier I — desk + mannequin + hanging garment ---------- */
function AtelierA() {
  return (
    <svg viewBox="0 0 900 420" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="floorA" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#EFE7DA" /><stop offset="1" stopColor="#D9CDB7" />
        </linearGradient>
        <linearGradient id="wallShadeA" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="900" height="340" fill="#F4EFE5" />
      <rect className="svg-secondary-accent" x="320" y="20" width="540" height="320" rx="2" />
      <rect x="320" y="20" width="540" height="320" fill="url(#wallShadeA)" opacity="0.5" />
      <rect x="0" y="330" width="900" height="10" fill="#C9BFA9" />
      <rect x="0" y="340" width="900" height="80" fill="url(#floorA)" />
      
      {/* Brand logo wall sign */}
      <g transform="translate(560,108)">
        <text className="svg-gold-accent" fontFamily="Times New Roman, serif" fontSize="34" letterSpacing="10" fontWeight="300">SUTURA</text>
        <rect x="0" y="26" width="220" height="1.5" className="svg-gold-accent" />
      </g>
      <g stroke="#bbb" strokeWidth="1">
        <line x1="450" y1="0" x2="450" y2="60" />
        <line x1="600" y1="0" x2="600" y2="80" />
        <line x1="750" y1="0" x2="750" y2="60" />
      </g>
      <circle cx="450" cy="64" r="6" className="svg-gold-accent" />
      <circle cx="600" cy="84" r="6" className="svg-gold-accent" />
      <circle cx="750" cy="64" r="6" className="svg-gold-accent" />
      
      {/* Reception Front Desk - REACTIVE to Brand Color */}
      <g>
        {/* Desk top (gold metal & dark wood finish) */}
        <rect x="480" y="232" width="340" height="12" fill="#D4AF37" rx="1" />
        <rect x="482" y="234" width="336" height="8" fill="#3a322b" />
        
        {/* Desk body (secondary brand color!) */}
        <rect className="svg-secondary-accent" x="480" y="244" width="340" height="96" rx="2" />
        
        {/* Elegant gold panel framing */}
        <rect x="495" y="254" width="310" height="76" fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.85" />
        
        {/* Center brand plaque */}
        <rect x="600" y="270" width="100" height="42" fill="#1A1A1A" rx="3" stroke="#D4AF37" strokeWidth="1" />
        <text x="650" y="296" textAnchor="middle" className="svg-gold-accent" fontFamily="Times New Roman, serif" fontSize="13" letterSpacing="4">SUTURA</text>
      </g>

      {/* Mannequin - fixed ivory dress and gold details */}
      <HijabMannequin />

      {/* Hanging garment - luxury satin cream couture gown (fixed standard color) */}
      <g transform="translate(360,60)">
        {/* Gold Hanger */}
        <path d="M40 12 Q40 4 44 4 Q48 4 48 8 Q48 12 40 14" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M22 24 L40 14 L58 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
        <line x1="40" y1="0" x2="40" y2="10" stroke="#a89a82" strokeWidth="1" />
        
        {/* Dress silhouette */}
        <path d="M22 24 L40 16 L58 24 L68 135 L12 135 Z" fill="#FBF9F6" stroke="#E5DEC9" strokeWidth="1" />
        {/* Gold sash */}
        <rect x="29" y="55" width="22" height="4" fill="#D4AF37" />
        {/* Elegant folds and overlay */}
        <path d="M22 24 L40 16 L58 24 L52 55 L28 55 Z" fill="#F4EFE3" opacity="0.6" />
        <path d="M32 59 L20 135" stroke="#E5DEC9" strokeWidth="0.8" />
        <path d="M40 59 L40 135" stroke="#E5DEC9" strokeWidth="0.8" />
        <path d="M48 59 L60 135" stroke="#E5DEC9" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

/* ---------- Atelier II — fitting room: arched alcove, mirror, garment rack ---------- */
function AtelierB() {
  return (
    <svg viewBox="0 0 900 420" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="floorB" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#E8DDC7" /><stop offset="1" stopColor="#C9BB9C" />
        </linearGradient>
        <radialGradient id="mirrorGlass" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#F4EFE3" />
          <stop offset="1" stopColor="#B8AC91" />
        </radialGradient>
        <linearGradient id="archShade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.25" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* back wall (neutral) */}
      <rect x="0" y="0" width="900" height="340" fill="#EFE7D6" />
      {/* wainscoting line */}
      <line x1="0" y1="240" x2="900" y2="240" stroke="#C9BFA9" strokeWidth="1" />

      {/* arched feature alcove — secondary color */}
      <path
        className="svg-secondary-accent"
        d="M260 340 L260 150 Q260 40, 450 40 Q640 40, 640 150 L640 340 Z"
      />
      <path d="M260 340 L260 150 Q260 40, 450 40 Q640 40, 640 150 L640 340 Z" fill="url(#archShade)" />
      {/* arch inner trim */}
      <path
        d="M275 340 L275 152 Q275 55, 450 55 Q625 55, 625 152 L625 340"
        fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.7"
      />

      {/* floor */}
      <rect x="0" y="340" width="900" height="80" fill="url(#floorB)" />
      <line x1="0" y1="345" x2="900" y2="345" stroke="#a8987a" strokeWidth="1" />

      {/* ceiling chandelier */}
      <line x1="450" y1="0" x2="450" y2="30" stroke="#bbb" />
      <circle cx="450" cy="38" r="10" className="svg-gold-accent" />
      <circle cx="425" cy="55" r="4" className="svg-gold-accent" opacity="0.7" />
      <circle cx="475" cy="55" r="4" className="svg-gold-accent" opacity="0.7" />
      <circle cx="450" cy="65" r="3" className="svg-gold-accent" opacity="0.6" />

      {/* full-length oval mirror inside alcove, behind mannequin */}
      <g transform="translate(360,90)">
        <ellipse cx="90" cy="120" rx="78" ry="118" fill="url(#mirrorGlass)" stroke={GOLD} strokeWidth="3" />
        {/* mirror highlight streak */}
        <path d="M40 40 Q70 80 60 180" stroke="#fff" strokeWidth="6" opacity="0.35" fill="none" />
      </g>

      {/* mannequin standing in front of mirror */}
      <g transform="translate(280,10) scale(0.95)">
        <HijabMannequin />
      </g>

      {/* garment rack on the right - standard premium fashion collection */}
      <g transform="translate(680,140)">
        {/* vertical posts */}
        <rect x="0" y="0" width="3" height="200" fill="#3a322b" />
        <rect x="160" y="0" width="3" height="200" fill="#3a322b" />
        {/* top rail */}
        <rect x="0" y="0" width="163" height="4" className="svg-gold-accent" />
        {/* bases */}
        <rect x="-15" y="200" width="33" height="4" fill="#3a322b" />
        <rect x="145" y="200" width="33" height="4" fill="#3a322b" />
        {/* hangers + garments (standard curated products) */}
        {[
          { x: 12, color: "#FAF6EE", accentColor: "#D4AF37" },
          { x: 50, color: "#3E2A1F", accentColor: "#C9BFA9" },
          { x: 88, color: "#1A1A1A", accentColor: "#D4AF37" },
          { x: 126, color: "#EDE4D3", accentColor: "#E0D7C2" },
        ].map((g, i) => (
          <g key={i} transform={`translate(${g.x},6)`}>
            {/* hook */}
            <path d="M14 0 L14 8" stroke="#D4AF37" strokeWidth="1.2" fill="none" />
            <path d="M14 0 Q14 -6 18 -6" stroke="#D4AF37" strokeWidth="1.2" fill="none" />
            {/* hanger triangle */}
            <path d="M2 12 L14 6 L26 12 Z" fill="#D4AF37" opacity="0.9" />
            {/* garment */}
            <path d={`M0 12 L14 8 L28 12 L26 130 L2 130 Z`} fill={g.color} stroke="#E5DDC9" strokeWidth="0.5" opacity="0.95" />
            <path d="M0 12 L14 8 L28 12 L24 30 L14 26 L4 30 Z" fill="#fff" opacity="0.1" />
            {/* Gold waist detail */}
            {i % 2 === 0 && <rect x="9" y="50" width="10" height="2.5" fill={g.accentColor} />}
          </g>
        ))}
      </g>

      {/* small bench in front with reactive brand textile bolts */}
      <g transform="translate(80,300)">
        {/* Bench base */}
        <rect x="0" y="0" width="140" height="14" fill="#3a322b" rx="1" />
        {/* Standard Ivory velvet cushion */}
        <rect x="2" y="-7" width="136" height="9" fill="#FAF6EE" stroke="#E5DDC9" strokeWidth="0.8" rx="1" />
        <rect x="6" y="14" width="6" height="24" fill="#3a322b" />
        <rect x="128" y="14" width="6" height="24" fill="#3a322b" />
        {/* Folded fabric bolts on the bench (reactive to the brand colors!) */}
        <rect x="22" y="-12" width="40" height="6" className="svg-accent-2" rx="1" />
        <rect x="22" y="-18" width="40" height="6" className="svg-secondary-accent" rx="1" />
      </g>

      {/* subtle wall sconces flanking arch */}
      <circle cx="170" cy="170" r="5" className="svg-gold-accent" />
      <circle cx="730" cy="170" r="5" className="svg-gold-accent" />
      <path d="M170 175 Q170 200 160 215 L180 215 Q170 200 170 175" fill={GOLD} opacity="0.15" />
      <path d="M730 175 Q730 200 720 215 L740 215 Q730 200 730 175" fill={GOLD} opacity="0.15" />
    </svg>
  );
}

function PackagingSVG({ paletteCount }: { paletteCount: number }) {
  return (
    <svg viewBox="0 0 900 360" width="100%" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
      <defs>
        {/* Drop shadow filter */}
        <filter id="luxuryShadow" x="-20%" y="-20%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000" floodOpacity="0.18" />
        </filter>
        <filter id="softShadow" x="-20%" y="-20%" width="160%" height="160%">
          <feDropShadow dx="4" dy="8" stdDeviation="7" floodColor="#000" floodOpacity="0.14" />
        </filter>
        {/* Gold gradient */}
        <linearGradient id="goldG" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#F0CA5B" />
          <stop offset="45%" stopColor="#C8991E" />
          <stop offset="100%" stopColor="#F5DC8A" />
        </linearGradient>
        {/* Bag front face — reactive */}
        <linearGradient id="bagSide" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        {/* Box top face sheen */}
        <linearGradient id="boxTop" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.08" />
        </linearGradient>
        {/* Box right face dark */}
        <linearGradient id="boxRight" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.20" />
        </linearGradient>
        {/* Card side face */}
        <linearGradient id="cardSide" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* 1.  3-D SHOPPING BAG  (left)                               */}
      {/* ══════════════════════════════════════════════════════════ */}
      <g transform="translate(38, 30)" filter="url(#luxuryShadow)">
        {/* ── Ground cast shadow ── */}
        <ellipse cx="118" cy="306" rx="88" ry="9" fill="#000" opacity="0.12" />

        {/* ── Right side face (dark panel — 3-D depth) ── */}
        {/* parallelogram: bag right face */}
        <path
          d="M165 48 L205 28 L205 270 L165 290 Z"
          className="svg-secondary-accent"
          style={{ filter: "brightness(0.55)" }}
        />
        {/* side face overlay for depth */}
        <path d="M165 48 L205 28 L205 270 L165 290 Z" fill="url(#bagSide)" />
        {/* side face gold border */}
        <path d="M165 48 L205 28 L205 270 L165 290" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.5" />

        {/* ── Bag top edge (opening) with gold foil rim ── */}
        <path d="M15 48 L165 48 L205 28 L55 28 Z" fill="#C8991E" opacity="0.55" />
        <path d="M15 48 L165 48 L205 28 L55 28 Z" fill="none" stroke="#D4AF37" strokeWidth="1" />

        {/* ── Main front face ── */}
        <rect className="svg-secondary-accent" x="15" y="48" width="150" height="242" rx="1" />

        {/* ── Bag front subtle highlight strip ── */}
        <rect x="15" y="48" width="22" height="242" fill="#fff" opacity="0.07" />

        {/* ── Gold foil branded panel ── */}
        <rect x="35" y="100" width="110" height="120" fill="#FAF6EE" stroke="url(#goldG)" strokeWidth="1.2" rx="1" />
        <rect x="39" y="104" width="102" height="112" fill="none" stroke="#E5DEC9" strokeWidth="0.6" />
        {/* Typography on front */}
        <text x="90" y="148" textAnchor="middle" fill="#1A1A1A" fontFamily="Times New Roman, serif" fontSize="13" letterSpacing="5" fontWeight="700">SUTURA</text>
        <line x1="62" y1="157" x2="118" y2="157" stroke="#D4AF37" strokeWidth="0.8" />
        <text x="90" y="170" textAnchor="middle" fill="#a39179" fontFamily="Helvetica, Arial, sans-serif" fontSize="7" letterSpacing="3.5">ATELIER</text>
        <text x="90" y="194" textAnchor="middle" fill="#bbb" fontFamily="Helvetica, Arial, sans-serif" fontSize="5.5" letterSpacing="2">LONDON</text>

        {/* ── Twisted rope handles — 3-D ── */}
        {/* Left handle */}
        <path d="M52 48 C44 10 72 2 82 28" fill="none" stroke="url(#goldG)" strokeWidth="3" strokeLinecap="round" />
        <path d="M52 48 C44 10 72 2 82 28" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity="0.3" strokeDasharray="4 4" />
        {/* Right handle */}
        <path d="M98 28 C108 2 136 10 128 48" fill="none" stroke="url(#goldG)" strokeWidth="3" strokeLinecap="round" />
        <path d="M98 28 C108 2 136 10 128 48" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity="0.3" strokeDasharray="4 4" />

        {/* ── Bottom fold detail ── */}
        <line x1="15" y1="275" x2="165" y2="275" stroke="#000" strokeWidth="0.6" opacity="0.12" />
        <line x1="15" y1="280" x2="165" y2="280" stroke="#D4AF37" strokeWidth="0.5" opacity="0.4" />
      </g>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* 2.  3-D GIFT BOX (center, isometric view)                  */}
      {/* ══════════════════════════════════════════════════════════ */}
      <g transform="translate(305, 40)" filter="url(#luxuryShadow)">
        {/* ── Ground shadow ── */}
        <ellipse cx="145" cy="298" rx="115" ry="10" fill="#000" opacity="0.13" />

        {/* === BOX BASE === */}
        {/* Base front face */}
        <path d="M30 160 L200 160 L200 278 L30 278 Z" className="svg-secondary-accent" />
        {/* Base right face */}
        <path d="M200 160 L260 120 L260 238 L200 278 Z" className="svg-secondary-accent" style={{ filter: "brightness(0.5)" }} />
        <path d="M200 160 L260 120 L260 238 L200 278 Z" fill="url(#boxRight)" />

        {/* Base front gold border frame */}
        <rect x="42" y="172" width="146" height="94" fill="none" stroke="url(#goldG)" strokeWidth="1.4" />
        <rect x="48" y="178" width="134" height="82" fill="none" stroke="#FAF6EE" strokeWidth="0.5" opacity="0.25" />

        {/* Box brand text on front face */}
        <text x="115" y="225" textAnchor="middle" fill="url(#goldG)" fontFamily="Times New Roman, serif" fontSize="15" letterSpacing="6" fontWeight="400">SUTURA</text>
        <text x="115" y="242" textAnchor="middle" fill="#FAF6EE" opacity="0.75" fontFamily="Helvetica, Arial, sans-serif" fontSize="6.5" letterSpacing="3">MAISON DE COUTURE</text>

        {/* Right face gold border */}
        <path d="M212 132 L248 112 L248 228 L212 248" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.45" />

        {/* === LID === */}
        {/* Lid front face */}
        <path d="M22 120 L200 120 L200 165 L22 165 Z" className="svg-secondary-accent" style={{ filter: "brightness(1.12)" }} />
        <path d="M22 120 L200 120 L200 165 L22 165 Z" fill="url(#boxTop)" />
        {/* Lid right face */}
        <path d="M200 120 L260 80 L260 125 L200 165 Z" className="svg-secondary-accent" style={{ filter: "brightness(0.6)" }} />
        <path d="M200 120 L260 80 L260 125 L200 165 Z" fill="url(#boxRight)" />
        {/* Lid top face */}
        <path d="M22 120 L200 120 L260 80 L82 80 Z" className="svg-secondary-accent" style={{ filter: "brightness(1.3)" }} />
        <path d="M22 120 L200 120 L260 80 L82 80 Z" fill="url(#boxTop)" />

        {/* Lid gold foil border on front */}
        <rect x="34" y="127" width="154" height="30" fill="none" stroke="url(#goldG)" strokeWidth="1" />
        {/* Gold S monogram on lid front */}
        <text x="115" y="149" textAnchor="middle" fill="url(#goldG)" fontFamily="Times New Roman, serif" fontSize="20" fontWeight="300" letterSpacing="2">S</text>

        {/* Gold top border lines */}
        <path d="M22 120 L200 120" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M22 165 L200 165" stroke="#D4AF37" strokeWidth="0.8" opacity="0.6" />
        <path d="M82 80 L260 80" stroke="#D4AF37" strokeWidth="1" opacity="0.5" />
        <path d="M22 120 L82 80" stroke="#D4AF37" strokeWidth="1" opacity="0.5" />

        {/* === LUXURY RIBBON === */}
        {/* Ribbon vertical — front face */}
        <rect x="103" y="120" width="24" height="158" fill="url(#goldG)" opacity="0.88" />
        {/* Ribbon on top */}
        <path d="M103 120 L112 80 L136 80 L127 120 Z" fill="url(#goldG)" opacity="0.88" />
        {/* Ribbon on right side lid */}
        <path d="M127 120 L136 80 L160 80 L151 120 Z" fill="url(#goldG)" opacity="0.75" />
        {/* Ribbon horizontal — front face */}
        <rect x="22" y="153" width="178" height="18" fill="url(#goldG)" opacity="0.72" />
        {/* Ribbon on right face */}
        <path d="M200 153 L260 113 L260 131 L200 171 Z" fill="url(#goldG)" opacity="0.65" />
        <path d="M200 120 L260 80" stroke="url(#goldG)" strokeWidth="14" opacity="0.72" />

        {/* Ribbon bow on top-center */}
        {/* Left loop */}
        <path d="M115 82 C95 55 85 48 100 60 C105 65 110 72 115 82 Z" fill="url(#goldG)" opacity="0.95" />
        {/* Right loop */}
        <path d="M125 82 C145 55 155 48 140 60 C135 65 130 72 125 82 Z" fill="url(#goldG)" opacity="0.95" />
        {/* Bow center knot */}
        <ellipse cx="120" cy="82" rx="7" ry="6" fill="#C8991E" stroke="url(#goldG)" strokeWidth="1" />
        <ellipse cx="120" cy="82" rx="3.5" ry="3" fill="#F5DC8A" opacity="0.7" />
        {/* Trailing ribbon ends */}
        <path d="M113 88 C108 100 104 118 108 122" fill="none" stroke="url(#goldG)" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
        <path d="M127 88 C132 100 136 118 132 122" fill="none" stroke="url(#goldG)" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      </g>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* 3.  3-D BUSINESS CARD (right — angled perspective)         */}
      {/* ══════════════════════════════════════════════════════════ */}
      <g transform="translate(640, 55)" filter="url(#softShadow)">
        {/* ── Ground shadow ── */}
        <ellipse cx="115" cy="298" rx="90" ry="8" fill="#000" opacity="0.10" />

        {/* ── BACK card (slightly behind) ── */}
        <g transform="translate(10, 18) rotate(-6)">
          <path d="M0 0 L220 0 L220 140 L0 140 Z" className="svg-secondary-accent" rx="2" opacity="0.8" />
          {/* back card bottom face for 3D depth */}
          <path d="M0 140 L220 140 L226 148 L6 148 Z" fill="#000" opacity="0.22" />
        </g>

        {/* ── FRONT card — main 3-D business card ── */}
        <g transform="translate(0, 40) rotate(4)">
          {/* Card body — ivory */}
          <rect width="220" height="140" rx="3" fill="#FAF8F5" stroke="#E0D8C5" strokeWidth="0.8" />

          {/* 3-D bottom face */}
          <path d="M0 140 L220 140 L222 150 L-2 150 Z" fill="#D4C9AE" />
          {/* 3-D right face */}
          <path d="M220 0 L222 10 L222 150 L220 140 Z" fill="#C8BEAA" />

          {/* Left brand color bar */}
          <rect width="10" height="140" className="svg-secondary-accent" rx="1" />

          {/* Inner gold foil frame */}
          <rect x="20" y="12" width="188" height="116" fill="none" stroke="url(#goldG)" strokeWidth="1" />
          <rect x="25" y="17" width="178" height="106" fill="none" stroke="#E5DEC9" strokeWidth="0.4" opacity="0.6" />

          {/* Gold emblem circle */}
          <circle cx="114" cy="52" r="18" fill="none" stroke="url(#goldG)" strokeWidth="1.2" />
          <text x="114" y="59" textAnchor="middle" fill="url(#goldG)" fontFamily="Times New Roman, serif" fontSize="19" fontWeight="300">S</text>

          {/* Brand name */}
          <text x="114" y="88" textAnchor="middle" fill="#1A1A1A" fontFamily="Times New Roman, serif" fontSize="14" letterSpacing="6" fontWeight="700">SUTURA</text>
          <line x1="72" y1="96" x2="156" y2="96" stroke="#D4AF37" strokeWidth="0.7" />
          <text x="114" y="108" textAnchor="middle" fill="#a39179" fontFamily="Helvetica, Arial, sans-serif" fontSize="7" letterSpacing="3">ATELIER LONDON</text>

          {/* Contact details */}
          <text x="114" y="122" textAnchor="middle" fill="#888" fontFamily="Helvetica, Arial, sans-serif" fontSize="6" letterSpacing="1">18 Savile Row, London W1S 3PE</text>
          <text x="114" y="132" textAnchor="middle" fill="#b0a898" fontFamily="Helvetica, Arial, sans-serif" fontSize="6" letterSpacing="0.8">hello@sutura.studio</text>

          {/* Top-right mini gold corner flourish */}
          <path d="M196 16 L208 16 L208 28" fill="none" stroke="url(#goldG)" strokeWidth="1" />
          <path d="M196 136 L208 136 L208 124" fill="none" stroke="url(#goldG)" strokeWidth="1" />
          <path d="M22 16 L32 16" fill="none" stroke="url(#goldG)" strokeWidth="1" />
          <path d="M22 136 L32 136" fill="none" stroke="url(#goldG)" strokeWidth="1" />
        </g>
      </g>
    </svg>
  );
}
