# ฉลากยาล้อฉุกเฉิน ER (ER Emergency-Cart Label Printer)

**เปิดโปรแกรม: <https://tamonwan-chan.github.io/er-cart-label/>**

พิมพ์ฉลากยาสำหรับยาที่แบ่งบรรจุไว้ในล้อยาฉุกเฉิน ER (ใช้หลังห้องยาปิดเวลา 00:00 น.)
ฉลากไม่มี HN มีช่องว่างให้พยาบาลเขียนชื่อผู้ป่วย และเว้นวิธีใช้ (ครั้งละ / วันละ) ให้เขียนเอง
ไม่ต้องเปิด visit ใน HOSxP

## ไฟล์

| ไฟล์ | หน้าที่ |
| --- | --- |
| `index.html` | โปรแกรมพิมพ์ฉลาก |
| `cart-list.js` | รายการยาในล้อ (สำรองข้อมูล) — 34 รายการ |

## วิธีใช้

1. เปิดหน้าเว็บ <https://tamonwan-chan.github.io/er-cart-label/> หรือดับเบิลคลิก `index.html`
2. กด **+** ในช่อง "พิมพ์" ของแต่ละยา ทีละ 1 ใบต่อผู้ป่วย 1 ราย
3. ยาเม็ด/แคปซูล: ติ๊กช่อง **Exp** ถ้าต้องการพิมพ์วันหมดอายุ (ตั้งให้ 1 ปีจากวันนี้ เปลี่ยนวันที่ได้)
4. กด **พิมพ์ฉลาก** หรือ `Ctrl+Enter` — พิมพ์แล้วโปรแกรมล้างรายการให้เอง ถ้าฉลากไม่ออก กด **พิมพ์ซ้ำ** หรือ **เรียกรายการกลับมาแก้ไข** ในกล่องสีเขียว

ยาที่ให้ติ๊ก Exp ไว้ก่อน ตั้งได้ในหน้า **ผู้ดูแล** → คอลัมน์ "ติ๊ก Exp ไว้ก่อน"

ตั้งค่าเครื่องพิมพ์ (ครั้งแรก): Xprinter XP-DT427B, กระดาษ 90 × 60 มม., ขอบกระดาษ (Margins) = None, Scale 100%

## แก้ไขรายการยาและสำรองข้อมูล

1. กด **ผู้ดูแล** → ใส่ PIN → แท็บ "รายการยา" → แก้ไข → **บันทึกรายการยา**
2. แท็บ "สำรองข้อมูล" → **ดาวน์โหลด cart-list.js**
3. ใน GitHub repo นี้: **Add file → Upload files** → ลากไฟล์ `cart-list.js` ที่ดาวน์โหลดมา → **Commit changes**

ทุกเครื่องที่เปิดหน้าเว็บจะได้รายการยาใหม่อัตโนมัติ และ GitHub เก็บประวัติทุกครั้งที่แก้

## ความเป็นส่วนตัว

โปรแกรมไม่มีช่องกรอกชื่อผู้ป่วยหรือ HN และไม่เก็บข้อมูลผู้ป่วยใดๆ
บันทึกการพิมพ์เก็บเฉพาะวันเวลา ชื่อยา และจำนวนฉลาก ไว้ในเบราว์เซอร์ของแต่ละเครื่อง

## ลิขสิทธิ์และการอนุญาต (License)

© 2569 (2026) ภญ.ธมลวรรณ จันทร์แก้ว สงวนลิขสิทธิ์
พัฒนาโดย ภญ.ธมลวรรณ จันทร์แก้ว
ติดต่อ: tamonwanchankaew@gmail.com
กลุ่มงานเภสัชกรรม โรงพยาบาลสันกำแพง จังหวัดเชียงใหม่

โปรแกรมนี้ไม่ใช่โอเพนซอร์ส การเห็นซอร์สโค้ดบน GitHub ไม่ถือเป็นการอนุญาตให้นำไปใช้
หากต้องการใช้หรือดัดแปลง กรุณาขออนุญาตทางอีเมล tamonwanchankaew@gmail.com
เงื่อนไขทั้งหมดอยู่ในไฟล์ [LICENSE](LICENSE)

ผู้ที่ได้รับอนุญาตและนำไปใช้ นำเสนอ หรือพัฒนาต่อ ต้องระบุเครดิตว่า

> พัฒนาต้นแบบโดย ภญ.ธมลวรรณ จันทร์แก้ว (Original prototype by Tamonwan Chankaew)

ผลลัพธ์จากโปรแกรมต้องได้รับการตรวจสอบโดยผู้ประกอบวิชาชีพก่อนนำไปใช้กับผู้ป่วยทุกครั้ง

---

© 2026 Tamonwan Chankaew (ภญ.ธมลวรรณ จันทร์แก้ว). All rights reserved.
Contact: tamonwanchankaew@gmail.com
Pharmacy Department, Sankamphaeng Hospital, Chiang Mai, Thailand

This is not open-source software. Being able to see the code on GitHub does not give
permission to use it. To use or modify it, ask by email at tamonwanchankaew@gmail.com.
Full terms are in [LICENSE](LICENSE). Anyone given permission must credit:
"Original prototype by Tamonwan Chankaew (ภญ.ธมลวรรณ จันทร์แก้ว)".
Results must be checked by a qualified professional before they are used for any patient.
