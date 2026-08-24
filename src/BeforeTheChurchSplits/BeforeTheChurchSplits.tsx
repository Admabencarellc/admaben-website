import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {theme} from '../theme';
import {TitleImpact} from './scenes/TitleImpact';
import {RevealShot} from './scenes/RevealShot';
import {BookPush} from './scenes/BookPush';
import {AudioCueDebugStrip} from './AudioCueDebugStrip';

// TODO(assets): once real footage/photos and audio exist, this is the only
// file that needs to change:
//   - Replace each <PlaceholderPlate> in scenes/*.tsx with <Img>/<Video>.
//   - Add <Audio src={staticFile('audio/...')}> tracks here, one per row
//     in audioCues.ts (impact hit, piano bed, ambience, VO, strings).
export const BeforeTheChurchSplits: React.FC<{debug?: boolean}> = ({debug = false}) => {
  const {fps} = theme;

  return (
    <AbsoluteFill style={{background: theme.navyDeep}}>
      <Sequence from={0} durationInFrames={2 * fps}>
        <TitleImpact />
      </Sequence>

      <Sequence from={2 * fps} durationInFrames={3 * fps}>
        <RevealShot />
      </Sequence>

      <Sequence from={5 * fps} durationInFrames={3 * fps}>
        <BookPush />
      </Sequence>

      {debug ? <AudioCueDebugStrip /> : null}
    </AbsoluteFill>
  );
};
