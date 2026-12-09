import React from 'react';
import {Composition} from 'remotion';
import {Whiteout} from './styles/Whiteout';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Whiteout"
      component={Whiteout}
      durationInFrames={90}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{title: 'SAVE', subtitle: 'this reel', footer: 'Save this reel'}}
    />
  </>
);
