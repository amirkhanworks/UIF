import React from 'react';
import {
  AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import {Cpu, CircuitBoard, Lightbulb, Wrench, Users, ArrowRight} from 'lucide-react';
import {inter, serif} from '../fonts';
import captions from '../../public/captions.json';

const CLIP = staticFile('clip.mp4');
const LOGO = staticFile('logo.png');
const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);

// Section boundaries (seconds), from the transcript.
const A_END = 19.0; // split screen: intro + company
const B_END = 33.6; // b-roll style: the role
const C_END = 59.4; // card list: requirements
const END = 64.6;

type Cap = {text: string; start: number; end: number};
const CAPS = captions as Cap[];

const usePop = (atSec: number, offsetSec = 0) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - s(atSec - offsetSec), fps, config: {damping: 14, stiffness: 160}});
};

// Face clip, cropped with cover. `from` = section start, so the picture stays in sync with the audio.
const Face: React.FC<{from: number; style?: React.CSSProperties; zoom?: number}> = ({from, style, zoom = 1}) => (
  <div style={{overflow: 'hidden', ...style}}>
    <OffthreadVideo
      src={CLIP}
      muted
      trimBefore={s(from)}
      style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 48%', scale: String(zoom)}}
    />
  </div>
);

// The caption phrase active at this moment (absolute time = section offset + local frame).
const Caption: React.FC<{offset: number; style: React.CSSProperties; pill?: boolean}> = ({offset, style, pill}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = offset + frame / fps;
  const cap = CAPS.find((c) => t >= c.start && t < c.end + 0.25);
  if (!cap) return null;
  const pop = spring({frame: frame - s(cap.start - offset), fps, config: {damping: 12, stiffness: 220}});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center', ...style}}>
      <div
        style={{
          fontFamily: inter, fontWeight: 800, fontSize: 56, textAlign: 'center', maxWidth: 900, lineHeight: 1.15,
          padding: pill ? '14px 28px' : 0, borderRadius: 14,
          background: pill ? '#111' : 'transparent', color: '#fff',
          textShadow: pill ? 'none' : '0 4px 18px rgba(0,0,0,0.55)',
          scale: String(0.85 + 0.15 * pop), opacity: Math.min(1, pop * 1.5),
        }}
      >
        {cap.text}
      </div>
    </div>
  );
};

const Chip: React.FC<{label: string; at: number; offset: number; active?: boolean}> = ({label, at, offset, active}) => {
  const p = usePop(at, offset);
  return (
    <div
      style={{
        fontFamily: inter, fontWeight: 800, fontSize: 34, letterSpacing: 2, padding: '14px 26px', borderRadius: 999,
        background: active ? '#F5D90A' : '#111', color: active ? '#111' : '#fff',
        scale: String(p), opacity: Math.min(1, p * 1.5),
      }}
    >
      {label}
    </div>
  );
};

