import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme} from '../../theme';
import {PlaceholderPlate} from '../PlaceholderPlate';

// [00:05-00:08] Smooth cinematic push toward the upright copy of
// "Before the Church Splits" on the signing table. The book becomes the
// dominant focal point while the author and crowd stay softly visible
// behind it. Warm golden light catches the book for a premium, hopeful
// finish.
//
// Frames here are local to this scene (0 = 00:05 in the full timeline).
export const BookPush: React.FC = () => {
  const frame = useCurrentFrame();

  const bgScale = interpolate(frame, [0, 90], [1.05, 1.16], {
    extrapolateRight: 'clamp',
  });
  const bgBlur = interpolate(frame, [0, 90], [0, 6], {extrapolateRight: 'clamp'});
  const bgDim = interpolate(frame, [0, 90], [0, 0.45], {extrapolateRight: 'clamp'});

  const bookScale = interpolate(frame, [0, 90], [0.82, 1.15], {
    extrapolateRight: 'clamp',
  });

  const goldLight = interpolate(frame, [0, 60, 90], [0, 0.55, 0.75], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: theme.navyDeep, overflow: 'hidden'}}>
      {/* Author + crowd, softly visible behind the book */}
      <AbsoluteFill
        style={{
          transform: `scale(${bgScale})`,
          filter: `blur(${bgBlur}px)`,
        }}
      >
        <PlaceholderPlate
          label="Author + United Crowd"
          sublabel="softly visible behind the book, still in frame"
          style={{position: 'absolute', inset: 40}}
        />
        <AbsoluteFill style={{background: theme.navyDeep, opacity: bgDim}} />
      </AbsoluteFill>

      {/* Warm golden light catching the book */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 60% at 50% 55%, ${theme.goldBright}55 0%, transparent 70%)`,
          opacity: goldLight,
        }}
      />

      {/* The book: dominant focal point, upright on the signing table */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div
          style={{
            transform: `scale(${bookScale})`,
            width: 420,
            height: 600,
            boxShadow: `0 40px 90px -20px ${theme.goldBright}66`,
          }}
        >
          <PlaceholderPlate
            label="Before the Church Splits"
            sublabel="upright hardcover, gold-lit edge light"
            style={{width: '100%', height: '100%'}}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
