import React from 'react';
import {
  AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import {Cpu, CircuitBoard, Lightbulb, Wrench, Users} from 'lucide-react';
import {inter, serif} from '../fonts';
import captions from '../../public/captions.json';

// Full split-screen cut: the face stays on the bottom the whole time,
// and the top panel changes with each section (company → role → skills → apply).
const CLIP = staticFile('clip.mp4');
const LOGO = staticFile('logo.png');
const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);
const PANEL = 860;

const A_END = 19.0;
const B_END = 33.6;
const C_END = 59.4;
const END = 64.6;

type Cap = {text: string; start: number; end: number};
const CAPS = captions as Cap[];

// Spring that starts at absolute time `at`, inside a section that began at `offset`.
const usePop = (at: number, offset: number) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - s(at - offset), fps, config: {damping: 14, stiffness: 160}});
};

const Caption: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cap = CAPS.find((c) => t >= c.start && t < c.end + 0.25);
  if (!cap) return null;
  const pop = spring({frame: frame - s(cap.start), fps, config: {damping: 12, stiffness: 220}});
  return (
    <div style={{position: 'absolute', top: PANEL - 50, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          fontFamily: inter, fontWeight: 800, fontSize: 54, color: '#fff', background: '#111', padding: '14px 28px',
          borderRadius: 14, maxWidth: 920, textAlign: 'center', lineHeight: 1.15,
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
        fontFamily: inter, fontWeight: 800, fontSize: 32, letterSpacing: 2, padding: '13px 24px', borderRadius: 999,
        background: active ? '#F5D90A' : '#111', color: active ? '#111' : '#fff',
        scale: String(p), opacity: Math.min(1, p * 1.5),
      }}
    >
      {label}
    </div>
  );
};

// Each panel slides up and fades in when its section starts.
const PanelIn: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: PANEL, padding: '140px 90px 0',
        fontFamily: inter, color: '#111', opacity: o, translate: `0 ${(1 - o) * 40}px`,
      }}
    >
      {children}
    </div>
  );
};

const Label: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontSize: 32, fontWeight: 800, letterSpacing: 6, color: '#666'}}>{children}</div>
);

/* A. Company */
const Company: React.FC = () => {
  const logo = usePop(0.3, 0);
  const name = usePop(2.9, 0);
  const hiring = usePop(5.8, 0);
  const frame = useCurrentFrame();
  const hl = interpolate(frame, [s(6.2), s(6.8)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <PanelIn>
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
      <div style={{display: 'flex', gap: 16, marginTop: 56}}>
        <Chip label="DESIGN" at={14.2} offset={0} />
        <Chip label="HARDWARE" at={16.9} offset={0} />
        <Chip label="FIRMWARE" at={18.2} offset={0} />
      </div>
    </PanelIn>
  );
};

/* B. Role */
const Role: React.FC = () => {
  const o = A_END;
  const frame = useCurrentFrame();
  const t = o + frame / FPS;
  const title = usePop(25.6, o);
  const pills: [string, number][] = [['IOT', 25.6], ['EMBEDDED', 26.6], ['1–5 YRS', 29.1], ['MUMBAI', 31.5]];
  return (
    <PanelIn>
      <Label>● THE ROLE</Label>
      <div style={{marginTop: 30, opacity: title, translate: `0 ${(1 - title) * 50}px`}}>
        <div style={{fontFamily: serif, fontStyle: 'italic', fontSize: 120, lineHeight: 1}}>IoT / Embedded</div>
        <div style={{fontSize: 90, fontWeight: 900, letterSpacing: -3, lineHeight: 1.05, marginTop: 6}}>Systems Engineer</div>
      </div>
      <div style={{display: 'flex', gap: 14, marginTop: 50, flexWrap: 'wrap'}}>
        {pills.map(([label, at], i) => {
          const next = pills[i + 1]?.[1] ?? 99;
          return <Chip key={label} label={label} at={at} offset={o} active={t >= at && t < next} />;
        })}
      </div>
    </PanelIn>
  );
};

/* C. Skills: a growing checklist, current line highlighted */
const ITEMS = [
  {title: 'ESP32', at: 36.8, Icon: Cpu},
  {title: 'Raspberry Pi', at: 37.7, Icon: CircuitBoard},
  {title: 'Idea → Schematic', at: 40.3, Icon: Lightbulb},
  {title: 'Schematic → Working prototype', at: 42.9, Icon: Wrench},
  {title: 'Work with tech co-founders', at: 47.9, Icon: Users},
];

const SkillRow: React.FC<{i: number; offset: number; t: number}> = ({i, offset, t}) => {
  const it = ITEMS[i];
  const p = usePop(it.at, offset);
  const next = ITEMS[i + 1]?.at ?? 99;
  const active = t >= it.at && t < next;
  const {Icon} = it;
  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', gap: 24, height: 96, padding: '0 22px', borderRadius: 20, marginTop: 10,
        background: active ? '#F5D90A' : 'transparent', opacity: Math.min(1, p * 1.5) * (active ? 1 : 0.55),
        translate: `${(1 - p) * 80}px 0`,
      }}
    >
      <div style={{fontFamily: serif, fontStyle: 'italic', fontSize: 56, width: 44, color: '#111'}}>{i + 1}</div>
      <Icon size={52} color="#111" strokeWidth={1.8} />
      <div style={{fontSize: 44, fontWeight: active ? 900 : 700, letterSpacing: -1}}>{it.title}</div>
    </div>
  );
};

