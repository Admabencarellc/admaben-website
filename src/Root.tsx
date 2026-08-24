import {Composition} from 'remotion';
import {BeforeTheChurchSplits} from './BeforeTheChurchSplits/BeforeTheChurchSplits';
import {theme} from './theme';

const DURATION_IN_SECONDS = 8;

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="BeforeTheChurchSplits"
        component={BeforeTheChurchSplits}
        durationInFrames={DURATION_IN_SECONDS * theme.fps}
        fps={theme.fps}
        width={1920}
        height={1080}
        defaultProps={{debug: true}}
      />
    </>
  );
};
