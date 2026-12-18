# DM Time --- Complete Design & Development Instructions for Kiro

DM Time

TEAM MANAGEMENT SYSTEM

Complete Design & Development Instructions for Kiro

Frontend-first implementation • HTML / CSS / Vanilla JavaScript Project
root: D:`\DM`{=tex}\_Time Version 1.0 \| 16 December 2026

## 0. คำสั่งหลักสำหรับ Kiro

ให้อ่านเอกสารนี้ทั้งหมดก่อนเริ่มแก้ไขโค้ด และใช้เป็นข้อกำหนดหลักของ DM Time
ห้ามเปลี่ยนชื่อเมนู คำศัพท์ กฎการทำงาน สิทธิ์ หรือรูปแบบ UI ที่ระบุไว้โดยพลการ

-   เป้าหมายรอบนี้คือทำ Frontend ให้ครบทุกหน้าด้วย HTML, CSS และ Vanilla
    JavaScript โดยใช้ Mock Data และ Local Interaction เท่านั้น

-   ยังไม่ต้องเชื่อม Backend, Python/FastAPI, PostgreSQL, n8n, API
    หรือบริการภายนอก การพัฒนา Backend เป็นเฟสถัดไป

-   ห้ามสร้างสูตรคำนวณชั่วโมงขึ้นเอง สูตรการได้รับชั่วโมง การหักชั่วโมงลา การคืนชั่วโมง
    และการปรับยอดต้องเว้นเป็น Calculation Rules Pending

-   ห้ามนำตัวเลข +4, -4, +2 หรือค่าตัวอย่างจากการสนทนาเดิมไปใช้เป็นสูตรจริง
    ตัวเลขเหล่านั้นเป็น Test Data เท่านั้น

-   หากพบข้อกำหนดซ้ำ ให้ยึดข้อกำหนดฉบับนี้และการตัดสินใจล่าสุดของผู้ใช้
    หากมีข้อขัดแย้งที่แก้ไม่ได้ ให้หยุดเฉพาะจุดนั้นและถามผู้ใช้ ห้ามเดา

-   ทำงานแบบเป็นขั้นตอน ตรวจสอบหน้าเดิมและไฟล์เดิมก่อนแก้ไข รักษาโครงสร้างที่มีอยู่
    และอย่าลบฟังก์ชันที่ยังใช้งาน

Definition of Done: ทุกหน้าที่ระบุเปิดใช้งานได้จริงในโหมด Mock, ลิงก์/ปุ่มหลักทำงาน,
responsive, ข้อมูลตัวอย่างสอดคล้องกันทุกหน้า, validation แสดงผล, ไม่มี console
error และ README อธิบายวิธีเปิดใช้งาน

## 1. เป้าหมายและขอบเขตโครงการ

### 1.1 Product

ชื่อผลิตภัณฑ์: DM Time. Branding: DATA MANAGEMENT TEAM. Slogan: Manage Time.
Manage Together. คำอธิบาย: Team Management System.

ระบบจัดการตารางเวร การลา การแลกเวร ชั่วโมงพิเศษ และข้อมูลสมาชิกของทีม Data
Management

### 1.2 Technology scope

| ส่วน \| ข้อกำหนดรอบนี้ \|

| --- \| --- \|

| Frontend \| HTML5, CSS3, Vanilla JavaScript \|

| Data \| Mock data ใน JavaScript; ใช้ local state/localStorage
  ได้เฉพาะเพื่อจำลองการทำงานในเครื่อง \|

| Backend \| ยังไม่ทำในรอบนี้ \|

| Database \| ยังไม่เชื่อม PostgreSQL ในรอบนี้ \|

| Automation \| ยังไม่เชื่อม n8n \|

| External dependencies \| ไม่เพิ่ม framework/library/package
  ภายนอกโดยไม่ได้รับอนุญาต \|

| Responsive \| Desktop, Tablet, Mobile \|

### 1.3 Project structure

Root: D:`\DM`{=tex}\_Time

D:`\DM`{=tex}\_Time\

├── frontend\

│ ├── index.html

│ ├── team-calendar.html

│ ├── css\

│ │ ├── style.css

│ │ └── dashboard.css

│ ├── js\

│ │ ├── app.js

│ │ └── dashboard.js

│ └── assets\

├── backend\

│ └── requirements.txt

├── .venv\

├── .gitignore

└── README.md

คงชื่อ dashboard.css และ dashboard.js ไว้ เพราะปัจจุบันมี shared shell code
และถูกใช้ร่วมกับ team-calendar.html หากต้องเพิ่มไฟล์
ให้จัดโครงสร้างอย่างมีเหตุผลและอัปเดต README โดยไม่เปลี่ยนชื่อไฟล์เดิมโดยไม่จำเป็น

## 2. Global UI, Navigation และ Language

### 2.1 Design system

| Token \| Value / Usage \|

| --- \| --- \|

| Primary Blue \| #5276A7 \|

| Hover Blue \| #45658D \|

