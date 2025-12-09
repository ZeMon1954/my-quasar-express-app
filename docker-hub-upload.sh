# คำสั่ง Upload Docker Images ไปยัง Docker Hub

# ⚠️ สำคัญ: แทนที่ <YOUR_USERNAME> ด้วย Docker Hub username ของคุณ
# เช่น ถ้า username คือ chinkrit ให้เปลี่ยนเป็น chinkrit

# ขั้นตอนที่ 1: Login Docker Hub
docker login

# ขั้นตอนที่ 2: Build Backend Image
docker build -t <YOUR_USERNAME>/quasar-express-backend:latest ./backend

# ขั้นตอนที่ 3: Build Frontend Image
docker build -t <YOUR_USERNAME>/quasar-express-frontend:latest ./frontend

# ขั้นตอนที่ 4: Push Backend Image
docker push <YOUR_USERNAME>/quasar-express-backend:latest

# ขั้นตอนที่ 5: Push Frontend Image
docker push <YOUR_USERNAME>/quasar-express-frontend:latest

# ขั้นตอนที่ 6: ตรวจสอบ Images
docker images | grep quasar-express

# ✅ เสร็จแล้ว! ไปที่ https://hub.docker.com/repositories เพื่อดู images ของคุณ

# 📝 Link ที่ต้องส่งให้อาจารย์:
# Backend:  https://hub.docker.com/r/<YOUR_USERNAME>/quasar-express-backend
# Frontend: https://hub.docker.com/r/<YOUR_USERNAME>/quasar-express-frontend
