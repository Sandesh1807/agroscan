import { CONFIDENCE_THRESHOLD } from '../utils/classifier.js';

export default function ResultCard({ result, queued }) {
  if (!result) return null;

  const isHighConfidence = result.confidence >= CONFIDENCE_THRESHOLD;
  const pct = Math.round(result.confidence * 100);

  return (
    <div className={`result-card ${isHighConfidence ? 'high' : 'low'}`}>
      <h3>{result.label}</h3>
      <p className="confidence">
        Confidence: {pct}% — {isHighConfidence ? 'High' : 'Low'} confidence
      </p>
      <p>{result.advice}</p>

      {isHighConfidence ? (
        <p style={{ fontSize: 13, color: '#1a7f37' }}>
          ✅ Instant diagnosis delivered on-device.
        </p>
      ) : (
        <p style={{ fontSize: 13, color: '#c0392b' }}>
          ⏳ {queued
            ? 'Queued locally — will sync to an expert once you\u2019re back online.'
            : 'Queuing for expert verification…'}
        </p>
      )}

      {result.isDemo && (
        <p style={{ fontSize: 11, color: '#999', marginTop: 8 }}>
          Demo model — swap in the trained MobileNetV3 in{' '}
          <code>src/utils/classifier.js</code> for real inference.
        </p>
      )}
    </div>
  );
}
