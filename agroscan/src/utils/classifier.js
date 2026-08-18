// On-device disease classifier.
//
// This is the single integration point for the real model: once a
// quantized MobileNetV3 (trained on PlantVillage, per the README) is
// exported to TF.js format and dropped into /public/model/, swap the
// DEMO block below for a real tf.loadGraphModel() call.
//
// Until then, this file runs a lightweight, deterministic *demo*
// classification so the rest of the app (capture -> confidence routing
// -> voice guidance -> sync queue) is fully wireable and testable offline.

import * as tf from '@tensorflow/tfjs';

const LABELS = [
  { name: 'Healthy Leaf', advice: 'No disease detected. Keep monitoring weekly.' },
  { name: 'Early Blight', advice: 'Remove affected leaves; apply a copper-based fungicide.' },
  { name: 'Leaf Rust', advice: 'Improve airflow between plants; apply recommended fungicide.' },
  { name: 'Bacterial Spot', advice: 'Avoid overhead watering; remove and destroy infected leaves.' },
  { name: 'Powdery Mildew', advice: 'Apply sulfur-based spray; reduce leaf-surface moisture.' },
];

let modelPromise = null;

function loadModel() {
  if (!modelPromise) {
    // Placeholder "model": ensures tf.js + backend actually initializes
    // on-device, proving the in-browser inference path works offline.
    // Replace with: modelPromise = tf.loadGraphModel('/model/model.json');
    modelPromise = tf.ready().then(() => ({ demo: true }));
  }
  return modelPromise;
}

async function imageToTensor(imageElement) {
  return tf.tidy(() =>
    tf.browser
      .fromPixels(imageElement)
      .resizeBilinear([224, 224])
      .toFloat()
      .div(255)
  );
}

/**
 * Classifies a leaf photo entirely on-device.
 * @param {HTMLImageElement} imageElement
 * @returns {Promise<{ label: string, advice: string, confidence: number }>}
 */
export async function classifyLeaf(imageElement) {
  const model = await loadModel();
  const tensor = await imageToTensor(imageElement);

  // DEMO inference: derive a pseudo-random-but-deterministic result from
  // average pixel brightness so repeated demos are stable per photo.
  const meanVal = tensor.mean().dataSync()[0];
  tensor.dispose();

  const index = Math.floor(meanVal * LABELS.length) % LABELS.length;
  const confidence = 0.55 + (meanVal % 0.4); // 0.55–0.95 range

  const result = LABELS[index];
  return {
    label: result.name,
    advice: result.advice,
    confidence: Math.min(confidence, 0.97),
    isDemo: Boolean(model.demo),
  };
}

export const CONFIDENCE_THRESHOLD = 0.75;