| Light Blue \| #EAF0F7 \|

| Navy Text \| #263B55 \|

| Background \| #F5F7FA \|

| Card \| #FFFFFF \|

| Leave Orange \| #D97706 \|

| Holiday Red \| #DC2626 \|

| Holiday Background \| #FDE8E7 \|

| Style \| Clean & Minimal, modern enterprise, whitespace, restrained
  colors \|

### 2.2 Main navigation

เมนูหลักมี 4 รายการและใช้ชื่อภาษาอังกฤษตามนี้เท่านั้น:

1.  Team Calendar

2.  My Schedule

3.  Requests

4.  Management --- แสดงเฉพาะ Assistant Manager

Dashboard ถูกนำออกจากเมนูและไม่ใช่หน้า Landing อีกต่อไป หลัง Login ให้เปิด Team
Calendar เป็นหน้าแรก โดยใช้ team-calendar.html.

My Schedule มีแท็บย่อย My Schedule และ Hours โดย Hours ไม่ใช่เมนูหลัก. Requests
มีแท็บ การลา และ แลกเวร. Management มีแท็บ ตารางเวร, การอนุมัติ, สมาชิก และ
Settings.

### 2.3 Language policy

-   ชื่อเมนูหลักคงเป็นภาษาอังกฤษตามข้อ 2.2

-   ชื่อแท็บ Hours คงเป็นภาษาอังกฤษ

-   หัวข้อย่อย ปุ่ม ป้ายสถานะ คำอธิบาย Dialog และข้อความแจ้งเตือน ใช้ภาษาไทยเมื่อทำได้

-   ใช้คำว่า เวรต่อเนื่อง แทน Continuous ทุกจุด

-   ใช้คำว่า Holiday สำหรับฟีเจอร์วันหยุดบริษัท

-   Roster History: ปุ่ม/เมนูสั้นใช้ ประวัติตารางเวร; หัวข้อเต็มใช้
    ประวัติการเปลี่ยนแปลงตารางเวร

-   ชื่อแท็บ Management: ตารางเวร / การอนุมัติ / สมาชิก / Settings

### 2.4 Shared shell

-   Header แสดงชื่อหน้าปัจจุบัน, กระดิ่ง Notification พร้อม unread count และเมนู
    Avatar

-   Avatar menu: My Profile และ Log Out

-   Sidebar desktop fixed width ประมาณ 240px; tablet ประมาณ 208px;
    mobile drawer กว้างประมาณ 320px

-   Mobile drawer ปิดได้ด้วยปุ่มปิด, คลิกพื้นที่ด้านนอก และ Escape

-   ใช้ shared shell เดียวกันทุกหน้า หลีกเลี่ยงการทำ Header/Sidebar ซ้ำแยกไฟล์

### 2.5 My Profile and Logout

-   สมาชิกแก้ไขได้เฉพาะรูปโปรไฟล์และ Password

-   รูปโปรไฟล์รองรับ Upload, Replace, Remove; หากไม่มีรูปให้แสดง Initials

-   เปลี่ยน Password ต้องมี Current Password, New Password, Confirm Password
    และตรวจสอบความตรงกัน

-   Logout แสดง Confirmation ก่อนออกจากระบบ

-   ไม่แสดงข้อความช่วยเหลือ Login ที่ผู้ใช้เคยสั่งเอาออก

## 3. Roles, Access Control และ Privacy

| Role \| สิทธิ์ \|

| --- \| --- \|

| Member \| ใช้ Team Calendar, My Schedule, Requests; เห็น Hours ของตัวเอง;
  ดูข้อมูลพื้นฐานสมาชิกคนอื่นและตารางเวรทีม; ไม่มี Management \|

| Assistant Manager \| มีสิทธิ์ทั้งหมดของ Member และเข้าถึง Management
  เพื่อจัดการตารางเวร อนุมัติ สมาชิก Settings และดูข้อมูลทีมตามสิทธิ์ \|

-   มีเพียง 2 Roles: Assistant Manager และ Member. สามารถมี Assistant
    Manager หลายคนได้

-   Assistant Manager เปลี่ยน Role ของสมาชิกคนอื่นได้ และสามารถลด Role
    ของตนเองเป็น Member ได้ หากยังเหลือ Active Assistant Manager
    อย่างน้อยหนึ่งคน

-   ระบบต้องป้องกันไม่ให้เหลือ Active Assistant Manager เป็นศูนย์คน

-   Inactive ปิดการเข้าสู่ระบบ แต่เก็บข้อมูล ตารางเวร และประวัติทั้งหมด

-   Delete ลบเฉพาะ Login Account/credentials แต่เก็บ identity references
    และประวัติทั้งหมดที่อ้างถึงสมาชิกนั้น

-   สมาชิกเห็นชื่อและรูปโปรไฟล์ของสมาชิกคนอื่นได้ แต่แก้ไขข้อมูลคนอื่นไม่ได้

