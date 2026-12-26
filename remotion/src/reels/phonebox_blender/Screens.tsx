import React from "react";
import { AbsoluteFill } from "remotion";
import { C, DISPLAY, MONO } from "../../theme/lib";

/**
 * PhoneBox screens, drawn by the kit and exported as textures for Blender.
 *
 * A phone render is only worth the pipeline if the *screen* is real UI, not a painted blur. These are the three faces
 * from the phonebox reel at texture resolution (900 x 1950 = the screen quad's aspect), sized for a ~700 px phone in
 * frame: hook (old Android home, 12% battery, cracked), buzz (the Claude Code notification), widgets (desk panel).
 */

const W = 900;
const H = 1950;
const PAD = 52;

const Frame: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill style={{ width: W, height: H, background: bg, padding: PAD, overflow: "hidden" }}>{children}</AbsoluteFill>
);

const StatusBar: React.FC<{ left: string; right?: string; dot?: boolean; dim?: string }> = ({ left, right, dot, dim = "rgba(245,239,234,.45)" }) => (
  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 28, letterSpacing: "0.1em", color: dim }}>
    <span>{left}</span>
    <span style={{ color: dot ? C.peach : dim }}>{right}</span>
  </div>
);

/* ---------------------------------------------------------------- 1 · the old phone, 2016 home screen */
const Crack: React.FC<{ d: string; o: number }> = ({ d, o }) => (
  <>
    <path d={d} stroke="rgba(255,255,255,.55)" strokeWidth={2.5} fill="none" opacity={o} />
    <path d={d} stroke="rgba(0,0,0,.35)" strokeWidth={5} fill="none" opacity={o * 0.5} />
  </>
);

export const ScreenHook: React.FC = () => (
  <Frame bg="linear-gradient(170deg,#3A3632,#242020)">
    <StatusBar left="09:41" right="12%" dot />
    <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 108, letterSpacing: "-0.05em", color: "#F5EFEA", marginTop: 44 }}>09:41</div>
    <div style={{ fontFamily: MONO, fontSize: 28, color: "rgba(255,255,255,.45)", marginTop: 4 }}>Tue 12 Nov · 2016</div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 26, marginTop: 62 }}>
      {Array.from({ length: 18 }, (_, i) => (
        <div key={i} style={{ height: 84, borderRadius: 20, background: "rgba(255,255,255,.13)", border: i === 4 ? `3px solid ${C.peach}` : "2px solid rgba(255,255,255,.06)" }} />
      ))}
    </div>
    <div style={{ display: "flex", gap: 26, marginTop: 34 }}>
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} style={{ flex: 1, height: 108, borderRadius: 26, background: "rgba(255,255,255,.09)", border: "2px solid rgba(255,255,255,.05)" }} />
      ))}
    </div>
    <div style={{ marginTop: 56, display: "flex", gap: 20, alignItems: "center" }}>
      <div style={{ flex: 1, height: 20, borderRadius: 10, background: "rgba(255,255,255,.14)" }}>
        <div style={{ height: "100%", width: "12%", borderRadius: 10, background: C.peach, opacity: 0.8 }} />
      </div>
      <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: "0.12em", color: C.peach }}>12%</div>
    </div>
    <div style={{ position: "absolute", left: PAD, bottom: 46, fontFamily: MONO, fontSize: 26, letterSpacing: "0.1em", color: "rgba(245,239,234,.4)" }}>
      battery low · not charging · 2016 build
    </div>
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }} viewBox={`0 0 ${W} ${H}`}>
      <Crack d="M120 250 L360 520 L300 700 L520 940" o={0.5} />
      <Crack d="M360 520 L620 470 L790 620" o={0.4} />
      <Crack d="M300 700 L120 900 L170 1180" o={0.35} />
      <Crack d="M520 940 L760 1040 L820 1300" o={0.3} />
    </svg>
  </Frame>
);

