import * as tf from '@tensorflow/tfjs';
import { load, type NSFWJS } from 'nsfwjs/core';
import { MobileNetV2Model } from 'nsfwjs/models/mobilenet_v2';

let model: Promise<NSFWJS> | undefined;
let queue: Promise<unknown> = Promise.resolve();

function getModel() {
  if (!model) {
    model = (async () => {
      await tf.setBackend('cpu');
      await tf.ready();
      return load('MobileNetV2', { modelDefinitions: [MobileNetV2Model] });
    })().catch(error => { model = undefined; throw error; });
  }
  return model;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

export function reviewImage(src: string): Promise<boolean> {
  const result = queue.then(async () => {
    const [classifier, image] = await Promise.all([getModel(), loadImage(src)]);
    const predictions = await classifier.classify(image, 5);
    const scores = Object.fromEntries(predictions.map(p => [p.className, p.probability]));
    return (scores.Porn || 0) + (scores.Hentai || 0) < 0.65 && (scores.Sexy || 0) < 0.85;
  });
  queue = result.catch(() => {});
  return result;
}
