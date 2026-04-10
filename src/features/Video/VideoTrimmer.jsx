import { useState } from 'react';
import { processVideo } from '../../core/ffmpegService';

export default function VideoTrimmer() {
  const [file, setFile] = useState(null);
  const [startTime, setStartTime] = useState('00:00:00');
  const [duration, setDuration] = useState('10');
  const [resultVideo, setResultVideo] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTrim = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      // ใช้คำสั่ง FFmpeg: ตัดจาก startTime เป็นเวลา duration วินาที
      const args = ['-i', file.name, '-ss', startTime, '-t', duration, '-c', 'copy', 'output.mp4'];
      const outputUrl = await processVideo(file, args, 'output.mp4');
      setResultVideo(outputUrl);
    } catch (error) {
      console.error("Error trimming video:", error);
    }
    setIsProcessing(false);
  };

  return (
    <div>
      <h3>ตัดวิดีโอ (Trim Video)</h3>
      <input type="file" accept="video/*" onChange={(e) => setFile(e.target.files[0])} />
      <input type="text" placeholder="Start (HH:MM:SS)" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
      <input type="text" placeholder="Duration (seconds)" value={duration} onChange={(e) => setDuration(e.target.value)} />
      
      <button onClick={handleTrim} disabled={isProcessing || !file}>
        {isProcessing ? 'กำลังประมวลผล...' : 'ตัดวิดีโอ'}
      </button>

      {resultVideo && (
        <div>
          <video src={resultVideo} controls width="400" />
          <br />
          <a href={resultVideo} download="trimmed_video.mp4">ดาวน์โหลดวิดีโอ</a>
        </div>
      )}
    </div>
  );
}