-   สมาชิกเห็นชื่อ ประเภทการลา และช่วงเวลาลาของทีมใน Team Calendar Daily
    Details แต่ไม่เห็นเหตุผลหรือรายละเอียดส่วนตัว

-   สมาชิกเห็นประวัติการลาและแลกเวรของตัวเองเท่านั้น; Hours ของตัวเองเท่านั้น

-   Assistant Manager เห็นข้อมูลเต็มของสมาชิกผ่าน Management และ Member
    Details

## 4. Team Calendar

### 4.1 Calendar behavior

-   แสดง Month View เท่านั้น; มี Previous, Next และ Today เมื่อดูเดือนอื่น;
    เปิดมาที่เดือนปัจจุบัน

-   ยังไม่เลือกวันที่ใดเมื่อเข้าหน้าใหม่; คลิกวันที่เพื่อไฮไลต์สีน้ำเงินและแสดง Daily Details
    ใต้ปฏิทิน

-   มือถือให้เลื่อนแนวนอนเฉพาะกรอบปฏิทิน ห้ามเกิด horizontal overflow ทั้งหน้า

### 4.2 Shift types and indicators

| ประเภท \| เวลา \| ไอคอน/สี \| แสดงชื่อในช่องวัน \|

| --- \| --- \| --- \| --- \|

| เวรเช้า \| 09:00--18:00 \| ไม่แสดงสัญลักษณ์ \| ไม่แสดง \|

| เวรบ่าย \| 14:00--22:00 \| Lucide moon สีฟ้า \| แสดงชื่อ \|

| เวรต่อเนื่อง \| 09:00--22:00 \| Lucide moon-star สีฟ้า \| แสดงชื่อ \|

| เวร Holiday \| 09:00--22:00 \| Lucide moon-star สีแดง #DC2626 \| แสดงชื่อ
  \|

-   แสดงชื่อได้สูงสุด 2 คน จากนั้นใช้ +N

-   ไม่แสดงสัญลักษณ์การลาในช่องปฏิทิน Team Calendar

-   Holiday (วันหยุดบริษัท) ใช้ calendar-heart สีแดงและพื้นหลัง #FDE8E7 พร้อมชื่อ
    Holiday

-   ถ้าวัน Holiday มีสมาชิกเข้าเวร ต้องแสดงทั้ง Holiday marker และ shift
    indicator/name

### 4.3 Daily Details

-   แสดงเฉพาะสมาชิกเวรบ่าย เวรต่อเนื่อง และเวร Holiday; ไม่แสดงรายชื่อเวรเช้า

-   ไม่แสดงเวลาเวรใน Team Calendar Daily Details ตามรูปแบบทีมที่ตกลงไว้

-   ข้อมูลลาแสดงชื่อสมาชิกและประเภทลา เช่น "มณีรัตน์ --- ลาป่วย"; ถ้าเป็น
    partial/hourly ให้แสดงเวลา เช่น "มณีรัตน์ --- ลาใช้ชั่วโมงพิเศษ 17.00--18.00
    น."

-   การลาเต็มวันไม่แสดงเวลา; ไม่แสดงเหตุผลการลาให้ Member

-   Holiday section ใช้หัวข้อ Holiday, ไอคอน calendar-heart สีแดง และแสดงชื่อ
    Holiday เท่านั้น

-   ซ่อน Section ที่ไม่มีข้อมูล; หากไม่มีข้อมูลพิเศษ แสดง
    "ไม่มีข้อมูลเพิ่มเติมสำหรับวันที่เลือก"

-   สมาชิกเห็น Holiday และรายชื่อผู้ที่ถูกจัดเวรในวัน Holiday ได้

## 5. My Schedule

-   มี 2 tabs: My Schedule และ Hours

-   ปฏิทินรายเดือนส่วนตัว ใช้ Month View และ interaction แบบเดียวกับ Team
    Calendar

| เหตุการณ์ \| การแสดงผลในช่องวันที่ \|

| --- \| --- \|

| เวรเช้า \| ไม่แสดงสัญลักษณ์ \|

| เวรบ่าย \| moon สีฟ้า \|

| เวรต่อเนื่อง \| moon-star สีฟ้า \|

| เวร Holiday \| moon-star สีแดง \|

| OFF \| ข้อความ OFF และพื้นหลังสีแดงอ่อน \|

| การลา \| calendar-days สีส้ม #D97706 และพื้นหลังเหลืองอ่อน \|

| Holiday \| calendar-heart สีแดงและพื้นหลังแดงอ่อน พร้อมชื่อ \|

| แลกเวรสำเร็จ \| repeat สีฟ้า พร้อมสัญลักษณ์เวรใหม่ \|

-   OFF แสดงทุกวันหยุดที่สมาชิกไม่ได้ถูกจัดเวร รวมถึงเสาร์/อาทิตย์ที่ไม่ได้ทำงาน; ไม่เพิ่ม
    OFF ใน Legend

