import {theme} from './theme';

// This project ships with no audio media (no TTS engine or music library
// is available in this environment). This file is the timing map a sound
// designer or a TTS/music pass should follow when real audio files are
// dropped into `public/audio/` and wired up in `BeforeTheChurchSplits.tsx`
// (see the TODOs there).

export type AudioCue = {
  id: string;
  type: 'sfx' | 'music' | 'vo' | 'ambience';
  label: string;
  startFrame: number;
  endFrame: number;
  note: string;
};

const s = (seconds: number) => Math.round(seconds * theme.fps);

export const audioCues: AudioCue[] = [
  {
    id: 'impact-hit',
    type: 'sfx',
    label: 'Low cinematic impact',
    startFrame: s(0),
    endFrame: s(0.6),
    note: 'Single low-end hit under the title card, on frame 0.',
  },
  {
    id: 'piano-bed',
    type: 'music',
    label: 'Restrained, emotional piano',
    startFrame: s(0),
    endFrame: s(5),
    note: 'Sparse, minor-leaning piano bed. Sits under the title card and the reveal shot.',
  },
  {
    id: 'conference-ambience',
    type: 'ambience',
    label: 'Busy church leadership conference room',
    startFrame: s(0),
    endFrame: s(5),
    note: 'Quiet conversations, room movement, chairs, distant PA murmur. Duck under the VO line.',
  },
  {
    id: 'vo-line-1',
    type: 'vo',
    label: '"It starts long before."',
    startFrame: s(2),
    endFrame: s(4),
    note: 'Calm, authoritative read. Starts as the dolly reveal begins.',
  },
  {
    id: 'strings-rise',
    type: 'music',
    label: 'Subtle cinematic strings swell',
    startFrame: s(4),
    endFrame: s(8),
    note: 'Enters under the tail of the VO line, carries the push into the book reveal, resolves warmly by 00:08.',
  },
];