/* ---------------------------------------------------------------- 2 · the buzz: Claude needs you */
export const ScreenBuzz: React.FC = () => (
  <Frame bg="linear-gradient(170deg,#2A2522,#1B1816)">
    <StatusBar left="PHONEBOX · 21:17" right="●" dot />
    <div style={{ marginTop: 60, borderRadius: 42, background: "rgba(255,255,255,.075)", border: "1px solid rgba(244,168,132,.40)", padding: 38 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <span style={{ width: 46, height: 46, borderRadius: 12, border: `3px solid ${C.peach}`, display: "inline-block", transform: "rotate(45deg)" }} />
        <span style={{ fontFamily: MONO, fontSize: 28, letterSpacing: "0.1em", color: "rgba(245,239,234,.65)" }}>CLAUDE CODE</span>
        <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 28, color: C.peach }}>now</span>
      </div>
      <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 74, color: C.cream, marginTop: 26, lineHeight: 1.08, letterSpacing: "-0.03em" }}>Needs your input</div>
      <div style={{ fontFamily: MONO, fontSize: 28, color: "rgba(245,239,234,.55)", marginTop: 16 }}>phonebox-web · waiting</div>
      <div style={{ display: "flex", gap: 20, marginTop: 32 }}>
        <span style={{ flex: 1, textAlign: "center", background: C.peach, color: C.ink, borderRadius: 20, padding: "22px 0", fontSize: 33, fontFamily: DISPLAY, fontWeight: 800 }}>open session</span>
        <span style={{ flex: 1, textAlign: "center", border: "1px solid rgba(255,255,255,.28)", color: "rgba(245,239,234,.75)", borderRadius: 20, padding: "22px 0", fontSize: 33, fontFamily: DISPLAY, fontWeight: 700 }}>later</span>
      </div>
    </div>

    <div style={{ marginTop: 52, fontFamily: MONO, fontSize: 26, letterSpacing: "0.14em", color: "rgba(245,239,234,.42)" }}>SESSIONS</div>
    {([
      ["phonebox-web", "waiting", true],
      ["reel-editor", "working", false],
      ["caption-bot", "done", false],
      ["docs-bot", "idle", false],
      ["tests", "done", false],
    ] as const).map(([name, state, hot], i) => (
      <div key={name} style={{ display: "flex", alignItems: "center", gap: 24, padding: "30px 0", borderBottom: i < 4 ? "1px solid rgba(255,255,255,.08)" : "none" }}>
        <span style={{ width: 70, height: 70, borderRadius: 20, background: "rgba(255,255,255,.08)", display: "grid", placeItems: "center", border: `2px solid ${hot ? "rgba(244,168,132,.5)" : "transparent"}` }}>
          <span style={{ width: 26, height: 26, border: `3px solid ${hot ? C.peach : "rgba(245,239,234,.7)"}`, borderRadius: 6, transform: "rotate(45deg)" }} />
        </span>
        <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 48, color: C.cream }}>{name}</span>
        <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 14, fontFamily: MONO, fontSize: 28, color: hot ? C.peach : "rgba(245,239,234,.5)" }}>
          <span style={{ width: 19, height: 19, borderRadius: 10, background: hot ? C.peach : state === "done" ? C.green : "rgba(255,255,255,.35)" }} />
          {state}
        </span>
      </div>
    ))}
    <div style={{ position: "absolute", left: PAD, right: PAD, bottom: 40, fontFamily: MONO, fontSize: 26, letterSpacing: "0.18em", color: C.peach, textAlign: "center" }}>BUZZ · BUZZ · BUZZ</div>
  </Frame>
);

/* ---------------------------------------------------------------- 3 · the desk panel, live widgets */
const SPARK = [18, 26, 22, 38, 30, 46, 40, 58, 52, 66, 61, 74, 68, 84];
const Bars: React.FC<{ t?: number }> = () => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 150 }}>
    {[.35, .55, .42, .8, .62, .95, .7, .5, .88, .66, .45, .72].map((v, i) => (
      <span key={i} style={{ flex: 1, height: `${v * 100}%`, borderRadius: 8, background: i === 5 ? C.peach : "rgba(244,168,132,.45)" }} />
    ))}
  </div>
);

const Tile: React.FC<{ x: number; y: number; w: number; h: number; label: string; hi?: boolean; children: React.ReactNode }> = ({ x, y, w, h, label, hi, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: hi ? "#FFFDFB" : "#F7F4EF", border: `2px solid ${hi ? C.peachLn : "#ECE8E2"}`, borderRadius: 34, padding: 26, overflow: "hidden" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 24, letterSpacing: "0.1em", color: hi ? C.ink : C.sub }}>
      <span style={{ width: 12, height: 12, background: hi ? C.peach : "#CFCBC4" }} />
      {label}
    </div>
    {children}
  </div>
);