-   Legend ไม่มีหัวข้อ Legend; แสดงเฉพาะไอคอนและคำอธิบายตามลำดับ: เวรบ่าย,
    เวรต่อเนื่อง, เวร Holiday, การลา, Holiday, แลกเวร

-   Daily Details แสดงเฉพาะเมื่อมีข้อมูลพิเศษ; วันเวรเช้าปกติไม่ต้องมี Panel

-   รายละเอียดเวรบ่าย: เวรบ่าย · 14:00--22:00; เวรต่อเนื่อง: เวรต่อเนื่อง ·
    09:00--22:00; OFF: OFF

-   รายละเอียดการลาไม่มีหัวข้อ Leave แยก; ใช้ไอคอน calendar-days
    สีเหลืองเหมือนกันทุกประเภท; บรรทัดแรกเป็นประเภท/แหล่งชั่วโมง เช่น
    ลาใช้ชั่วโมงพิเศษ; บรรทัดสองเป็นระยะเวลา เช่น ทั้งวัน, ช่วงเช้า · 09:00--12:00,
    ช่วงบ่าย · 14:00--18:00 หรือเวลาที่กำหนด

-   Holiday Daily Details: moon-star สีแดง, ชื่อ เวร Holiday, เวลา
    09:00--22:00; ห้ามแสดงจำนวนชั่วโมงพิเศษที่ได้รับหรือค่าตัวอย่าง

-   Shift Exchange Daily Details: repeat สีฟ้า, หัวข้อ แลกเวร,
    แสดงเวรใหม่และเวลา, ชื่อสมาชิกที่แลกด้วย, เวรใหม่ของอีกฝ่าย และวันที่แลก
    แม้เป็นวันเดียวกัน

-   ตัวอย่าง: แลกเวร / เวรบ่าย · 14:00--22:00 / แลกเวรกับ: สมาชิก A · เวรเช้า
    · 30 ธ.ค. 2026

-   หลายเหตุการณ์ในวันเดียวกันให้แยกเป็นรายการ

## 6. Requests --- การลา

### 6.1 Page structure

-   Requests tabs: การลา และ แลกเวร

-   หน้า การลา มี sections: รออนุมัติ และ ประวัติการลา

-   รออนุมัติแสดงเฉพาะคำขอที่ต้อง Assistant Manager อนุมัติ

-   ประวัติการลาแสดงสถานะ บันทึกแล้ว, อนุมัติแล้ว, ไม่อนุมัติ, ยกเลิกแล้ว; เก็บประวัติถาวร
    เรียงใหม่ไปเก่า

### 6.2 Leave types and order

1.  ลาใช้ชั่วโมงพิเศษ

2.  ลากิจ

3.  ลาป่วย

4.  ลาพักร้อน

5.  อื่น ๆ (ระบุ)

-   เฉพาะลาใช้ชั่วโมงพิเศษเท่านั้นที่หักยอดชั่วโมง; ประเภทอื่นไม่หัก

-   เลือกอื่น ๆ (ระบุ) แล้วแสดงช่องข้อความบรรทัดเดียวที่ต้องกรอก

-   ทุกประเภทลาเลือกได้ทั้งวัน, ช่วงเช้า, ช่วงบ่าย หรือระบุช่วงเวลา

-   คำขอหลายวัน: แต่ละวัน default เป็นทั้งวันและแก้ไขช่วงเวลาแยกวันได้
    ไม่บังคับให้ใช้ช่วงเวลาเดียวกันทุกวัน

-   รองรับช่วงวันที่ต่อเนื่องโดยไม่มีจำนวนวันสูงสุด

-   Reason optional

### 6.3 Date/roster rules

-   ตรวจสอบตารางเวรของสมาชิกแยกทุกวันที่เลือก

-   วันที่มีเวร: นับเป็นวันลา

-   OFF: ข้ามวันนั้น ไม่ถือเป็นวันลาและไม่หักชั่วโมง

-   Holiday ที่มีเวร: นับเป็นวันลาและต้อง Assistant Manager อนุมัติ

-   Holiday ที่ไม่มีเวร: ข้ามวันนั้น ไม่ต้องส่งคำขอลา

-   ก่อน Submit ต้องแสดง Leave Summary ครบทุกวันที่เลือก รวมสถานะเวร,
    ช่วงเวลาที่เลือก, จำนวนวันที่นับเป็นลา และยอดชั่วโมงที่จะใช้เมื่อเป็น leave type
    ที่หักชั่วโมง (ยอดเงินจริงคงรอสูตร)

### 6.4 Approval policy

-   จันทร์--ศุกร์: ผู้ลาซ้อนช่วงเวลาเดียวกัน 2 คนแรกบันทึกได้ทันที; คนที่ 3 เป็นต้นไปต้อง
    Assistant Manager อนุมัติ

-   นับผู้ลาซ้อนตามช่วงเวลาจริง รวมทุกประเภทลาและแหล่งชั่วโมง

-   คำขอ Pending ยังไม่ถือเป็นการลาที่ได้รับการยืนยันและยังไม่หักชั่วโมง

