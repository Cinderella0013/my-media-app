# 🎬 My Media App (สตูดิโอสื่อออนไลน์)

เว็บแอปพลิเคชันสำหรับจัดการไฟล์สื่อ (วิดีโอและเสียง) ที่ประมวลผลบนฝั่งเบราว์เซอร์ของผู้ใช้ (Client-Side) 100% โดยไม่ต้องอัปโหลดไฟล์ขึ้นเซิร์ฟเวอร์ ช่วยประหยัดแบนด์วิดท์และรักษาความเป็นส่วนตัวของข้อมูลผู้ใช้สูงสุด

## ✨ ฟีเจอร์หลัก (Features)

* **✂️ ตัดวิดีโอ (Video Trimmer):** ตัดช่วงเวลาของวิดีโอที่ต้องการได้อย่างแม่นยำ
* **🔗 รวมวิดีโอ (Video Merger):** นำไฟล์วิดีโอหลายไฟล์มาต่อกันเป็นไฟล์เดียว
* **🔊 สังเคราะห์เสียง (Text-to-Speech):** แปลงข้อความเป็นเสียงพูดภาษาไทยและภาษาอื่นๆ รองรับการปรับความเร็วเสียง (อาศัย Web Speech API พื้นฐานของเบราว์เซอร์)

## 🛠 เทคโนโลยีที่ใช้ (Tech Stack)

* **Frontend Framework:** [React 18](https://react.dev/)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Video Processing:** [FFmpeg.wasm](https://ffmpegwasm.netlify.app/) (`@ffmpeg/ffmpeg`, `@ffmpeg/util`)
* **Styling:** Custom CSS (Modern Card UI)

## 🚀 การติดตั้งและรันโปรเจกต์ (Installation & Development)

### สิ่งที่ต้องมี
* [Node.js](https://nodejs.org/) (เวอร์ชัน 18 ขึ้นไป)

### ขั้นตอนการรัน
1. โคลนโปรเจกต์นี้ลงมาที่เครื่องของคุณ:
   ```bash
   git clone [https://github.com/](https://github.com/)[USERNAME]/my-media-app.git
   cd my-media-app
