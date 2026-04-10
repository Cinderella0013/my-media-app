import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import { initFFmpeg } from '../../core/ffmpegService';

export default function VideoMerger() {
  const [files, setFiles] = useState([]);
  const [resultVideo, setResultVideo] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleMerge = async () => {
    if (files.length < 2) {
      alert('กรุณาเลือกอย่างน้อย 2 ไฟล์');
      return;
    }
    setIsProcessing(true);
    try {
      const ffmpeg = await initFFmpeg();
      let fileListText = '';

      // 1. เขียนวิดีโอทุกไฟล์ลงใน Virtual File System (VFS)
      for (let i = 0; i < files.length; i++) {
        const fileName = `vid${i}.mp4`;
        await ffmpeg.writeFile(fileName, await fetchFile(files[i]));
        fileListText += `file '${fileName}'\n`; // เตรียมข้อความสำหรับ list.txt
      }

      // 2. เขียนไฟล์ list.txt ลง VFS เพื่อให้ FFmpeg อ่าน
      await ffmpeg.writeFile('list.txt', fileListText);

      // 3. รันคำสั่งรวมไฟล์ (ใช้ -c copy เพื่อความรวดเร็วโดยไม่ต้องเข้ารหัสใหม่ ถ้า format ตรงกัน)
      await ffmpeg.exec(['-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', 'output_merged.mp4']);

      // 4. อ่านไฟล์ผลลัพธ์
      const data = await ffmpeg.readFile('output_merged.mp4');
      const outputUrl = URL.createObjectURL(new Blob([data.buffer], { type: 'video/mp4' }));
      
      setResultVideo(outputUrl);
    } catch (error) {
      console.error("Merge error:", error);
    }
    setIsProcessing(false);
  };

  return (
    <div className="feature-card">
      <h3>รวมวิดีโอ (Merge Videos)</h3>
      <input type="file" accept="video/*" multiple onChange={(e) => setFiles(Array.from(e.target.files))} />
      <p>เลือกไฟล์แล้ว: {files.length} ไฟล์</p>
      
      <button onClick={handleMerge} disabled={isProcessing || files.length < 2}>
        {isProcessing ? 'กำลังประมวลผล...' : 'รวมไฟล์วิดีโอ'}
      </button>

      {resultVideo && (
        <div className="result-container">
          <video src={resultVideo} controls width="100%" />
          <a href={resultVideo} download="merged_video.mp4" className="btn-download">ดาวน์โหลดวิดีโอ</a>
        </div>
      )}
    </div>
  );
}