import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {theme} from '../theme';

// Small closed-caption-style line for a scripted VO cue, so the trailer
// reads correctly even before a real narration track is recorded.
export const Caption: React.FC<{
  text: string;
  showFromFrame: number;
  showUntilFrame: number;
}> = ({text, showFromFrame, showUntilFrame}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [showFromFrame, showFromFrame + 10, showUntilFrame - 10, showUntilFrame],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  if (opacity <= 0) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 64,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity,
      }}
    >
      <div
        style={{
          background: 'rgba(5, 11, 24, 0.55)',
          color: theme.cream,
          padding: '10px 22px',
          borderRadius: 6,
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: 26,
          letterSpacing: 0.5,
        }}
      >
        {text}
      </div>
    </div>
  );
};