-   เมื่ออนุมัติแล้วจึงแสดงในปฏิทินและหักชั่วโมง หากเป็นลาใช้ชั่วโมงพิเศษ

-   เสาร์--อาทิตย์และ Holiday: หากมีเวร การลาทุกประเภทต้อง Assistant Manager
    อนุมัติ

-   OFF หรือ Holiday ที่ไม่มีเวร ไม่ต้องส่งคำขอ

### 6.5 Edit/cancel

-   Pending: ผู้ใช้แก้ไขทุกฟิลด์ได้ รวมประเภท ช่วงวันที่ เวลารายวัน รายละเอียดอื่น ๆ
    และเหตุผล หรือยกเลิกได้

-   การแก้ไข Pending ต้องรัน validation/overlap check ใหม่

-   Approved: ยกเลิกได้เฉพาะก่อนวันลาแรก/ก่อนเริ่มลา; คืนชั่วโมงถ้ามีการหักตามสูตรจริง

-   Rejected/Cancelled: แก้ไขหรือยกเลิกซ้ำไม่ได้

-   เก็บสถานะและประวัติทั้งหมดถาวร ห้ามลบรายการ

### 6.6 Assistant Manager approval detail

-   แสดงผู้ขอ, ประเภท, ช่วงวันที่, ช่วงเวลารายวัน, จำนวนวันลาโดยไม่นับ OFF และ
    Holiday ที่ไม่มีเวร, เหตุผลถ้ามี, ชั่วโมงที่ใช้เฉพาะกรณีเกี่ยวข้อง
    และจำนวนสมาชิกที่ลาซ้อน

-   ปุ่ม อนุมัติ / ไม่อนุมัติ; เหตุผลไม่อนุมัติ optional และถ้ามีให้แสดงแก่ผู้ขอ

## 7. Requests --- แลกเวร

-   มี sections: คำขอที่ได้รับ, คำขอที่ส่ง, ประวัติการแลกเวร

-   ผู้ส่งเลือกเวรของตัวเอง (วันที่/ประเภท), สมาชิกคู่แลก และเวรของคู่แลก
    (วันที่/ประเภท) ด้วยตนเองทั้งหมด

-   รองรับเวรเช้า, เวรบ่าย, เวรต่อเนื่อง, เวร Holiday และรองรับข้ามวัน

-   Reason optional

-   ตรวจสอบว่าทั้งสองคนมีเวรในวันที่เลือก, วันที่เป็นอนาคต, ไม่มีคำขอ Pending
    ที่ทับช่วงเดียวกัน, ไม่มี approved leave conflict และไม่มี roster conflict

-   ผู้รับเห็นเวรเดิมและเวรที่จะได้รับของทั้งสองคนก่อน Accept/Reject

-   เมื่อผู้รับ Accept ระบบเปลี่ยน roster ของทั้งสองคนทันที ไม่ต้อง Assistant Manager
    approve

-   Reject ไม่เปลี่ยน roster

-   ผู้ส่งแก้ไข Pending request ไม่ได้; ยกเลิกแล้วสร้างใหม่ได้

-   เมื่อสำเร็จแล้วห้ามยกเลิกเอง; หากต้องการย้อนกลับให้สร้าง exchange request ใหม่

| Status \| ความหมาย \|

| --- \| --- \|

| รอการตอบรับ \| รอผู้รับตอบกลับ \|

| แลกเวรสำเร็จ \| ผู้รับยอมรับและเปลี่ยนเวรแล้ว \|

| ปฏิเสธ \| ผู้รับปฏิเสธ \|

| ยกเลิกแล้ว \| ผู้ส่งยกเลิกก่อนตอบรับ \|

-   Calendar แสดงเฉพาะ exchange ที่สำเร็จ: repeat สีฟ้าและเวรใหม่;
    Pending/Rejected ไม่แสดงเป็นการเปลี่ยนเวร

## 8. Management --- ตารางเวรและ Excel

-   Management tabs: ตารางเวร, การอนุมัติ, สมาชิก, Settings

-   Assistant Manager สามารถ upload/replace Excel
    และแก้ไขตารางเวรรายบุคคลได้

-   Excel columns: Username, วันที่, ประเภทเวร

-   Shift options ordered: เวรเช้า, เวรบ่าย, เวรต่อเนื่อง, เวร Holiday

-   Preview ต้องแสดง date range, member count, valid record count และ
    error list ที่มี row number/reason

-   Error ใด ๆ ทำให้ reject ทั้งไฟล์; ห้าม partial import

-   ตรวจสอบ username ไม่ว่าง, username มีอยู่จริงและ Active, date/type ไม่ว่าง,
    date valid และอยู่ใน upload range, shift type ถูกต้อง, ไม่มี duplicate
    member/date

-   เมื่อ Preview ผ่าน แสดงสรุปและปุ่ม ยืนยันอัปโหลด / ยกเลิก

-   ยืนยันแล้ว replace roster เฉพาะช่วงวันที่เลือกเท่านั้น

