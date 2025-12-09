# คำสั่ง Upload Docker Images ไปยัง Docker Hub (PowerShell)

# ⚠️ สำคัญ: แทนที่ <YOUR_USERNAME> ด้วย Docker Hub username ของคุณ
# เช่น ถ้า username คือ chinkrit ให้เปลี่ยนเป็น chinkrit

Write-Host "=== Docker Hub Upload Script ===" -ForegroundColor Cyan

# ขั้นตอนที่ 1: Login Docker Hub
Write-Host "`n[1/6] Login to Docker Hub..." -ForegroundColor Yellow
docker login

# ขั้นตอนที่ 2: Build Backend Image
Write-Host "`n[2/6] Building Backend Image..." -ForegroundColor Yellow
docker build -t <YOUR_USERNAME>/quasar-express-backend:latest ./backend

# ขั้นตอนที่ 3: Build Frontend Image
Write-Host "`n[3/6] Building Frontend Image..." -ForegroundColor Yellow
docker build -t <YOUR_USERNAME>/quasar-express-frontend:latest ./frontend

# ขั้นตอนที่ 4: Push Backend Image
Write-Host "`n[4/6] Pushing Backend Image..." -ForegroundColor Yellow
docker push <YOUR_USERNAME>/quasar-express-backend:latest

# ขั้นตอนที่ 5: Push Frontend Image
Write-Host "`n[5/6] Pushing Frontend Image..." -ForegroundColor Yellow
docker push <YOUR_USERNAME>/quasar-express-frontend:latest

# ขั้นตอนที่ 6: ตรวจสอบ Images
Write-Host "`n[6/6] Checking Images..." -ForegroundColor Yellow
docker images | Select-String "quasar-express"

Write-Host "`n✅ เสร็จแล้ว! ไปที่ https://hub.docker.com/repositories เพื่อดู images ของคุณ" -ForegroundColor Green

Write-Host "`n📝 Link ที่ต้องส่งให้อาจารย์:" -ForegroundColor Cyan
Write-Host "Backend:  https://hub.docker.com/r/<YOUR_USERNAME>/quasar-express-backend" -ForegroundColor White
Write-Host "Frontend: https://hub.docker.com/r/<YOUR_USERNAME>/quasar-express-frontend" -ForegroundColor White
