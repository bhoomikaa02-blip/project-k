import { Howl } from 'howler';

const sounds = {
  whoosh: new Howl({ src: ['/sounds/whoosh.mp3'], volume: 0.4 }),
  ambient: new Howl({ src: ['/sounds/ambient.mp3'], volume: 0.15, loop: true }),
};

export const playWhoosh = () => sounds.whoosh.play();
export const startAmbient = () => {
  if (!sounds.ambient.playing()) sounds.ambient.play();
};
export const stopAmbient = () => sounds.ambient.stop();