-   Mon--Fri: baseline ทุกคนเป็นเวรเช้า 09:00--18:00; Assistant Manager
    กรอกเฉพาะ deviations

-   Weekend: ใช้ Excel; ไม่มีชื่อ = OFF; ไม่ใช่ทุกคนทำเวรต่อเนื่อง

-   เวร Holiday เป็น shift type แยกจาก Holiday calendar marker; เวลา
    09:00--22:00

## 9. Management --- การอนุมัติ

-   แสดงเฉพาะรายการที่ต้อง Assistant Manager action ไม่แสดงคำขอที่ระบบบันทึกทันที

-   รายการหลัก: leave approvals และ special-hours self-record approvals

-   ป้องกันการ approve/reject ซ้ำ; เมื่อดำเนินการแล้วให้เปลี่ยนสถานะทันที
    บันทึกผู้ดำเนินการ/เวลา และแจ้งผู้ขอ

## 10. Management --- สมาชิก

-   Members page: search by name; filters All / Active / Inactive; ปุ่ม +
    เพิ่มสมาชิก; click name opens Member Details

-   Create fields: Full name, Nickname, Email/Username, Role, initial
    Password, account status

-   First login บังคับเปลี่ยน initial password ก่อนเข้าใช้งาน

-   Assistant Manager แก้ไข Full name, Nickname, Email/Username, Role,
    Active/Inactive

-   Inactive confirmation; Reactivate confirmation; Delete confirmation

-   Member Details tabs: ข้อมูลสมาชิก, ตารางเวร, การลา, แลกเวร, Hours

-   มี date filters และเรียงข้อมูลใหม่ไปเก่า; ประวัติ retained permanently

-   Assistant Manager ดู full details; Member ไม่สามารถเปิด Member Details
    เชิงจัดการของคนอื่นได้

## 11. Management --- Settings และ Holiday

-   Settings อยู่หน้าเดียวกับ Excel roster upload มี 2 sections:
    อัปโหลดตารางเวร (Excel) และ จัดการวันหยุดบริษัท (Holiday)

-   Holiday fields: name, start date, end date; รองรับหลายวัน

-   ห้ามบันทึกถ้ามีวันใดวันหนึ่งทับซ้อน Holiday ที่มีอยู่; แสดง warning และ block

-   Edit/Delete ต้อง confirmation

-   Holiday list เรียงวันที่ใกล้ถึงก่อน แสดงชื่อและ date range พร้อม edit/delete

-   Delete Holiday ลบเฉพาะ Holiday designation ไม่แก้ไข roster

-   Create/Edit/Delete Holiday แจ้งสมาชิกทุกคนในระบบ

## 12. Hours และ Special Hours

-   My Schedule → Hours summary มีเพียง 2 cards ตามลำดับ: ชั่วโมงคงเหลือ,
    ชั่วโมงที่ใช้ไป

-   Remaining ใช้ soft green background/accent และ dark green text; Used
    ใช้ soft orange background/accent และ dark orange text;
    ขนาด/สไตล์เท่ากัน; mobile stack ได้

-   ปุ่ม + บันทึกชั่วโมงพิเศษ อยู่ใต้ summary cards และก่อน Hours History

-   Member request fields: date, hours amount, reason; ส่งให้ Assistant
    Manager approve; Pending ไม่เพิ่มยอด; Approved เพิ่มยอดตามสูตรจริง;
    Rejected ไม่เพิ่ม; Pending cancel ได้

-   Assistant Manager เพิ่มให้สมาชิกได้ที่ Management → Members → Member
    Details → Hours ด้วยปุ่ม + เพิ่มชั่วโมงพิเศษ; fields: member, date, hours,
    reason; เพิ่มยอดทันทีและแจ้งสมาชิก

-   ประวัติเดียวชื่อ ประวัติชั่วโมง (Hours History); รวม earned, self-request
    approved, direct add, leave deduction, refund, adjustment

-   เรียง newest first, grouped by month, latest month expanded, older
    months collapsed

-   Adjustment entry แสดง label ปรับปรุงรายการชั่วโมง และรายละเอียด reason,
    previous amount, new amount, actor

-   ไม่สร้างหน้า Hour Adjustment History แยก; internal audit log ใช้เพื่อ
    traceability แต่ไม่แสดงเป็นหน้าประวัติแยก

-   Member เห็น Hours ของตัวเอง; Assistant Manager ดู Hours ของทุกคนผ่าน
    Member Details

### 12.1 Calculation rules --- DO NOT IMPLEMENT

สถานะ: PENDING USER FORMULAS. ห้ามกำหนดหรือคาดเดาสูตรใด ๆ ในรอบนี้.

-   รอสูตรชั่วโมงที่ได้รับจากแต่ละประเภทเวร รวมวันหยุด

-   รอสูตรการหักเมื่อใช้ลาเต็มวัน/ช่วงเช้า/ช่วงบ่าย/ระบุเวลา

