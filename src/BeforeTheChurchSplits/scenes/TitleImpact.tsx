import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from '../../theme';

// [00:00-00:02] Title card. Syncs to the "low cinematic impact" SFX (frame 0)
// and the piano bed starting underneath it. See audioCues.ts.
export const TitleImpact: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const flash = interpolate(frame, [0, 3, 14], [0.9, 0.25, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textIn = spring({frame: frame - 3, fps, config: {damping: 200}});
  const textOpacity = interpolate(textIn, [0, 1], [0, 1]);
  const textScale = interpolate(textIn, [0, 1], [1.08, 1]);

  const underline = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 120% at 50% 40%, ${theme.navy} 0%, ${theme.navyDeep} 100%)`,
      }}
    >
      {/* Impact flash, timed to the low cinematic hit at frame 0 */}
      <AbsoluteFill style={{background: '#ffffff', opacity: flash}} />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 160px',
        }}
      >
        <div
          style={{
            opacity: textOpacity,
            transform: `scale(${textScale})`,
            textAlign: 'center',
            color: theme.cream,
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: 1,
          }}
        >
          “CHURCH CONFLICT DOESN&rsquo;T
          <br />
          START WITH A SPLIT.”
        </div>
        <div
          style={{
            marginTop: 28,
            height: 3,
            width: `${underline * 220}px`,
            background: theme.gold,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
