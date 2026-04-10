import { useState, useEffect } from 'react';

export default function TextToSpeech() {
  const [text, setText] = useState('');
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [rate, setRate] = useState(1);

  // ดึงรายการเสียงที่เบราว์เซอร์รองรับ (เช่น ภาษาไทย)
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      if (availableVoices.length > 0) {
        // พยายามหาเสียงภาษาไทยเป็นค่าเริ่มต้น
        const thaiVoice = availableVoices.find(v => v.lang.includes('th')) || availableVoices[0];
        setSelectedVoice(thaiVoice.name);
      }
    };
    
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices();
  }, []);

  const handleSpeak = () => {
    if (!text) return;
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find(v => v.name === selectedVoice);
    if (voice) utterance.voice = voice;
    utterance.rate = rate;
    
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="feature-card">
      <h3>สังเคราะห์เสียง (Text to Speech)</h3>
      <textarea 
        rows="4" 
        placeholder="พิมพ์ข้อความที่นี่..." 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        style={{ width: '100%', marginBottom: '10px' }}
      />
      
      <div className="controls">
        <select value={selectedVoice} onChange={(e) => setSelectedVoice(e.target.value)}>
          {voices.map(voice => (
            <option key={voice.name} value={voice.name}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>
        
        <label>
          ความเร็ว: {rate}x
          <input type="range" min="0.5" max="2" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} />
        </label>
      </div>

      <button onClick={handleSpeak} style={{ marginTop: '10px' }}>🗣️ เล่นเสียง</button>
    </div>
  );
}