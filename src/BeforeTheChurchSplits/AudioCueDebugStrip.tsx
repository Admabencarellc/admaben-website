import React from 'react';
import {useCurrentFrame} from 'remotion';
import {audioCues} from '../audioCues';
import {theme} from '../theme';

// Dev-only overlay listing which SFX/music/VO/ambience cues should be
// sounding at the current frame — useful while wiring up real audio.
// Disabled by default in rendered output via the `debug` prop.
export const AudioCueDebugStrip: React.FC = () => {
  const frame = useCurrentFrame();
  const active = audioCues.filter((c) => frame >= c.startFrame && frame < c.endFrame);

  if (active.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 16,
        left: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        fontFamily: 'monospace',
        fontSize: 14,
      }}
    >
      {active.map((c) => (
        <div
          key={c.id}
          style={{
            background: 'rgba(5, 11, 24, 0.7)',
            color: theme.goldBright,
            padding: '4px 8px',
            borderRadius: 4,
          }}
        >
          [{c.type}] {c.label}
        </div>
      ))}
    </div>
  );
};