const Skills: React.FC = () => {
  const o = B_END;
  const frame = useCurrentFrame();
  const t = o + frame / FPS;
  return (
    <PanelIn>
      <Label>● YOU'VE WORKED ON</Label>
      <div style={{marginTop: 20, marginLeft: -22}}>
        {ITEMS.map((_, i) => <SkillRow key={i} i={i} offset={o} t={t} />)}
      </div>
    </PanelIn>
  );
};

/* D. Apply */
const Apply: React.FC = () => {
  const o = C_END;
  const p = usePop(o + 0.2, o);
  const thanks = usePop(62.4, o);
  return (
    <PanelIn>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, opacity: p}}>
        <Img src={LOGO} style={{width: 110, height: 110}} />
        <div style={{fontSize: 44, fontWeight: 900}}>Luminox Automation</div>
      </div>
      <div style={{fontFamily: serif, fontStyle: 'italic', fontSize: 160, lineHeight: 1, marginTop: 50, scale: String(0.9 + 0.1 * p)}}>
        Apply now
      </div>
      <div style={{fontSize: 44, fontWeight: 700, marginTop: 24}}>Link in the comments ↓</div>
      <div style={{fontSize: 34, fontWeight: 500, color: '#555', marginTop: 34, opacity: thanks}}>
        IoT / Embedded · 1–5 yrs · Mumbai · Thank you!
      </div>
    </PanelIn>
  );
};

export const HIRING_SPLIT_DURATION = s(END);

export const HiringSplit: React.FC = () => (
  <AbsoluteFill style={{background: '#F4F3EF'}}>
    <Audio src={CLIP} />
    <div style={{position: 'absolute', top: PANEL, left: 0, width: 1080, height: 1920 - PANEL, overflow: 'hidden'}}>
      <OffthreadVideo
        src={CLIP}
        muted
        style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 48%', scale: '1.1'}}
      />
    </div>
    <Sequence durationInFrames={s(A_END)}><Company /></Sequence>
    <Sequence from={s(A_END)} durationInFrames={s(B_END) - s(A_END)}><Role /></Sequence>
    <Sequence from={s(B_END)} durationInFrames={s(C_END) - s(B_END)}><Skills /></Sequence>
    <Sequence from={s(C_END)}><Apply /></Sequence>
    <Caption />
  </AbsoluteFill>
);
