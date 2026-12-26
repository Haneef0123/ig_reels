import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, PGRAD, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../theme/lib";
import { Av, Bar, Card, ClaudeMark, Cursor, RepoIcon, Star, Tag, Ticks } from "../../theme/ui";
import { A, BED, CHROME, CREDIT, HB, KEY, LINK, MARKS, VOICE, WORDS as WORDLIST, cues, darkW, salmonW, ws } from "./script";

/**
 * erase_data × haneefbuilds — 9:16 Instagram reel, 56 s.
 *
 * Look: house haneefbuilds template (paper grid, salmon accent, white cards, mono labels, two-tone headline).
 * Motion: a camera that never settles, 16-sample motion blur, and every scene exits with the move that becomes the
 * next scene: push-through → push into the listing → lights out → salmon frame grows from the full stop → whip →
 * whip → whip → fly-up → card pan → salmon wipe → slam.
 * Every picture and sound event is keyed to a spoken word (script.tsx), so a new take re-times the whole film.
 */

/* ---------------------------------------------------------------- 1 · repo card (0 → list) */
const CMD = "remove my data from people-search sites";
const Repo: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.list + 0.06) return null;
  const push = eIn(ramp(t, A.list - 0.62, A.list - 0.28));
  const stars = Math.round(lerp(188, 202, eOut(ramp(t, 0.18, 1.35))));
  const line = eOut(ramp(t, 0, 1.7));
  const free = ramp(t, ws(16) - 0.04, ws(16) + 0.2);
  const n = Math.floor(ramp(t, ws(4) - 0.05, ws(12)) * CMD.length);
  const drift = Math.sin(t * 0.9) * 0.4;
  return (
    <div style={{ ...fill, transformOrigin: "540px 880px", transform: `translateY(${-1250 * push}px) scale(${1 + push * 0.06})`, opacity: 1 - ramp(push, 0.35, 1) }}>
      <div style={{ ...abs({ left: 40, top: 650 - t * 5 }), transform: `rotate(${(-1.4 + drift) * (1 - push)}deg)`, transformOrigin: "50% 30%" }}>
        <Card w={1000}>
          <Bar title="github" />
          <div style={{ padding: "40px 54px 46px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontSize: 30, color: C.sub }}>
              <RepoIcon /> k7cfo / <b style={{ color: C.ink, fontWeight: 600 }}>remove-your-data</b>
            </div>
            <div style={{ fontFamily: DISPLAY, fontSize: 82, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, marginTop: 20 }}>remove-your-data</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 36, color: C.sub, marginTop: 14 }}>Delete yourself from data brokers for $0.</div>
            <div style={{ height: 2, background: "#EFECE7", margin: "30px 0" }} />
            <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
              <Star size={76} />
              <span style={{ fontFamily: DISPLAY, fontSize: 140, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.9 }}>{stars}</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 38, color: C.sub, fontWeight: 600 }}>stars</span>
              <span style={{ marginLeft: "auto", fontFamily: DISPLAY, fontSize: 60, fontWeight: 800 }}>
                16 <span style={{ fontSize: 32, color: C.sub, fontWeight: 600 }}>forks</span>
              </span>
            </div>
            <svg width={888} height={110} viewBox="0 0 888 110" style={{ marginTop: 14 }}>
              <defs>
                <linearGradient id="edSpark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={C.peach} stopOpacity={0.45} />
                  <stop offset="1" stopColor={C.peach} stopOpacity={0} />
                </linearGradient>
              </defs>
              <path d="M0 102 C150 98 260 90 380 76 S600 44 700 26 S820 10 888 4 L888 110 L0 110Z" fill="url(#edSpark)" opacity={line} />
              <path d="M0 102 C150 98 260 90 380 76 S600 44 700 26 S820 10 888 4" stroke={C.peachLn} strokeWidth={6} fill="none" strokeDasharray={1000} strokeDashoffset={1000 * (1 - line)} />
            </svg>
            <div style={{ display: "flex", gap: 14, marginTop: 22, height: 56, alignItems: "center" }}>
              <span style={{ transform: `scale(${lerp(1.9, 1, eOut(free))}) rotate(${(1 - eOut(free)) * -8}deg)`, opacity: clamp(free * 3), transformOrigin: "30% 50%" }}>
                <Tag text="$0 · Apache-2.0" kind="green" />
              </span>
              <span style={{ transform: `scale(${pop(t, ws(4) - 0.05)})` }}><Tag text="Claude Code" /></span>
              <span style={{ transform: `scale(${pop(t, ws(5) - 0.05)})` }}><Tag text="Codex · Cursor" /></span>
            </div>
            <div style={{ fontFamily: MONO, marginTop: 28, border: `3px solid ${C.peachLn}`, borderRadius: 18, padding: "20px 24px", fontSize: 28, background: "#FBF8F4", boxShadow: "0 0 0 8px rgba(244,168,132,.18)" }}>
              <span style={{ color: C.peachInk }}>&gt; </span>
              {CMD.slice(0, n)}
              <span style={{ color: C.peachLn, opacity: Math.floor(t * 4) % 2 ? 1 : 0.2 }}>|</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- 2 · the listing wall (list → dark) */
