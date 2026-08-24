import React from 'react';
import {theme} from '../theme';

// A labeled dashed-border card marking where a real photo/video asset
// (author, crowd, venue, book cover, etc.) should be dropped in.
// Not meant to survive into the final render — swap for <Img>/<Video>.
export const PlaceholderPlate: React.FC<{
  label: string;
  sublabel?: string;
  style?: React.CSSProperties;
}> = ({label, sublabel, style}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        border: `2px dashed ${theme.gold}88`,
        borderRadius: 12,
        background: 'linear-gradient(160deg, #10203f 0%, #0b1730 100%)',
        color: theme.gold,
        fontFamily: 'Georgia, "Times New Roman", serif',
        textAlign: 'center',
        padding: 16,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <div style={{fontSize: 22, letterSpacing: 2, textTransform: 'uppercase'}}>
        {label}
      </div>
      {sublabel ? (
        <div style={{fontSize: 14, opacity: 0.7, letterSpacing: 1}}>{sublabel}</div>
      ) : null}
    </div>
  );
};