-   รอสูตรการคืนชั่วโมงเมื่อยกเลิกลา

-   รอสูตรการปรับยอดย้อนหลัง

-   ตัวเลขตัวอย่างทั้งหมดที่เคยคุยกันเป็น Test Data ไม่ใช่ business rule

-   ใน Mock UI ให้ใช้ placeholder หรือ sample values ที่ติดป้ายชัดเจนว่า DEMO
    ONLY และห้ามนำไปใช้เป็นสูตร/กฎจริง;
    ทางเลือกที่ปลอดภัยที่สุดคือไม่คำนวณตัวเลขและแสดง "รอกำหนดสูตร"

-   แยก calculation module/interface ออกจาก UI
    เพื่อเติมสูตรภายหลังได้โดยไม่ต้องแก้หน้าจอทั้งหมด

## 13. Roster History

-   Short label: ประวัติตารางเวร; full page heading:
    ประวัติการเปลี่ยนแปลงตารางเวร

-   Permanent retention

-   Assistant Manager sees all roster history; Member sees own history
    only

-   Fields: edit date/time, editor, affected member, shift date, old
    shift, new shift, method (bulk upload or individual edit)

-   Bulk upload one history summary per upload; click ดูรายละเอียด to see
    all changes grouped by member, collapsed by default; member names
    sorted Thai ก--ฮ

-   Assistant Manager filters: edit date range, member, change type

-   Bulk upload spanning multiple months still creates one history entry

-   เวร Holiday distinct; continuous moon-star blue, Holiday moon-star
    red

## 14. Notifications

-   In-app only via bell and Notification Center

-   Bell shows unread count and latest 5; Notification Center supports
    All/Unread, mark read, newest first

-   Click notification opens exact related destination

| Event \| Recipient / destination \|

| --- \| --- \|

| Bulk roster upload/replace \| All members; Team Calendar \|

| Individual roster edit \| Affected member only; My Schedule \|

| Leave submitted \| Requester; Requests/leave history \|

| Leave requires approval \| Assistant Manager; approval detail \|

| Leave approved/rejected/edited/cancelled \| Requester; relevant leave
  detail \|

| New exchange request \| Recipient; incoming request \|

| Exchange accepted/rejected \| Sender; sent request/history \|

| Exchange cancelled by sender \| Recipient; relevant request \|

| Exchange success \| Both members; updated schedule \|

| Holiday added/edited/deleted \| All members; Team Calendar month \|

| Special-hours request \| Assistant Manager; approval detail \|

| Special-hours request approved/rejected \| Requester; Hours
  history/request detail \|

| AM direct special-hours add \| Affected member; Hours tab \|

Bulk roster notification title: "อัปเดตตารางเวร"; body:
"มีการอัปโหลดตารางเวรใหม่สำหรับวันที่ \[date range\] กรุณาตรวจสอบตารางเวรของคุณ".
Notify all members once per upload, regardless of number of
dates/months.

Individual roster edit title: "มีการแก้ไขตารางเวร"; body:
"ตารางเวรของคุณวันที่ \[date\] มีการเปลี่ยนแปลง กรุณาตรวจสอบตารางเวรของคุณ".
Notify only the affected member.

Holiday notification titles: เพิ่มวันหยุดบริษัท / แก้ไขวันหยุดบริษัท / ลบวันหยุดบริษัท.
Body includes Holiday name and date/range.

## 15. Validation, Data Integrity และ Audit

-   ทุก Form ต้องมี required validation, type/range validation และ clear
    inline error messages

-   ก่อน destructive actions เช่น cancel, delete, deactivate, replace
    roster ต้อง confirmation

-   ป้องกัน duplicate submit และ double approval

-   การแก้ไขข้อมูลที่มีผลกับหลายหน้า ต้อง update mock state กลางให้ทุกหน้าสะท้อนตรงกัน

-   เก็บ created/updated timestamps และ actor ใน mock records เมื่อเหมาะสม
    เพื่อรองรับ audit ในเฟส Backend

-   ห้ามลบ historical records ที่มีความสัมพันธ์กับ roster/leave/exchange/hours

-   ให้มี empty states, loading/success/error feedback และ disabled states
    อย่างสม่ำเสมอ

## 16. Mock Data และ Cross-page Consistency

-   สร้าง shared mock data module หรือแนวทางกลางที่เหมาะกับโครงสร้างปัจจุบัน
    ไม่สร้างข้อมูลซ้ำไม่สัมพันธ์กันในแต่ละหน้า

-   ใช้สมาชิกตัวอย่างชุดเดียวกันใน Team Calendar, My Schedule, Requests,
    Management, Roster History และ Notifications

-   ตัวอย่างข้อมูลต้องครอบคลุม Morning, Afternoon, Continuous, Holiday shift,
    OFF, company Holiday, leave full/partial, pending/accepted/rejected
    exchange, Active/Inactive members

-   ข้อมูลตัวอย่างเกี่ยวกับชั่วโมงต้องไม่แสดงเป็นสูตรจริง; ใช้ placeholder หรือ DEMO
    ONLY