const WALL: [string, number, number, number][] = [
  ["Whitepages", 22, 700, -6],
  ["Spokeo", 820, 640, 6],
  ["MyLife", 870, 900, 3],
  ["Radaris", 30, 940, -4],
  ["Intelius", 900, 1190, 7],
  ["TruthFinder", 40, 1210, -7],
  ["BeenVerified", 850, 1420, 5],
  ["PeopleFinders", 20, 1430, 6],
];
const Listing: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.list - 0.36 || t > A.dark + 0.06) return null;
  const enter = eOut(ramp(t, A.list - 0.22, A.list + 0.12));
  const zoom = eIn(ramp(t, A.dark - 0.34, A.dark + 0.03));
  const addr = eOut(ramp(t, ws(24) - 0.04, ws(24) + 0.24));
  const phone = eOut(ramp(t, ws(26) - 0.04, ws(26) + 0.24));
  const fam = eOut(ramp(t, ws(31) - 0.04, ws(31) + 0.24));
  const stamp = ramp(t, ws(33) - 0.04, ws(33) + 0.18);
  return (
    <div style={{ ...fill, transformOrigin: "540px 1050px", transform: `translateY(${(1 - enter) * 980}px) scale(${1 + zoom * 2.35})`, opacity: 1 - ramp(zoom, 0.72, 1) }}>
      {WALL.map(([name, x, y, r], i) => {
        const p = ramp(t, A.list + 0.02 + i * 0.07, A.list + 0.3 + i * 0.07);
        return (
          <div key={name} style={{ ...abs({ left: x, top: y, width: 190, height: 104 }), background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 20, transform: `rotate(${r}deg) scale(${0.6 + 0.4 * eBack(p)})`, opacity: clamp(p * 2) * 0.72, display: "flex", alignItems: "center", justifyContent: "center", padding: 12, boxShadow: "0 18px 34px -20px rgba(70,58,46,.35)" }}>
            <span style={{ fontFamily: MONO, fontSize: 23, color: C.sub, textAlign: "center", lineHeight: 1.15 }}>{name}</span>
          </div>
        );
      })}
      <div style={{ ...abs({ left: 50, top: 700 }), transform: "rotate(-0.8deg)" }}>
        <Card w={980}>
          <Bar title="peoplesearch.example" />
          <div style={{ padding: "34px 44px 38px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <Av t="JQ" size={96} />
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: 62, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}>Jane Q. Public</div>
                <div style={{ fontFamily: MONO, fontSize: 26, color: C.sub, marginTop: 8 }}>age 41 · Sacramento, CA</div>
              </div>
              <span style={{ marginLeft: "auto" }}><Tag text="example data" size={24} /></span>
            </div>
            <div style={{ height: 2, background: "#EFECE7", margin: "26px 0" }} />
            {[
              ["HOME ADDRESS", addr, <><span style={{ display: "inline-block", height: 34, borderRadius: 7, background: C.peach, opacity: 0.85, width: 300 * addr }} /><span style={{ display: "inline-block", height: 34, borderRadius: 7, background: C.peach, opacity: 0.55, width: 150 * addr, marginLeft: 16 }} /><span style={{ fontFamily: MONO, fontSize: 24, color: C.lead, marginLeft: 16 }}>1 street, city, ZIP</span></>],
              ["PHONE NUMBER", phone, <><span style={{ fontFamily: MONO, fontSize: 30, background: C.soft, border: `2px solid ${C.cardLine}`, borderRadius: 10, padding: "8px 16px" }}>(916) ••• 4821</span><span style={{ fontFamily: MONO, fontSize: 30, background: C.soft, border: `2px solid ${C.cardLine}`, borderRadius: 10, padding: "8px 16px", marginLeft: 12 }}>(916) ••• 9077</span></>],
              ["RELATIVES", fam, <>{["D. Public", "M. Public", "+ 4 more"].map((p) => <span key={p} style={{ display: "inline-block", fontFamily: DISPLAY, fontWeight: 700, fontSize: 30, background: C.soft, border: `2px solid ${C.cardLine}`, borderRadius: 30, padding: "8px 22px", color: "#5A574F", marginRight: 12 }}>{p}</span>)}</>],
            ].map(([label, p, body], i) => (
              <div key={String(label)} style={{ marginTop: i ? 22 : 0 }}>
                <div style={{ fontFamily: MONO, fontSize: 24, color: C.peachInk, letterSpacing: "0.1em" }}>{label}</div>
                <div style={{ marginTop: 10, opacity: clamp(ramp(t, ws(i === 0 ? 24 : i === 1 ? 26 : 31) - 0.05, ws(i === 0 ? 24 : i === 1 ? 26 : 31) + 0.2) * 2.2), transform: `translateY(${(1 - (p as number)) * 26}px)` }}>{body}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div style={{ ...abs({ left: 640, top: 612 }), transform: `rotate(${lerp(10, 7, eOut(stamp))}deg) scale(${lerp(1.8, 1, eOut(stamp))})`, opacity: clamp(stamp * 3) }}>
        <span style={{ display: "inline-block", background: C.ink, color: C.cream, fontFamily: MONO, fontSize: 28, letterSpacing: "0.08em", borderRadius: 30, padding: "10px 24px" }}>PUBLIC</span>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- 3 · dark: anyone (dark → name) */
const Dark: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.dark - 0.24 || t > A.name + 0.64) return null;
  const on = ramp(t, A.dark - 0.06, A.dark + 0.14) * (1 - ramp(t, A.name + 0.32, A.name + 0.62));
  const slam = ramp(t, ws(44) - 0.04, ws(44) + 0.18);
  const dot = pop(t, ws(44) + 0.22, 0.26);
  const sub = ramp(t, ws(49) - 0.04, ws(49) + 0.2);
  const dolly = lerp(1, 1.06, ramp(t, A.dark, A.name));
  return (
    <div style={{ ...fill, opacity: on }}>
      <DarkBg t={t} />
      <div style={{ ...fill, transform: `scale(${dolly})` }}>
        <div style={{ ...abs({ left: 0, right: 0, top: 782 }), textAlign: "center", fontFamily: MONO, fontSize: 30, letterSpacing: "0.34em", color: "#9A948B", opacity: ramp(t, A.dark + 0.12, A.dark + 0.34) }}>WITH A NAME AND A BROWSER</div>
        <div style={{ ...abs({ left: 0, right: 0, top: 848 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 262, letterSpacing: "-0.06em", lineHeight: 1.06, color: C.cream, transform: `scale(${lerp(1.9, 1, eOut(slam))})`, opacity: clamp(slam * 3) }}>
          Anyone
          <span style={{ display: "inline-block", width: 46, height: 46, background: C.peach, marginLeft: 12, borderRadius: 6, transform: `scale(${dot})` }} />
        </div>
        <div style={{ ...abs({ left: 0, right: 0, top: 1250 }), textAlign: "center", opacity: clamp(sub * 3), transform: `translateY(${(1 - eOut(sub)) * 24}px)` }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,.07)", border: "2px solid rgba(255,255,255,.12)", borderRadius: 40, padding: "16px 30px", color: "#E9E2DC", fontFamily: DISPLAY, fontSize: 32, fontWeight: 700 }}>
            finds you in <span style={{ color: C.peach }}>a few seconds</span>
          </span>
        </div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- 4 · salmon: the skill's name (name → ask) */
const DOT = { x: 940, y: 1092 };
const Name: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.name - 0.26 || t > A.ask + 0.06) return null;
  const g = eInOut(ramp(t, A.name - 0.24, A.name + 0.34));
  const w = lerp(70, 1080, g);
  const h = lerp(70, 1920, g);
  const cx = lerp(DOT.x, 540, g);
  const cy = lerp(DOT.y, 960, g);
  const k = Math.min(w / 1080, h / 1920);
  const smear = ramp(t, ws(58) - 0.02, ws(58) + 0.18);
  const box = ramp(t, ws(61) - 0.04, ws(61) + 0.18);
  const pill = ramp(t, ws(63) - 0.04, ws(63) + 0.18);
  const out = eIn(ramp(t, A.ask - 0.34, A.ask - 0.02));
  return (
    <div style={{ ...abs({ left: cx - w / 2, top: cy - h / 2, width: w, height: h }), borderRadius: lerp(14, 0, g), overflow: "hidden", background: SALMON_BG, transform: `translateX(${-1500 * out}px)`, boxShadow: g < 0.98 ? "0 16px 40px -10px rgba(151,83,60,.6)" : "none" }}>
      <div style={{ ...fill, ...SALMON_GRID, opacity: 1 - eIn(g) }} />
      <div style={{ ...abs({ left: (w - 1080) / 2, top: (h - 1920) / 2, width: 1080, height: 1920 }), transform: `scale(${k})`, opacity: clamp((g - 0.55) * 2.6) }}>
        <div style={{ ...fill, transform: `scale(${lerp(1.1, 1, eOut(ramp(t, A.name, A.ask)))})` }}>
          <div style={{ ...abs({ left: 66, top: 720, width: 948, height: 380 }), border: `4px solid ${C.peachD}`, borderRadius: 18, opacity: box, transform: `scale(${lerp(1.05, 1, eOut(box))})` }}>
            <Ticks s={22} off={-13} color={C.peachD} k={eBack(box)} />
          </div>
          <div style={{ ...abs({ left: 66, top: 720, width: 948, height: 380 }), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 104, letterSpacing: "-0.05em", color: C.ink, transformOrigin: "0 50%", transform: `translateX(${(1 - eOut(smear)) * 260}px) scaleX(${1 + (1 - eOut(smear)) * 0.4})`, opacity: clamp(smear * 2.5) }}>
            remove-your-data
          </div>
          <div style={{ ...abs({ left: 0, right: 0, top: 1150 }), textAlign: "center", transform: `scale(${lerp(1.7, 1, eOut(pill))})`, opacity: clamp(pill * 3) }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 14, background: C.card, borderRadius: 40, padding: "16px 32px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, boxShadow: "0 14px 30px -10px rgba(120,60,30,.4)" }}>
              <span style={{ width: 16, height: 16, borderRadius: 8, background: C.peachD }} />
              free skill · paste it into Claude Code
            </span>
          </div>
          <div style={{ ...abs({ left: 0, right: 0, top: 1246 }), textAlign: "center", fontFamily: MONO, fontSize: 26, color: C.peachD, opacity: clamp(ramp(t, ws(63) + 0.1, ws(63) + 0.3) * 2) }}>{LINK}</div>
          <div style={{ ...abs({ left: 0, right: 0, top: 1372 }), textAlign: "center", transform: `scale(${pop(t, ws(65) - 0.05)})` }}>
            <Tag text="Apache-2.0 · $0" kind="green" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- 5 · intake questions (ask → scan) */
const QA: [string, string, number][] = [
  ["01", "Where do you live?", 67],
  ["02", "What name do brokers list you under?", 71],
  ["03", "Which phone numbers show up on listings?", 75],
];
const Ask: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.ask - 0.4 || t > A.scan + 0.06) return null;
  const enter = eOut(ramp(t, A.ask - 0.36, A.ask + 0.02));
  const out = eIn(ramp(t, A.scan - 0.34, A.scan - 0.02));
  const n = Math.floor(ramp(t, ws(67) - 0.1, ws(71) + 0.1) * CMD.length);
  return (
    <div style={{ ...fill, transform: `translateX(${1500 * (1 - enter) - 1500 * out}px)` }}>
      <div style={{ ...abs({ left: 50, top: 650 }), transform: "rotate(0.8deg)" }}>
        <Card w={980}>
          <Bar title={<><ClaudeMark size={32} /> Claude Code</>} />
          <div style={{ padding: "30px 40px 36px" }}>
            <div style={{ fontFamily: MONO, background: "#FBF8F4", border: `3px solid ${C.peachLn}`, borderRadius: 18, padding: "20px 24px", fontSize: 28, lineHeight: 1.4, boxShadow: "0 0 0 8px rgba(244,168,132,.16)" }}>
              <span style={{ color: C.peachInk }}>&gt; </span>
              {CMD.slice(0, n)}
              <span style={{ color: C.peachLn, opacity: Math.floor(t * 4) % 2 ? 1 : 0.2 }}>|</span>
            </div>
            {QA.map(([num, q, wi], i) => {
              const p = ramp(t, ws(wi) - 0.04, ws(wi) + 0.2);
              const answer = i === 0 ? "Sacramento, California" : i === 1 ? "Jane Q. Public" : "2 numbers added";
              return (
                <div key={num} style={{ display: "flex", gap: 18, marginTop: i ? 20 : 26, opacity: clamp(p * 3), transform: `translateX(${(1 - eOut(p)) * 40}px)` }}>
                  <span style={{ fontFamily: MONO, fontSize: 24, color: C.peachInk, width: 36, paddingTop: 12 }}>{num}</span>
                  <div style={{ flex: 1, borderLeft: `6px solid ${C.peach}`, background: C.peachLt, borderRadius: 12, padding: "13px 20px" }}>
                    <div style={{ fontFamily: DISPLAY, fontSize: 32, fontWeight: 600, color: C.sub, lineHeight: 1.2 }}>{q}</div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 40, fontWeight: 800, letterSpacing: "-0.02em", marginTop: 4 }}>{answer}</div>
                  </div>
                </div>
              );
            })}
            <div style={{ display: "flex", gap: 14, marginTop: 24, height: 56, alignItems: "center" }}>
              <span style={{ transform: `scale(${eBack(ramp(t, ws(78) - 0.04, ws(78) + 0.2))})` }}><Tag text="3 / 3 answered" kind="green" /></span>
              <Tag text="an example, not a real person" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- 6 · every broker (scan → forms) */
const NAMES = ["Whitepages", "Spokeo", "MyLife", "Radaris", "Intelius", "TruthFinder", "BeenVerified", "PeopleFinders", "Nuwber", "ThatsThem", "PeekYou", "PeopleSmart", "InfoTracer", "SocialCatfish", "CheckPeople", "LexisNexis", "ZoomInfo", "ContactOut", "Sync.me", "ClustrMaps", "FastPeopleSearch", "TruePeopleSearch", "FastBackgroundCheck", "AnyWho", "FamilyTreeNow"];
const HITS = new Set([0, 1, 2, 3, 4, 5, 7, 10, 13, 17, 20]);
const Scan: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.scan - 0.4 || t > A.forms + 0.06) return null;
  const enter = eOut(ramp(t, A.scan - 0.36, A.scan + 0.02));
  const out = eIn(ramp(t, A.forms - 0.34, A.forms - 0.02));
  const count = Math.round(38 * eOut(ramp(t, A.scan + 0.06, ws(89) + 0.4)));
  const sweep = ramp(t, ws(90), ws(96));
  return (
    <div style={{ ...fill, transform: `translateX(${1500 * (1 - enter) - 1500 * out}px)` }}>
      <div style={{ ...abs({ left: 46, top: 630 }), transform: "scale(1.02)", transformOrigin: "50% 0" }}>
        <Card w={988}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 22, padding: "34px 44px 0" }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 150, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.82 }}>{count}</span>
            <div style={{ paddingBottom: 8 }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 46, fontWeight: 800, letterSpacing: "-0.03em" }}>listings found</div>
              <div style={{ fontFamily: MONO, fontSize: 24, color: C.sub, marginTop: 4 }}>people-search + data brokers</div>
            </div>
            <span style={{ marginLeft: "auto", paddingBottom: 14 }}><Tag text="example data" size={24} /></span>
          </div>
          <div style={{ position: "relative", padding: "26px 34px 32px" }}>
            <div style={{ ...abs({ left: 30, right: 30, top: 20 + sweep * 460, height: 3, background: PGRAD, borderRadius: 2, opacity: sweep > 0 && sweep < 1 ? 0.55 : 0, boxShadow: "0 0 16px 3px rgba(244,168,132,.3)" }) }} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10 }}>
              {NAMES.map((n, i) => {
                const p = ramp(t, ws(90) - 0.12 + i * 0.045, ws(90) + 0.18 + i * 0.045);
                const hit = HITS.has(i);
                return (
                  <div key={n} style={{ height: 86, borderRadius: 14, border: `2px solid ${hit ? C.peachLn : C.cardLine}`, background: hit ? C.peachLt : "#F7F5F2", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "0 8px", overflow: "hidden", opacity: clamp(p * 2.4), transform: `scale(${0.8 + 0.2 * eBack(p)})` }}>
                    <span style={{ fontFamily: MONO, fontSize: n.length > 13 ? 16 : 19, color: hit ? C.peachD : C.lead, textAlign: "center", lineHeight: 1.1 }}>{n}</span>
                    {hit ? <span style={{ width: 9, height: 9, borderRadius: 5, background: C.peach }} /> : null}
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- 7 · filing the forms (forms → law) */
const FORM_STACK: [string, string][] = [
  ["Spokeo · opt-out", "request filed ✓"],
  ["Radaris · privacy form", "request filed ✓"],
  ["MyLife · privacy request", "request filed ✓"],
];
const Forms: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.forms - 0.4 || t > A.law + 0.06) return null;
  const enter = eOut(ramp(t, A.forms - 0.36, A.forms + 0.02));
  const up = eIn(ramp(t, A.law - 0.34, A.law - 0.02));
  const fillName = eOut(ramp(t, A.forms + 0.12, A.forms + 0.34));
  const fillMail = eOut(ramp(t, A.forms + 0.28, A.forms + 0.5));
  const fillUrl = eOut(ramp(t, A.forms + 0.44, A.forms + 0.66));
  const cur = eInOut(ramp(t, ws(106) - 0.06, ws(108) - 0.02));
  const press = ramp(t, ws(108) - 0.02, ws(108) + 0.18);
  const filed = ramp(t, ws(113) - 0.03, ws(113) + 0.18);
  return (
    <div style={{ ...fill, transform: `translate(${1500 * (1 - enter)}px, ${-1500 * up}px)` }}>
      <div style={{ ...abs({ left: 70, top: 690 }), width: 960, height: 800, transform: "rotate(4deg) translate(26px, 26px)", opacity: 0.5 }}>
        <Card w={960} h={800} style={{ padding: "30px 40px" }}>
          {FORM_STACK.map(([n]) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, borderBottom: "2px solid #F2EFEA", padding: "16px 0" }}>
              <span style={{ fontFamily: MONO, fontSize: 24, color: C.lead }}>{n}</span>
              <span style={{ marginLeft: "auto", width: 110, height: 26, borderRadius: 13, background: C.soft }} />
            </div>
          ))}
        </Card>
      </div>
      <div style={{ ...abs({ left: 60, top: 670 }), width: 960, height: 800, transform: "rotate(-3deg) translate(-18px, 16px)", opacity: 0.78 }}>
        <Card w={960} h={800} style={{ padding: "30px 40px" }}>
          {FORM_STACK.map(([n]) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, borderBottom: "2px solid #F2EFEA", padding: "16px 0" }}>
              <span style={{ fontFamily: MONO, fontSize: 24, color: C.lead }}>{n}</span>
              <span style={{ marginLeft: "auto", width: 110, height: 26, borderRadius: 13, background: C.soft }} />
            </div>
          ))}
        </Card>
      </div>
      <div style={{ ...abs({ left: 50, top: 650 }), width: 980 }}>
        <Card w={980}>
          <Bar title="whitepages.com/suppression-requests" />
          <div style={{ padding: "26px 40px 32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em" }}>Remove my information</div>
              <span style={{ marginLeft: "auto" }}><Tag text="official form" kind="salmon" /></span>
            </div>
            {[
              ["FULL NAME", "Jane Q. Public", fillName],
              ["EMAIL", "jane@••••.com", fillMail],
              ["LISTING URL", "whitepages.com/name/…", fillUrl],
            ].map(([label, value, p], i) => (
              <div key={String(label)} style={{ marginTop: 16 }}>
                <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.1em", color: C.lead }}>{label}</div>
                <div style={{ border: `2px solid ${C.cardLine}`, borderRadius: 12, padding: "12px 18px", fontFamily: DISPLAY, fontSize: 32, fontWeight: 700, marginTop: 6, opacity: clamp((p as number) * 2.4), transform: `translateY(${(1 - (p as number)) * 14}px)` }}>{value}</div>
              </div>
            ))}
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 24 }}>
              <div style={{ flex: 1, height: 80, borderRadius: 40, background: C.peach, display: "grid", placeItems: "center", fontFamily: DISPLAY, fontSize: 32, fontWeight: 800, boxShadow: "0 14px 28px -14px rgba(151,83,60,.6)", transform: `scale(${1 - Math.sin(press * Math.PI) * 0.05})` }}>
                Submit removal request
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 18, height: 50, alignItems: "center", opacity: clamp(filed * 3), transform: `translateY(${(1 - eOut(filed)) * 12}px)` }}>
              <Tag text="request filed ✓" kind="green" />
              <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>one by one · 38 forms</span>
            </div>
          </div>
        </Card>
      </div>
      <div style={{ ...abs({ left: lerp(880, 560, cur), top: lerp(1460, 1234, cur) }), opacity: (1 - ramp(t, ws(108) + 0.2, ws(108) + 0.34)) * ramp(t, ws(106) - 0.34, ws(106) - 0.1), transform: `scale(${1 - Math.sin(press * Math.PI) * 0.16})` }}>
        <Cursor size={64} />
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- 8 · the law + the clock (law → verify) */
const Law: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.law - 0.4 || t > A.verify + 0.06) return null;
  const enter = eOut(ramp(t, A.law - 0.36, A.law + 0.02));
  const up = eIn(ramp(t, A.verify - 0.34, A.verify - 0.02));
  const head = ramp(t, ws(114) - 0.04, ws(114) + 0.18);
  const clock = pop(t, ws(127) - 0.05, 0.32);
  const arc = eInOut(ramp(t, ws(129) - 0.04, ws(134) + 0.12));
  const gdpr = ramp(t, ws(134) - 0.02, ws(134) + 0.2);
  return (
    <div style={{ ...fill, opacity: 1 - up }}>
      <div style={{ ...fill, transform: `translateY(${(1 - enter) * 1350 - 520 * up}px) scale(${1 - 0.1 * up})` }}>
        <div style={{ ...abs({ left: 50, top: 650 }), transform: "rotate(-0.8deg)" }}>
          <Card w={980} h={830}>
            <Bar title="erasure-request.md" />
            <div style={{ padding: "30px 44px 36px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: clamp(head * 3), transform: `translateY(${(1 - eOut(head)) * 20}px)` }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 48, fontWeight: 800, letterSpacing: "-0.035em" }}>Erasure request</div>
                <span style={{ marginLeft: "auto" }}><Tag text="CCPA / CPRA" kind="salmon" /></span>
              </div>
              <div style={{ fontFamily: MONO, fontSize: 25, color: C.sub, marginTop: 12, lineHeight: 1.65, opacity: clamp(ramp(t, ws(114) + 0.12, ws(114) + 0.36) * 2.4) }}>
                To: privacy@broker.example<br />Re: deletion of personal information<br />Basis: right to delete · Cal. Civ. Code §1798.105
              </div>
              <div style={{ height: 2, background: "#EFECE7", margin: "22px 0" }} />
              <div style={{ fontFamily: DISPLAY, fontSize: 30, lineHeight: 1.55, color: "#3A3833", opacity: clamp(ramp(t, ws(117) - 0.06, ws(117) + 0.24) * 2.2), transform: `translateY(${(1 - eOut(ramp(t, ws(117) - 0.06, ws(117) + 0.24))) * 16}px)` }}>
                I am the person this record is about. Delete the public listing and the underlying record you sell, share, or license, and confirm in writing.
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 20, marginTop: 22, opacity: clamp(ramp(t, ws(129) - 0.05, ws(129) + 0.2) * 2) }}>
                <svg width={300} height={56} viewBox="0 0 300 56">
                  <path d="M4 42 C40 16 62 50 92 34 S150 8 178 34 S232 46 296 18" stroke={C.peachInk} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - eOut(ramp(t, ws(129) - 0.04, ws(129) + 0.4)))} />
                </svg>
                <span style={{ fontFamily: MONO, fontSize: 22, color: C.lead, paddingBottom: 10 }}>sent from their own inbox</span>
              </div>
            </div>
          </Card>
        </div>
        <div style={{ ...abs({ left: 640, top: 1250, width: 330, height: 330 }), borderRadius: 26, background: C.card, border: `2px solid ${C.cardLine}`, boxShadow: "0 30px 60px -24px rgba(70,58,46,.3)", transform: `rotate(3deg) scale(${clock})`, opacity: clamp(clock * 3) }}>
          <svg width={260} height={260} viewBox="0 0 260 260" style={{ position: "absolute", left: 35, top: 20 }}>
            <circle cx="130" cy="130" r="104" stroke="#EFECE7" strokeWidth={18} fill="none" />
            <circle cx="130" cy="130" r="104" stroke={C.peach} strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray={654} strokeDashoffset={654 * (1 - 0.72 * arc)} transform="rotate(-90 130 130)" />
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 92, textAlign: "center" }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 88, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.85 }}>45</div>
            <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub, marginTop: 8 }}>DAY CLOCK</div>
          </div>
        </div>
        <div style={{ ...abs({ left: 80, top: 1428 }), transform: `scale(${eBack(gdpr)})`, opacity: clamp(gdpr * 3), transformOrigin: "0 50%" }}>
          <Tag text="GDPR / UK · 1 month" />
        </div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- 9 · gone, or escalate (verify → prog) */