export const ScreenWidgets: React.FC = () => (
  <Frame bg="linear-gradient(170deg,#F5F2ED,#E7E3DD)">
    <StatusBar left="PHONEBOX · 21:17" right="⌁ usb" dim={C.sub} />
    <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 96, letterSpacing: "-0.05em", color: C.ink, marginTop: 26 }}>21:17</div>
    <div style={{ fontFamily: MONO, fontSize: 26, color: C.sub, marginTop: 2 }}>desk panel · everything at a glance</div>

    <div style={{ position: "relative", marginTop: 40 }}>
      <Tile x={0} y={0} w={W - PAD * 2} h={330} label="CPU" hi>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 16, marginTop: 10 }}>
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 112, letterSpacing: "-0.05em", color: C.ink, lineHeight: 1 }}>23%</span>
          <span style={{ fontFamily: MONO, fontSize: 26, color: C.greenT, paddingBottom: 16 }}>▲ 4%</span>
        </div>
        <svg width={W - PAD * 2 - 52} height={92} style={{ marginTop: 8, display: "block" }}>
          <polyline
            points={SPARK.map((v, i) => `${(i * (W - PAD * 2 - 52)) / (SPARK.length - 1)},${92 - (v / 100) * 84}`).join(" ")}
            fill="none" stroke={C.peachLn} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"
          />
        </svg>
      </Tile>

      <Tile x={0} y={360} w={390} h={360} label="NOW PLAYING">
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 42, color: C.ink, marginTop: 16, letterSpacing: "-0.02em" }}>Night Shift</div>
        <div style={{ fontFamily: MONO, fontSize: 24, color: C.sub, marginTop: 4 }}>2:41 / 4:02</div>
        <div style={{ marginTop: 30 }}><Bars /></div>
      </Tile>

      <Tile x={426} y={360} w={W - PAD * 2 - 426} h={360} label="WEATHER">
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 112, letterSpacing: "-0.05em", color: C.ink, marginTop: 20, lineHeight: 1 }}>24°</div>
        <div style={{ fontFamily: MONO, fontSize: 24, color: C.sub, marginTop: 8 }}>clear · mumbai</div>
        <div style={{ position: "absolute", right: 28, bottom: 28, width: 104, height: 104, borderRadius: 52, background: "radial-gradient(circle,#F8C9A8,#F4A884)", border: `3px solid ${C.peachLn}` }} />
      </Tile>

      <Tile x={0} y={750} w={W - PAD * 2} h={330} label="SESSIONS">
        {[["phonebox-web", "waiting", true], ["reel-editor", "working", false], ["caption-bot", "done", false]].map(([n, s, hot], i) => (
          <div key={n as string} style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 0", borderBottom: i < 2 ? "1px solid #ECE8E2" : "none" }}>
            <span style={{ width: 14, height: 14, borderRadius: 7, background: hot ? C.peach : s === "done" ? C.green : "#CFCBC4" }} />
            <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 38, color: C.ink }}>{n as string}</span>
            <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 24, color: hot ? C.peachD : C.sub }}>{s as string}</span>
          </div>
        ))}
      </Tile>

      {([["DISK", "62%"], ["GPU", "11%"], ["RAM", "4.2G"], ["UPTIME", "9d"]] as const).map(([k, v], i) => (
        <Tile key={k} x={i * ((W - PAD * 2 - 3 * 16) / 4 + 16)} y={1110} w={(W - PAD * 2 - 3 * 16) / 4} h={196} label={k}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 56, letterSpacing: "-0.04em", color: C.ink, marginTop: 16 }}>{v}</div>
        </Tile>
      ))}

      <div style={{ position: "absolute", left: 0, right: 0, top: 1340, display: "flex", alignItems: "center", gap: 16, fontFamily: MONO, fontSize: 26, color: C.sub }}>
        <span style={{ width: 14, height: 14, background: C.peach }} />
        dozens of widgets
        <span style={{ marginLeft: "auto", color: C.peachD }}>usb · no cloud</span>
      </div>
    </div>
  </Frame>
);