-   หลังทำ action ใน mock UI เช่น approve leave, accept exchange, edit
    roster ให้ state ที่เกี่ยวข้องอัปเดตสอดคล้องกัน

## 17. Acceptance Criteria / Test Checklist

-   [ ] Login success opens Team Calendar; Dashboard is not in
    navigation.

-   [ ] Member cannot see Management; Assistant Manager can.

-   [ ] All navigation tabs and page links work.

-   [ ] Team Calendar shows only afternoon/continuous/Holiday shift
    members and no leave indicators in cells.

-   [ ] Company Holiday and เวร Holiday are visually distinct and can
    appear on the same date.

-   [ ] My Schedule shows OFF, leave, Holiday, and successful exchange
    indicators correctly.

-   [ ] Leave form supports multiple dates with independently
    configurable time per date.

-   [ ] OFF and Holiday-without-shift are skipped from leave day count.

-   [ ] Weekday overlap threshold is applied across all leave types;
    third overlapping member requires approval.

-   [ ] Weekend/Holiday leave with assigned shift requires Assistant
    Manager approval.

-   [ ] Pending leave does not deduct hours; only approved/recorded
    special-hours leave invokes pending formula interface.

-   [ ] Pending leave can be edited/cancelled; approved leave can be
    cancelled only before leave begins.

-   [ ] Shift exchange requires both members' acceptance path; accepted
    exchange updates both schedules immediately.

-   [ ] Pending/rejected exchange does not alter calendar roster.

-   [ ] Excel import preview reports row-level errors and rejects the
    whole file if any error exists.

-   [ ] Excel replacement affects only the selected date range.

-   [ ] Bulk roster upload creates one history entry and notifies all
    members once.

-   [ ] Individual roster edit notifies only affected member.

-   [ ] Holiday overlap is blocked; deleting Holiday does not change
    roster.

-   [ ] Inactive blocks login but preserves all history; Delete removes
    login access only.

-   [ ] At least one Active Assistant Manager is always retained.

-   [ ] Hours page shows only remaining and used cards plus unified
    Hours History.

-   [ ] No unapproved calculation formula or test figure is treated as a
    business rule.

-   [ ] All screens are responsive; mobile drawer and calendar scrolling
    work.

-   [ ] No JavaScript console errors; README contains run instructions.

## 18. Implementation sequence for Kiro

1.  Inspect existing repository, current files, and current UI before
    changing anything. Report current structure and any conflicts with
    this specification.

2.  Stabilize shared design tokens, shared shell, sidebar, header,
    profile menu, notification bell, responsive behavior, and
    navigation.

3.  Implement Team Calendar and My Schedule using one consistent
    shift/holiday/leave display model.

4.  Implement Requests: leave form, summary, validations, statuses,
    edit/cancel, and shift exchange workflow.

5.  Implement Management: roster view/edit, Excel
    preview/validation/replace, approvals, members, Member Details,
    Settings and Holiday.

6.  Implement Hours UI, self-request/direct-add workflows, unified
    history, and calculation placeholders only.

7.  Implement Roster History and Notification Center with consistent
    cross-page updates.

8.  Run the complete acceptance checklist; fix UI, state, validation,
    responsive, and console issues.

9.  Update README with how to run the frontend locally, project
    structure, mock-data limitations, and explicitly pending calculation
    formulas.

## 19. สิ่งที่ Kiro ต้องส่งมอบ

-   Frontend ทุกหน้าตาม specification พร้อมใช้งานใน Mock Mode

-   Shared navigation and responsive shell

-   Shared mock data/state ที่เชื่อมโยงกันระหว่างหน้า

-   Form validation, confirmation dialogs, notifications และ mock
    interactions

-   README อัปเดต

-   สรุปไฟล์ที่สร้าง/แก้ไข และรายการ Acceptance Criteria ที่ผ่าน/ไม่ผ่าน

-   รายการที่ยัง Pending ต้องมีเพียงสูตรคำนวณชั่วโมงจริงตามที่ผู้ใช้จะให้ภายหลัง
    หากพบข้อขัดแย้งใหม่ให้รายงานแยก ไม่เดาเอง

## Appendix A --- ข้อกำหนดที่ต้องจำ

DO NOT INVENT THE HOURS FORMULAS.

ทำ UI, workflow, validation, status, history และ audit
ให้เสร็จได้โดยไม่ต้องรู้สูตรคำนวณชั่วโมงจริง แยกจุดคำนวณเป็น pending module
และรอผู้ใช้กำหนดสูตร

DO NOT REOPEN APPROVED DESIGN DECISIONS.

ให้เดินหน้าตามข้อกำหนดที่ยืนยันแล้ว หากมีคำถามใหม่จริง ๆ ให้ถามเฉพาะประเด็นนั้น
พร้อมอธิบายผลกระทบและเสนอค่าเริ่มต้นที่สอดคล้องกับระบบ