const ROWS: [string, string, number][] = [
  ["Whitepages", "gone", 145],
  ["Spokeo", "gone", 146],
  ["MyLife", "gone", 147],
  ["Radaris", "leftover", 149],
];
const Verify: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.verify - 0.4 || t > A.prog + 0.06) return null;
  const enter = eOut(ramp(t, A.verify - 0.36, A.verify + 0.02));
  const out = eIn(ramp(t, A.prog - 0.32, A.prog - 0.02));
  const n = 12;
  const comp = eOut(ramp(t, ws(156) - 0.02, ws(156) + 0.26));
  const slam = pop(t, ws(162) - 0.03, 0.28);
  return (
    <div style={{ ...fill, transform: `translate(${-1500 * out}px, ${(1 - enter) * 1350}px)` }}>
      <div style={{ ...abs({ left: 50, top: 650 }), transform: "rotate(0.7deg)" }}>
        <Card w={980}>
          <Bar title="removal report · chat card" />
          <div style={{ padding: "28px 40px 32px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 132, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.85, color: C.greenT }}>{n}</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em" }}>confirmed gone</span>
              <span style={{ marginLeft: "auto" }}><Tag text="verified 404" kind="green" /></span>
            </div>
            {ROWS.map(([name, st, wi], i) => {
              const p = ramp(t, A.verify + 0.12 + i * 0.05, A.verify + 0.32 + i * 0.05);
              const tp = ramp(t, ws(wi) - 0.02, ws(wi) + 0.18);
              return (
                <div key={name} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: i ? 16 : 22, borderTop: "2px solid #F2EFEA", paddingTop: 16, opacity: clamp(p * 3) }}>
                  <span style={{ fontFamily: MONO, fontSize: 30 }}>{name}</span>
                  <span style={{ fontFamily: MONO, fontSize: 22, color: C.lead }}>/name/…</span>
                  <span style={{ marginLeft: "auto", opacity: clamp(tp * 3), transform: `scale(${lerp(0.8, 1, eBack(tp))})` }}>{st === "gone" ? <Tag text="gone ✓" kind="green" /> : <Tag text="leftover" kind="salmon" />}</span>
                </div>
              );
            })}
            <div style={{ fontFamily: MONO, fontSize: 21, color: C.lead, marginTop: 20 }}>author's reported result · 79 days · Nov 2026</div>
          </div>
        </Card>
      </div>
      <div style={{ ...abs({ left: 520, top: 1372 }), width: 470, transform: `translateX(${(1 - comp) * 620}px) rotate(${lerp(9, 3.2, comp)}deg)` }}>
        <Card w={470} style={{ padding: "20px 26px", borderColor: "#F2C9B4" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 14, height: 14, background: C.peach }} />
            <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.1em", color: C.peachInk }}>IF THEY IGNORE YOU</span>
          </div>
          <div style={{ fontFamily: DISPLAY, fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em", marginTop: 8, lineHeight: 1.15, transform: `scale(${lerp(1.12, 1, slam)})`, transformOrigin: "0 50%" }}>Complaint to the regulator</div>
          <div style={{ fontFamily: MONO, fontSize: 21, color: C.sub, marginTop: 8 }}>draft ready · you press send</div>
        </Card>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- 10 · weekly recheck + progress (prog → cta) */
const STATS: [string, string, string, string][] = [
  ["gone", "12", C.greenT, C.greenBg],
  ["pending", "21", C.peachD, C.peachLt],
  ["leftover", "4", C.peachD, C.peachLt],
  ["overdue", "1", C.peachD, C.peachLt],
];
const Progress: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.prog - 0.4 || t > A.cta + 0.55) return null;
  const enter = eOut(ramp(t, A.prog - 0.36, A.prog + 0.02));
  const w1 = ramp(t, ws(166) - 0.02, ws(166) + 0.18);
  const w2 = ramp(t, ws(172) - 0.02, ws(172) + 0.2);
  const w3 = ramp(t, ws(180) - 0.02, ws(180) + 0.2);
  const w4 = ramp(t, ws(183) - 0.02, ws(183) + 0.2);
  const w5 = ramp(t, ws(189) - 0.02, ws(189) + 0.2);
  return (
    <div style={{ ...fill, transform: `translateX(${1600 * (1 - enter)}px)` }}>
      <div style={{ ...abs({ left: 56, top: 660 }), transform: "rotate(-0.6deg)" }}>
        <Card w={968}>
          <Bar title="progress · results card" />
          <div style={{ padding: "26px 40px 32px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
              {STATS.map(([label, n, fg, bg], i) => {
                const p = ramp(t, ws(166) + i * 0.06, ws(166) + 0.24 + i * 0.06);
                return (
                  <div key={label} style={{ background: bg, borderRadius: 16, padding: "16px 18px", opacity: clamp(p * 3), transform: `scale(${lerp(0.85, 1, eBack(p))})` }}>
                    <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.1em", color: fg }}>{label}</div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 62, fontWeight: 800, letterSpacing: "-0.04em", color: fg, lineHeight: 1.05 }}>{n}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20, opacity: clamp(w1 * 3) }}>
              <span style={{ fontFamily: MONO, fontSize: 23, color: C.peachInk }}>next pass in 7 days · 168h cadence</span>
              <span style={{ marginLeft: "auto" }}><Tag text="example data" size={20} /></span>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const on = ramp(t, ws(170) + i * 0.1, ws(170) + 0.24 + i * 0.1);
                return <span key={i} style={{ flex: 1, height: 44, borderRadius: 10, background: on > 0.4 ? C.peach : C.soft, border: `2px solid ${on > 0.4 ? C.peachLn : C.cardLine}`, display: "grid", placeItems: "center", fontFamily: MONO, fontSize: 20, color: on > 0.4 ? "#3A1F12" : C.lead, opacity: clamp(on * 3) }}>{on > 0.4 ? "✓" : "·"}</span>;
              })}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 20, opacity: clamp(w2 * 3), transform: `translateX(${(1 - eOut(w2)) * 40}px)` }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 30, fontWeight: 700 }}>they re-list you</span>
              <svg width={300} height={34} viewBox="0 0 300 34">
                <path d="M6 17 H270" stroke={C.peachLn} strokeWidth={5} strokeLinecap="round" strokeDasharray={300} strokeDashoffset={300 * (1 - eOut(w2))} />
                <path d="M252 4 L276 17 L252 30" stroke={C.peachLn} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={w2} />
              </svg>
              <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: C.peachInk, opacity: clamp(w3 * 3) }}>scan → repeat</span>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap", opacity: clamp(w4 * 3) }}>
              <Tag text="listing re-checked ✓" kind="green" />
              <Tag text="complaint draft ready" />
              <Tag text="$0 paid" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16, opacity: clamp(w5 * 3), transform: `translateY(${(1 - eOut(w5)) * 10}px)` }}>
              <Tag text="dashboard · optional" size={22} />
              <span style={{ fontFamily: MONO, fontSize: 20, color: C.lead }}>the chat card is the main view · dashboard optional</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- camera + picture */
/** [t, scale, dx, dy] — a slow camera that never settles; each scene's own moves ride on top of it. */
const CAM: CamKey[] = [
  [0, 1.05, 0, 10],
  [A.list - 0.35, 1.0, 0, -6],
  [A.dark, 1.03, 0, 0],
  [A.name, 1.0, 0, 6],
  [A.ask, 1.03, 0, 0],
  [A.scan, 1.0, 0, -6],
  [A.forms, 1.03, 0, 0],
  [A.law, 1.0, 0, 6],
  [A.verify, 1.03, 0, 0],
  [A.prog, 1.0, 0, -6],
  [A.cta, 1.02, 0, 0],
  [A.end, 1.05, 0, -10],
];

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta, text: CREDIT }} />
          <Headline t={t} words={WORDLIST} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Repo t={t} />
      <Listing t={t} />
      <Dark t={t} />
      <Name t={t} />
      <Ask t={t} />
      <Scan t={t} />
      <Forms t={t} />
      <Law t={t} />
      <Verify t={t} />
      <Progress t={t} />
      <Wipe t={t} a={A.cta - 0.42} b={A.cta - 0.06} />
      <KeywordCta t={t} keyword="ERASE" a={A.cta - 0.25} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const EraseDataReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDLIST} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
