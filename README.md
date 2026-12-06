# Muja Products - Modern E-Commerce Shop

เว็บไซต์ขายสินค้าอาหารสำเร็จรูปสไตล์โมเดิร์น พร้อมอนิเมชันและระบบตะกร้าสินค้า

## 🚀 ฟีเจอร์หลัก
- หน้าหลักแสดงสินค้าพร้อมเอฟเฟกต์ลอยตัวและเคลื่อนไหว
- หน้าตะกร้าสินค้า (แยกเป็นอีกหน้าเมื่อกดเข้าตะกร้า)
- ปุ่มเลือกขนาดจอ: PC / Mobile
- รองรับภาษาไทยและอังกฤษ
- ออกแบบ responsive สำหรับมือถือและเดสก์ท็อป
- พร้อมอัปโหลด GitHub และ Deploy บน Render.com

## 📦 สินค้าที่มีในร้าน
1. อรรครส ผัดไทยสูตรโคราช (Pad Thai Korat)
2. แม่มะลิ สุกี้หยวน (Suki Yuan)
3. แม่มะลิ สุกี้หยวน รสต้มยำ (Tom Yum)
4. โนโล ต้มยำกุ้งมะนาวส้มจีบ (Tom Yum Goong)
5. พอยเซียน ยาดมสมุนไพร (Poy-Sian Nasal Inhaler)

## 🛠 วิธีการติดตั้งและรันในเครื่อง

```bash
# Clone repository
git clone <your-repo-url>
cd mujaproducts-shop

# เปิดไฟล์ index.html ในเบราว์เซอร์ได้ทันที
# หรือใช้ Live Server ใน VS Code
```

## ☁️ วิธี Deploy บน Render.com

1. อัปโหลดโค้ดทั้งหมดขึ้น **GitHub**
2. เข้าเว็บ [Render.com](https://render.com) แล้วสมัคร/ล็อกอิน
3. คลิก **"New +" → "Web Service"**
4. เชื่อมต่อกับ repository GitHub ของคุณ
5. เลือก repository นี้ แล้วกด **"Next"**
6. ในส่วน **Environment** เลือก **Static Site**
7. กด **"Create Web Service"**
8. รอสักครู่ เว็บไซต์ของคุณจะออนไลน์แบบฟรี!

## 📁 โครงสร้างไฟล์
```
mujaproducts-shop/
├── index.html          # หน้าหลัก (ร้านค้า)
├── cart.html           # หน้าตะกร้าสินค้า
├── style.css           # CSS สไตล์และอนิเมชัน
├── script.js           # JavaScript ระบบตะกร้าและอินเตอร์แอคทีฟ
├── products.json       # ข้อมูลสินค้า
├── render.yaml         # ไฟล์ตั้งค่า Render.com
├── package.json        # ไฟล์ตั้งค่าโปรเจกต์
├── .gitignore          # ไฟล์ที่ไม่ต้องอัปโหลด Git
└── README.md           # คู่มือการใช้งาน
```

## 📄 License
MIT License