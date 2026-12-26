# 04 — Motion and scene building

The owner's bar (from the McDonald's reel and the Content Skills reel): the camera never stops, a new beat every
1–2 s, and **every scene ends with a move that becomes the next scene**. A first cut with still scenes joined by
fades was rejected as slow. Calm crossfades are the *other* house format — not this one.

## 1. Scene pattern

```tsx
const Scene: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.start - 0.35 || t > A.next + 0.05) return null;          // window overlaps neighbours by the transition
  const enter = eOut(ramp(t, A.start - 0.35, A.start));              // arrivals ease OUT
  const exit = eIn(ramp(t, A.next - 0.36, A.next - 0.02));           // departures ease IN, same direction as next's entry
  const pop1 = pop(t, ws(12) - 0.05);                                // element pops on its spoken word
  return <div style={{ ...fill, transform: `translateX(${1400 * (1 - enter) - 1400 * exit}px)` }}>…</div>;
};
```

- Pure functions of `t` — no state, no timers, no randomness (motion blur re-renders 16 sub-frames).
- Paint order in `<Stage>` = layer order. Put a scene that must cover the previous one later in the list.
- Times come from `A` / `ws(i)` only. Typical: pops 0.25–0.35 s, whips 0.3–0.36 s, camera moves 0.4–0.6 s.
- Easing: `eOut` arrivals, `eIn` departures and push-ins, `eInOut` camera and morphs, `eBack`/`pop` for pops.

## 2. Camera

`CAM: CamKey[]` = `[t, scale, dx, dy]` keys, eased in-out between them; add one per beat alternating ~1.0 and
~1.03 so the frame is always drifting. Scenes' own pushes and pans ride on top. Keep the camera gentle (≤ 1.06) —
big moves belong to the scenes.

## 3. Transition catalogue (the approved reel, in order — reuse by name)

| Name | Recipe |
|---|---|
| **Push into title → salmon full-bleed** | title gets a salmon chip at T−0.5; card `scale(1 + 2.5·eIn)` about the title; a salmon rect grows from 300 px tall to full frame (`eInOut`, T−0.14 → T+0.2) and becomes the salmon beat's background |
| **Smear-in words** | giant word `translateX((1−eOut)·320) scaleX(1+(1−eOut)·0.5)`, opacity ×2.5, on its spoken word |
| **Frame collapses into a grid tile** | the whole salmon frame shrinks to an 86 px tile at the next scene's first tile position, spinning `sin(c·π)·−22°`, content fading; the grid builds out from that tile |
| **Counter + row-by-row fill** | count 0→N over 0.45 s with ticks, then tiles pop in sequence across the line |
| **Tiles collapse into a node** | every tile flies to the `you` node centre and shrinks (`eIn`), card fades; node pops with overshoot on the next word |
| **Connectors draw** | `strokeDasharray = L; strokeDashoffset = L·(1−p)`, staggered 0.08; arrowheads appear at p > 0.92 |
| **Rise-in card** | card from y 1950 to its slot with `eOut`, settling rotation 5° → 1.2° |
| **Whip-pan** | outgoing `translateX(−1400·eIn)`, incoming from +1400 with `eOut`, same 0.34 s window |
| **Card-to-card pan** | cards 800 wide, **860 apart** (700 overlapped — rejected), strip shifts −860 per word over 0.4 s |
| **Fly-up handoff** | old scene `translateY(−1500·eIn)` while the next card rises from below in the same window |
| **Window morph** | one card: height animates, old rows fade up, bar title crossfades (`skills/` → Claude mark + "Claude") |
| **Tilt down + connector chain** | window scales 0.86 and moves up; connectors draw down to a node pill, then to a phone that slides in from the right |
| **Push into the phone, lights out** | the whole layer scales ×4.4 about the phone centre while the phone screen fades to dark → the dark beat |
| **Slam** | `scale(lerp(1.9, 1, eOut))`, opacity ×3, over 0.22 s on the word; a square full stop pops 0.24 s later |
| **Salmon diagonal wipe** | `Wipe` (kit): 170 px salmon band + paper slab at 22°, sweeping over 0.36 s; the end card rises *during* the wipe (starting 0.5 s before "Comment") so there is no blank paper |

Things inside a beat should also move: typing with a blinking caret, counters, bars sweeping, a cursor gliding to a
button and pressing it (`scale(1 − sin(press·π)·0.16)`), a spinner, `posted ✓`.

## 4. Motion blur

`<CameraMotionBlur shutterAngle={180} samples={16}>` around the picture only (audio outside). Keep peak motion under
~120 px/frame; spread full-screen moves over ≥ 0.34 s. 7 samples ghost visibly; 16 cost little.

## 5. Review fixes (check every reel)

| Symptom | Fix |
|---|---|
| Cards overlap on a horizontal pan | spacing ≥ card width + 60 |
| Half the frame empty on a short beat | move the card to the middle of the content zone for that beat, or push in |
| Blank paper for ~0.3 s after a wipe | start the next scene's entrance during the wipe |
| Credit line collides with the footer | merge it into the footer text on the end beat (`Chrome endFooter`) |
| Headline three lines / under the tag row | split the phrase in `HB` |
| A scene element visible before its word | its opacity must come from a ramp on that word |
| Sticker covers a sign or a headline | move it, don't shrink the sign |