/* ---------- A. Split screen: who we are ---------- */
const SplitIntro: React.FC = () => {
  const logo = usePop(0.3);
  const name = usePop(2.9);
  const hiring = usePop(5.8);
  const frame = useCurrentFrame();
  const hl = interpolate(frame, [s(6.2), s(6.8)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sub = usePop(7.7);
  const PANEL = 860;
  return (
    <AbsoluteFill style={{background: '#F4F3EF'}}>
      <Face from={0} zoom={1.1} style={{position: 'absolute', top: PANEL, left: 0, width: 1080, height: 1920 - PANEL}} />
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: PANEL, padding: '150px 90px 0', fontFamily: inter, color: '#111'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
          <Img src={LOGO} style={{width: 130, height: 130, scale: String(logo), rotate: `${(1 - logo) * -40}deg`}} />
          <div style={{opacity: name, translate: `${(1 - name) * 40}px 0`}}>
            <div style={{fontSize: 52, fontWeight: 900, letterSpacing: -1}}>Luminox Automation</div>
            <div style={{fontSize: 30, fontWeight: 500, color: '#555', marginTop: 4}}>Smart home · Patented product</div>
          </div>
        </div>
        <div style={{position: 'relative', display: 'inline-block', marginTop: 70, opacity: hiring, translate: `0 ${(1 - hiring) * 60}px`}}>
          <div style={{position: 'absolute', left: -12, right: -16, top: '46%', bottom: '4%', background: '#F5D90A', transformOrigin: 'left', scale: `${hl} 1`}} />
          <div style={{position: 'relative', fontFamily: serif, fontStyle: 'italic', fontSize: 150, lineHeight: 1}}>We're hiring</div>
        </div>
        <div style={{display: 'flex', gap: 18, marginTop: 56, opacity: sub}}>
          <Chip label="DESIGN" at={14.2} offset={0} />
          <Chip label="HARDWARE" at={16.9} offset={0} />
          <Chip label="FIRMWARE" at={18.2} offset={0} />
        </div>
      </div>
      <Caption offset={0} pill style={{top: PANEL - 52}} />
    </AbsoluteFill>
  );
};

/* ---------- B. b-roll style: the role ---------- */
const Role: React.FC = () => {
  const o = A_END;
  const frame = useCurrentFrame();
  const t = o + frame / FPS;
  const head = usePop(o + 0.2, o);
  const title = usePop(25.6, o);
  const pills: [string, number][] = [['IOT', 25.6], ['EMBEDDED', 26.6], ['1–5 YRS', 29.1], ['MUMBAI', 31.5]];
  return (
    <AbsoluteFill style={{background: '#0B0B0B', color: '#fff', fontFamily: inter}}>
      <div style={{position: 'absolute', top: 150, left: 90, right: 90}}>
        <div style={{fontSize: 34, fontWeight: 800, letterSpacing: 6, color: '#BBB', opacity: head}}>● THE ROLE</div>
        <div style={{marginTop: 26, opacity: title, translate: `0 ${(1 - title) * 50}px`}}>
          <span style={{fontFamily: serif, fontStyle: 'italic', fontSize: 120}}>IoT / Embedded</span>
          <div style={{fontSize: 92, fontWeight: 900, letterSpacing: -3, lineHeight: 1}}>Systems Engineer</div>
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 40, flexWrap: 'wrap'}}>
          {pills.map(([label, at], i) => {
            const next = pills[i + 1]?.[1] ?? 99;
            return <Chip key={label} label={label} at={at} offset={o} active={t >= at && t < next} />;
          })}
        </div>
      </div>
      <Face from={o} zoom={1.25} style={{position: 'absolute', top: 760, left: 90, width: 900, height: 880, borderRadius: 36}} />
      <Caption offset={o} style={{top: 1680}} />
    </AbsoluteFill>
  );
};

/* ---------- C. Card list: what you've worked on ---------- */
type Item = {n: number; title: string; at: number; Icon: React.FC<{size?: number; color?: string; strokeWidth?: number}>; Icon2?: typeof Cpu};
const ITEMS: Item[] = [
  {n: 1, title: 'ESP32', at: 36.8, Icon: Cpu},
  {n: 2, title: 'Raspberry Pi', at: 37.7, Icon: CircuitBoard},
  {n: 3, title: 'Idea → Schematic', at: 40.3, Icon: Lightbulb},
  {n: 4, title: 'Schematic → Working prototype', at: 42.9, Icon: Wrench},
  {n: 5, title: 'Work with tech co-founders', at: 47.9, Icon: Users},
];

const Card: React.FC<{item: Item; offset: number}> = ({item, offset}) => {
  const p = usePop(item.at, offset);
  const {Icon} = item;
  return (
    <AbsoluteFill style={{alignItems: 'center', opacity: Math.min(1, p * 1.4), translate: `${(1 - p) * 140}px 0`}}>
      <div style={{position: 'absolute', top: 170, left: 90, right: 90, fontFamily: serif, fontStyle: 'italic', fontSize: 84, color: '#22C55E', lineHeight: 1.05}}>
        {item.n}. {item.title}
      </div>
      <div
        style={{
          position: 'absolute', top: item.title.length > 20 ? 470 : 380, left: 90, right: 90, height: 360, borderRadius: 32,
          background: '#F4F3EF', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40,
          boxShadow: '0 30px 80px rgba(0,0,0,0.5)', border: '4px solid #2F5BEA',
        }}
      >
        <Icon size={190} color="#111" strokeWidth={1.4} />
        {item.n === 3 || item.n === 4 ? <ArrowRight size={90} color="#2F5BEA" strokeWidth={2.5} /> : null}
        {item.n === 3 ? <CircuitBoard size={190} color="#111" strokeWidth={1.4} /> : null}
        {item.n === 4 ? <Cpu size={190} color="#111" strokeWidth={1.4} /> : null}
      </div>
    </AbsoluteFill>
  );
};

