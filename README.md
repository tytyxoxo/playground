# DesignComponent

คลังคอมโพเนนต์ UI สำหรับ Next.js ที่สร้างด้วย **Tailwind CSS** ออกแบบให้สะอาด ใช้งานง่าย และพร้อมนำไปใช้งานจริง

## เทคโนโลยีที่ใช้

- [Next.js](https://nextjs.org) — React framework หลักของโปรเจกต์
- [Tailwind CSS](https://tailwindcss.com) — ใช้สำหรับจัดสไตล์ทั้งหมด ไม่มี CSS หรือ SCSS แยก
- [TypeScript](https://www.typescriptlang.org) — เขียนแบบ strict mode ทั้งโปรเจกต์
- [Lucide React](https://lucide.dev) — ไอคอนที่ใช้ในคอมโพเนนต์ต่างๆ

## โครงสร้างโปรเจกต์

```
src/
├── app/
│   ├── dashboard/
│   │   ├── analytics/       — หน้าวิเคราะห์ข้อมูล
│   │   ├── reports/         — หน้ารายงาน
│   │   ├── users/           — หน้าจัดการผู้ใช้
│   │   ├── settings/        — หน้าตั้งค่า
│   │   ├── playground/      — ทดสอบคอมโพเนนต์
│   │   └── templates/       — เทมเพลตสำเร็จรูป
│   │       ├── crud/
│   │       ├── inbox/
│   │       ├── landing/
│   │       ├── learning_course/
│   │       ├── settings/
│   │       └── sprint_board/
│   ├── login/               — หน้าเข้าสู่ระบบ
│   └── page.tsx             — หน้าหลัก
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── CommandPalette.tsx
│   └── ui/                  — คอมโพเนนต์ทั้งหมด
└── lib/
    └── utils.ts
```

## คอมโพเนนต์ที่มี (22 ตัว)

| คอมโพเนนต์ | คำอธิบาย |
|---|---|
| `Alert` | แสดงข้อความแจ้งเตือนหลายระดับ (info, success, warning, error) |
| `Avatar` | รูปโปรไฟล์ รองรับ image และ fallback ตัวอักษร |
| `Badge` | ป้ายแสดงสถานะหรือหมวดหมู่ |
| `Breadcrumb` | แสดง navigation path |
| `Button` | ปุ่มหลายสไตล์ รองรับ loading state และ icon |
| `Card` | กล่องเนื้อหาพร้อม header, body, footer |
| `Checkbox` | checkbox พร้อม label |
| `DropdownMenu` | เมนูแบบ dropdown |
| `EmptyState` | หน้าว่างพร้อม illustration และ action |
| `Input` | ช่องกรอกข้อมูล รองรับ icon, label, error, hint |
| `Modal` | popup dialog รองรับหลายขนาด |
| `Pagination` | ปุ่มเลื่อนหน้า |
| `Progress` | แถบแสดงความคืบหน้า |
| `Radio` | radio button พร้อม label |
| `Select` | dropdown เลือกค่า |
| `Skeleton` | placeholder ขณะโหลด |
| `Spinner` | loading indicator |
| `Table` | ตารางข้อมูลพร้อม sort และ pagination |
| `Tabs` | แท็บสลับเนื้อหา |
| `Textarea` | ช่องกรอกข้อความหลายบรรทัด |
| `Toast` | notification แบบ toast |
| `Toggle` | switch on/off |
| `Tooltip` | คำอธิบายเมื่อ hover |

## วิธีติดตั้งและรัน

```bash
npm install
npm run dev
```

จากนั้นเปิด [http://localhost:3000](http://localhost:3000) ในเบราว์เซอร์

## ข้อมูล Demo

สามารถทดลองเข้าสู่ระบบด้วย:

- **Email:** admin@example.com
- **Password:** password

---

© 2026 DesignComponent by tytyxoxo. All rights reserved.
