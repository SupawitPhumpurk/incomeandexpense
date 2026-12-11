# Expense Tracker Backend

REST API สำหรับบันทึกรายรับและรายจ่าย ใช้ NestJS, Prisma ORM และ SQLite สำหรับการใช้งานคนเดียว ไม่มีระบบสมาชิก

## เริ่มใช้งาน

```bash
npm install
```

สร้างไฟล์ `.env` จากตัวอย่าง (บน PowerShell):

```powershell
Copy-Item .env.example .env
```

สร้าง migration แรกและฐานข้อมูล SQLite:

```bash
npm run db:migrate -- --name init
```

เริ่มเซิร์ฟเวอร์โหมดพัฒนา:

```bash
npm run start:dev
```

ค่าเริ่มต้นคือ `http://localhost:3000` ฐานข้อมูลจะอยู่ที่ `prisma/dev.db` สามารถตั้ง `DATABASE_URL` และ `PORT` ใน `.env` ได้

## API

จำนวนเงินที่ส่งและรับผ่าน API เป็นหน่วยบาท ทศนิยมได้ไม่เกิน 2 ตำแหน่ง ส่วนฐานข้อมูลเก็บเป็นจำนวนเต็มหน่วยสตางค์ วันที่ต้องเป็น ISO-8601 ที่มี timezone; ถ้าไม่ระบุวันที่ตอนสร้าง จะใช้เวลาปัจจุบัน

### เพิ่มรายการ

`POST /transactions`

```json
{
  "type": "EXPENSE",
  "amount": 125.5,
  "description": "อาหารกลางวัน",
  "category": "อาหาร",
  "date": "2026-12-11T12:00:00+07:00"
}
```

`type` ต้องเป็น `INCOME` หรือ `EXPENSE`; `category` และ `date` เป็นข้อมูลไม่บังคับ

### ดูประวัติรายการ

`GET /transactions`

รองรับตัวกรอง `type`, `from` และ `to` เช่น:

```text
GET /transactions?type=EXPENSE&from=2026-12-01T00:00:00Z&to=2026-12-31T23:59:59Z
```

ผลลัพธ์เรียงวันที่ใหม่ไปเก่า และสามารถดูรายการเดียวด้วย `GET /transactions/:id`

### แก้ไขรายการ

`PATCH /transactions/:id` ส่งเฉพาะฟิลด์ที่ต้องการเปลี่ยน เช่น:

```json
{
  "amount": 130,
  "category": null
}
```

ส่ง `category: null` เพื่อล้างหมวดหมู่

### ลบรายการ

`DELETE /transactions/:id` ตอบกลับ `204 No Content`

### สรุปยอด

`GET /transactions/summary` ส่งตัวกรอง `from` และ `to` ได้เช่นเดียวกับประวัติรายการ ผลลัพธ์มีรูปแบบ:

```json
{
  "income": 50000,
  "expense": 12500.5,
  "balance": 37499.5,
  "transactionCount": 8
}
```

ยอดคงเหลือคำนวณจากรายรับลบรายจ่าย ภายในช่วงวันที่ที่ระบุ (ถ้ามี)

## คำสั่งฐานข้อมูลและทดสอบ

```bash
npm run db:generate  # สร้าง Prisma Client
npm run db:migrate   # สร้าง/รัน migration สำหรับพัฒนา
npm run db:deploy    # รัน migration ที่มีอยู่
npm run db:studio    # เปิด Prisma Studio
npm test             # unit tests
npm run test:e2e     # HTTP e2e tests
npm run build        # สร้าง Prisma Client และ build แอป
```
