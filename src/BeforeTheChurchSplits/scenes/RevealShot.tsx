import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {theme} from '../../theme';
import {PlaceholderPlate} from '../PlaceholderPlate';
import {Caption} from '../Caption';

// [00:02-00:05] Smooth dolly backward + slightly upward from the signing
// table, revealing the author, waiting attendees, navy-and-gold United We
// Church branding, and the packed conference room.
//
// Frames here are local to this scene (0 = 00:02 in the full timeline).
export const RevealShot: React.FC = () => {
  const frame = useCurrentFrame();

  // Dolly back (zoom out) + upward (content settles down/reveals top).
  const scale = interpolate(frame, [0, 90], [1.28, 1], {
    extrapolateRight: 'clamp',
  });
  const shiftY = interpolate(frame, [0, 90], [46, 0], {
    extrapolateRight: 'clamp',
  });

  // Author briefly looks up and acknowledges the person in front of him,
  // around 00:04 (local frame ~60).
  const nod = interpolate(frame, [52, 60, 68], [0, -4, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: theme.navyDeep, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translateY(${shiftY}px)`,
          padding: 60,
          boxSizing: 'border-box',
        }}
      >
        {/* Packed conference room, fills the background */}
        <PlaceholderPlate
          label="Packed Conference Room"
          sublabel="attendees mingling, natural movement, realistic crowd motion"
          style={{position: 'absolute', inset: 0}}
        />

        {/* Navy-and-gold United We Church branding, top of frame */}
        <PlaceholderPlate
          label="United We Church"
          sublabel="navy & gold event branding — banner / step-and-repeat"
          style={{position: 'absolute', top: 0, left: '20%', right: '20%', height: 140}}
        />

        {/* Waiting attendees, side of frame */}
        <PlaceholderPlate
          label="Waiting Attendees"
          sublabel="smiling, interacting, in line"
          style={{position: 'absolute', bottom: 60, left: 60, width: 340, height: 220}}
        />

        {/* Signing table + author, foreground focal point */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            right: 60,
            width: 620,
            height: 300,
            transform: `rotate(${nod}deg)`,
            transformOrigin: 'bottom center',
          }}
        >
          <PlaceholderPlate
            label="Author — Signing Table"
            sublabel="looks up, warmly acknowledges the next person in line"
            style={{width: '100%', height: '100%'}}
          />
        </div>
      </AbsoluteFill>

      <Caption text="It starts long before." showFromFrame={0} showUntilFrame={60} />
    </AbsoluteFill>
  );
};
