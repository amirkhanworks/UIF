import React from 'react';
import {Composition} from 'remotion';
import {Whiteout} from './styles/Whiteout';
import {TitleCard} from './styles/TitleCard';
import {Hiring, HIRING_DURATION} from './reels/Hiring';
import {HiringSplit, HIRING_SPLIT_DURATION} from './reels/HiringSplit';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="HiringSplit" component={HiringSplit} durationInFrames={HIRING_SPLIT_DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Hiring" component={Hiring} durationInFrames={HIRING_DURATION} fps={30} width={1080} height={1920} />
    <Composition
      id="TitleCard"
      component={TitleCard}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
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
