import { useState } from 'react';
import './App.css'; // นำเข้าไฟล์ CSS

import VideoTrimmer from './features/Video/VideoTrimmer';
import VideoMerger from './features/Video/VideoMerger';
import TextToSpeech from './features/Audio/TextToSpeech';

function App() {
  const [activeTab, setActiveTab] = useState('trimmer');

  return (
    <div className="app-container">
      <h1>สตูดิโอสื่อออนไลน์</h1>
      <p className="subtitle">ประมวลผลบนเครื่องของคุณ 100% ปลอดภัย ไม่ต้องอัปโหลด</p>
      
      <div className="tabs">
        <button 
          className={activeTab === 'trimmer' ? 'active' : ''} 
          onClick={() => setActiveTab('trimmer')}
        >
          ✂️ ตัดวิดีโอ
        </button>
        <button 
          className={activeTab === 'merger' ? 'active' : ''} 
          onClick={() => setActiveTab('merger')}
        >
          🔗 รวมวิดีโอ
        </button>
        <button 
          className={activeTab === 'tts' ? 'active' : ''} 
          onClick={() => setActiveTab('tts')}
        >
          🔊 สังเคราะห์เสียง
        </button>
      </div>

      <div className="workspace">
        {activeTab === 'trimmer' && <VideoTrimmer />}
        {activeTab === 'merger' && <VideoMerger />}
        {activeTab === 'tts' && <TextToSpeech />}
      </div>
    </div>
  );
}

export default App;