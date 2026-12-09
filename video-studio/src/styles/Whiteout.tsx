import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bookmark} from 'lucide-react';

export type WhiteoutProps = {title: string; subtitle: string; footer: string};

export const Whiteout: React.FC<WhiteoutProps> = ({title, subtitle, footer}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
  const pop = spring({frame: frame - 4, fps, config: {damping: 12}});
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 40%, #ffffff 0%, #ecebe7 100%)',
        opacity: fadeIn,
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter, Helvetica, Arial, sans-serif',
      }}
    >
      <div style={{transform: `scale(${pop})`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Bookmark size={220} fill="#111" color="#111" strokeWidth={1} />
        <div style={{fontSize: 210, fontWeight: 900, letterSpacing: -8, color: '#111', marginTop: 40, lineHeight: 1}}>
          {title}
        </div>
        <div style={{fontSize: 96, fontStyle: 'italic', fontFamily: 'Georgia, serif', color: '#111', marginTop: -6}}>
          {subtitle}
        </div>
        <div style={{fontSize: 44, color: '#222', marginTop: 120}}>{footer}</div>
      </div>
    </AbsoluteFill>
  );
};
