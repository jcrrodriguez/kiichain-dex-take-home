import { Composition } from 'remotion';
import { StyleguideX, DURATION } from './StyleguideX';

export const Root = () => (
  <Composition
    id="StyleguideX"
    component={StyleguideX}
    durationInFrames={DURATION}
    fps={60}
    width={1920}
    height={1080}
  />
);
