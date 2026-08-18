import { useEffect, useState } from 'react';
import CameraCapture from './components/CameraCapture.jsx';
import ResultCard from './components/ResultCard.jsx';
import SyncQueue from './components/SyncQueue.jsx';
import { classifyLeaf, CONFIDENCE_THRESHOLD } from './utils/classifier.js';
import { queueForSync, getQueue } from './utils/db.js';
import { speak } from './utils/voice.js';

export default function App() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [queue, setQueue] = useState([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  useEffect(() => {
    getQueue().then(setQueue).catch(() => {});
  }, []);

  async function handleCapture(imageEl) {
    setBusy(true);
    setResult(null);
    try {
      const diagnosis = await classifyLeaf(imageEl);
      setResult(diagnosis);
      speak(`${diagnosis.label}. ${diagnosis.advice}`, 'en-IN');

      if (diagnosis.confidence < CONFIDENCE_THRESHOLD) {
        await queueForSync({ label: diagnosis.label, confidence: diagnosis.confidence });
        const updated = await getQueue();
        setQueue(updated);
      }
    } catch (err) {
      console.error('Classification failed', err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Agro<span>Scan</span></h1>
        <p>Instant crop disease detection — no app download needed</p>
        <span className={`badge ${isOnline ? 'online' : 'offline'}`}>
          {isOnline ? '● ONLINE' : '● OFFLINE — still working'}
        </span>
      </header>

      <main>
        <CameraCapture onCapture={handleCapture} busy={busy} />
        <ResultCard result={result} queued />
        <SyncQueue items={queue} isOnline={isOnline} />
      </main>

      <footer className="footer">
        ONE MISSION. BUILD THE <span className="impossible">IMPOSSIBLE</span>.
      </footer>
    </div>
  );
}