const Requirements: React.FC = () => {
  const o = B_END;
  const intro = usePop(o + 0.3, o);
  const frame = useCurrentFrame();
  const t = o + frame / FPS;
  const current = [...ITEMS].reverse().find((it) => t >= it.at);
  return (
    <AbsoluteFill style={{background: '#0B0B0B', color: '#fff', fontFamily: inter}}>
      {!current ? (
        <div style={{position: 'absolute', top: 300, left: 90, right: 90, opacity: intro, translate: `0 ${(1 - intro) * 50}px`}}>
          <div style={{fontSize: 34, fontWeight: 800, letterSpacing: 6, color: '#BBB'}}>● YOU'VE WORKED ON</div>
          <div style={{fontFamily: serif, fontStyle: 'italic', fontSize: 130, marginTop: 20}}>5 things</div>
        </div>
      ) : (
        <Sequence key={current.n} from={s(current.at - o)} layout="none">
          <Card item={current} offset={current.at} />
        </Sequence>
      )}
      <div style={{position: 'absolute', top: 920, left: 90, right: 90, display: 'flex', gap: 12}}>
        {ITEMS.map((it) => (
          <div key={it.n} style={{flex: 1, height: 8, borderRadius: 4, background: t >= it.at ? '#22C55E' : '#333'}} />
        ))}
      </div>
      <Face from={o} zoom={1.2} style={{position: 'absolute', top: 1000, left: 90, width: 900, height: 640, borderRadius: 36}} />
      <Caption offset={o} style={{top: 1680}} />
    </AbsoluteFill>
  );
};

/* ---------- D. Apply ---------- */
const Apply: React.FC = () => {
  const o = C_END;
  const p = usePop(o + 0.2, o);
  const thanks = usePop(62.4, o);
  return (
    <AbsoluteFill>
      <Face from={o} zoom={1.2} style={{position: 'absolute', inset: 0}} />
      <div
        style={{
          position: 'absolute', left: 70, right: 70, bottom: 420, padding: '36px 40px', borderRadius: 32, background: '#F4F3EF',
          display: 'flex', alignItems: 'center', gap: 30, fontFamily: inter, color: '#111',
          translate: `0 ${(1 - p) * 300}px`, opacity: p,
        }}
      >
        <Img src={LOGO} style={{width: 120, height: 120}} />
        <div>
          <div style={{fontSize: 58, fontWeight: 900, letterSpacing: -1}}>Apply now</div>
          <div style={{fontSize: 36, fontWeight: 500, color: '#444'}}>Link in the comments ↓</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 260, left: 0, right: 0, textAlign: 'center', fontFamily: serif, fontStyle: 'italic', fontSize: 110, color: '#fff', textShadow: '0 6px 24px rgba(0,0,0,0.5)', opacity: thanks, scale: String(0.8 + 0.2 * thanks)}}>
        Thank you
      </div>
    </AbsoluteFill>
  );
};

export const HIRING_DURATION = s(END);

export const Hiring: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Audio src={CLIP} />
    <Sequence durationInFrames={s(A_END)}><SplitIntro /></Sequence>
    <Sequence from={s(A_END)} durationInFrames={s(B_END) - s(A_END)}><Role /></Sequence>
    <Sequence from={s(B_END)} durationInFrames={s(C_END) - s(B_END)}><Requirements /></Sequence>
    <Sequence from={s(C_END)}><Apply /></Sequence>
  </AbsoluteFill>
);
