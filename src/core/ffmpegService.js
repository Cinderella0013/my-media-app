import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';

const ffmpeg = new FFmpeg();

// 1. โหลด FFmpeg Core เข้าสู่เบราว์เซอร์
export const initFFmpeg = async () => {
  if (!ffmpeg.loaded) {
    await ffmpeg.load();
  }
  return ffmpeg;
};

// 2. ฟังก์ชันหลักสำหรับรันคำสั่งวิดีโอ
export const processVideo = async (file, commandArgs, outputFileName) => {
  await initFFmpeg();
  
  // เขียนไฟล์ลง Virtual File System ของ FFmpeg
  await ffmpeg.writeFile(file.name, await fetchFile(file));
  
  // รันคำสั่ง (เช่น ['-i', 'input.mp4', '-ss', '00:00:05', '-t', '10', 'output.mp4'])
  await ffmpeg.exec(commandArgs);
  
  // อ่านไฟล์ที่ประมวลผลเสร็จแล้ว
  const data = await ffmpeg.readFile(outputFileName);
  
  // คืนค่าเป็น URL เพื่อให้นำไปดาวน์โหลดหรือแสดงผลต่อได้
  return URL.createObjectURL(new Blob([data.buffer], { type: 'video/mp4' }));
};