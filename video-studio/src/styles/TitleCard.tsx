import React from 'react';
import {AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {inter, serif} from '../fonts';

// 10-second animated title card, 1080x1920. Every text layer is editable in Studio.
export const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F4F3EF',
        fontFamily: inter,
        color: '#111111',
        padding: '0 96px',
        justifyContent: 'center',
        opacity: interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
      }}
    >
      <Interactive.Div
        name="Block"
        style={{
          display: 'flex',
          flexDirection: 'column',
          transformOrigin: 'left center',
          scale: interpolate(frame, [0, durationInFrames], [1, 1.06], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
      <Interactive.Div
        name="Kicker"
        style={{
          fontSize: 44,
          fontWeight: 800,
          letterSpacing: 8,
          opacity: interpolate(frame, [0.2 * fps, 0.6 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [0.2 * fps, 0.8 * fps], ['0px 30px', '0px 0px'], {
            easing: Easing.spring({damping: 200}),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        ● NEW SERIES
      </Interactive.Div>

      <Interactive.Div
        name="Rule"
        style={{
          height: 6,
          backgroundColor: '#111111',
          marginTop: 36,
          marginBottom: 56,
          transformOrigin: 'left center',
          scale: interpolate(frame, [0.4 * fps, 1.2 * fps], ['0 1', '1 1'], {
            easing: Easing.spring({damping: 200}),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />

      <Interactive.Div
        name="Headline"
        style={{
          fontSize: 150,
          fontWeight: 900,
          lineHeight: 0.95,
          letterSpacing: -6,
          opacity: interpolate(frame, [0.8 * fps, 1.2 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          translate: interpolate(frame, [0.8 * fps, 1.6 * fps], ['0px 80px', '0px 0px'], {
            easing: Easing.spring({damping: 200}),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        How I built
      </Interactive.Div>

      <div style={{position: 'relative', alignSelf: 'flex-start', marginTop: 10}}>
        <Interactive.Div
          name="Highlight"
          style={{
            position: 'absolute',
            left: -16,
            right: -24,
            top: '42%',
            bottom: '6%',
            backgroundColor: '#F5D90A',
            transformOrigin: 'left center',
            scale: interpolate(frame, [2 * fps, 2.6 * fps], ['0 1', '1 1'], {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        />
        <Interactive.Div
          name="Accent"
          style={{
            position: 'relative',
            fontFamily: serif,
            fontStyle: 'italic',
            fontSize: 150,
            lineHeight: 1.05,
            whiteSpace: 'nowrap',
            opacity: interpolate(frame, [1.3 * fps, 1.7 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            translate: interpolate(frame, [1.3 * fps, 2.1 * fps], ['0px 80px', '0px 0px'], {
              easing: Easing.spring({damping: 200}),
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          100 sub-agents
        </Interactive.Div>
      </div>

      <Interactive.Div
        name="Footer"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 44,
          fontWeight: 500,
          marginTop: 120,
          color: '#444444',
          opacity: interpolate(frame, [3 * fps, 3.6 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        <span>Episode 01</span>
        <span>@yourhandle</span>
      </Interactive.Div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
