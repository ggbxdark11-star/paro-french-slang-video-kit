import {Composition} from 'remotion';
import {FrenchSlang} from './FrenchSlang';

export const RemotionRoot = () => (
  <Composition
    id="FrenchSlang"
    component={FrenchSlang}
    width={1080}
    height={1920}
    fps={60}
    durationInFrames={20400}
  />
);
