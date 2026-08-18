import { useRef, useState } from 'react';

export default function CameraCapture({ onCapture, busy }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreview(url);

    const img = new Image();
    img.onload = () => onCapture(img);
    img.src = url;
  }

  return (
    <div className="capture-box">
      {preview ? (
        <img src={preview} alt="Captured leaf" />
      ) : (
        <p>📷 Photograph a crop leaf to check for disease</p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: 'none' }}
        onChange={handleFile}
      />

      <button
        className="btn-primary"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
      >
        {busy ? 'Analyzing…' : preview ? 'Retake Photo' : 'Open Camera'}
      </button>
    </div>
  );
}
