/* รายการยาล้อฉุกเฉิน ER — ไฟล์นี้คือข้อมูลสำรอง (backup) ของรายการยา
   แก้ไขผ่านหน้า "ผู้ดูแล" ในโปรแกรม แล้วกด "ดาวน์โหลด cart-list.js" เพื่ออัปโหลดแทนไฟล์นี้บน GitHub
   ฉลากยาล้อฉุกเฉิน ER · Designed & Developed by ภญ.ธมลวรรณ จันทร์แก้ว · © 2569 (2026) สงวนลิขสิทธิ์
   Copyright © 2026 Tamonwan Chankaew. All rights reserved. See LICENSE. */
window.CART_LIST_FILE = {
  "updated": "2026-11-15T09:40:00+07:00",
  "drugs": [
    { "id": "amox250", "name": "Amoxicillin 250 mg", "unit": "แคปซูล", "pack": 20, "max": 5, "group": "capsule", "warn1": "รับประทานยาติดต่อกันทุกวันจนยาหมด", "warn2": "", "indication": "ยาปฏิชีวนะ ยาฆ่าเชื้อ", "exp": false, "active": true },
    { "id": "amox500", "name": "Amoxicillin 500 mg", "unit": "แคปซูล", "pack": 20, "max": 5, "group": "capsule", "warn1": "รับประทานยาติดต่อกันทุกวันจนยาหมด", "warn2": "", "indication": "ยาปฏิชีวนะ ยาฆ่าเชื้อ", "exp": false, "active": true },
    { "id": "cpm4", "name": "CPM 4 mg", "unit": "เม็ด", "pack": 10, "max": 5, "group": "tablet", "warn1": "กินยาแล้วอาจง่วงนอน", "warn2": "", "indication": "ยาแก้แพ้ ลดน้ำมูก แก้คัน", "exp": false, "active": true },
    { "id": "diclox250", "name": "Dicloxacillin 250 mg", "unit": "แคปซูล", "pack": 20, "max": 10, "group": "capsule_ac", "warn1": "รับประทานยาติดต่อกันทุกวันจนยาหมด", "warn2": "", "indication": "ยาปฏิชีวนะ ยาฆ่าเชื้อ", "exp": false, "active": true },
    { "id": "diclofenac25", "name": "Diclofenac 25 mg", "unit": "เม็ด", "pack": 10, "max": 5, "group": "tablet", "warn1": "รับประทานหลังอาหารทันที", "warn2": "", "indication": "ยาแก้ปวด ลดอักเสบ", "exp": false, "active": true },
    { "id": "diazepam5", "name": "Diazepam 5 mg", "unit": "เม็ด", "pack": 10, "max": 5, "group": "tablet", "warn1": "กินยาแล้วอาจง่วงนอน", "warn2": "", "indication": "", "exp": true, "active": true },
    { "id": "dimen50", "name": "Dimenhydrinate 50 mg", "unit": "เม็ด", "pack": 10, "max": 5, "group": "tablet", "warn1": "กินยาแล้วอาจง่วงนอน", "warn2": "", "indication": "ยาแก้คลื่นไส้ อาเจียน เวียนศีรษะ", "exp": false, "active": true },
    { "id": "dom10", "name": "Domperidone 10 mg", "unit": "เม็ด", "pack": 10, "max": 5, "group": "tablet_ac", "warn1": "", "warn2": "", "indication": "ยาแก้คลื่นไส้ อาเจียน", "exp": false, "active": true },
    { "id": "guai100", "name": "Guaifenesin 100 mg", "unit": "เม็ด", "pack": 10, "max": 5, "group": "tablet", "warn1": "", "warn2": "", "indication": "ยาละลายเสมหะ", "exp": false, "active": true },
    { "id": "hyo10", "name": "Hyoscine 10 mg", "unit": "เม็ด", "pack": 10, "max": 5, "group": "tablet", "warn1": "", "warn2": "", "indication": "ยาแก้ปวดท้อง ปวดเกร็ง", "exp": false, "active": true },
    { "id": "para500", "name": "Paracetamol 500 mg", "unit": "เม็ด", "pack": 10, "max": 10, "group": "tablet_prn", "warn1": "ห้ามใช้เกิน 8 เม็ดต่อวัน เพราะอาจเป็นพิษต่อตับ", "warn2": "", "indication": "", "exp": false, "active": true },
    { "id": "omep20", "name": "Omeprazole 20 mg", "unit": "แคปซูล", "pack": 10, "max": 5, "group": "capsule_ac", "warn1": "", "warn2": "", "indication": "ยาลดกรด รักษาแผลในกระเพาะอาหาร", "exp": false, "active": true },
    { "id": "roxi150", "name": "Roxithromycin 150 mg", "unit": "เม็ด", "pack": 10, "max": 5, "group": "tablet", "warn1": "รับประทานยาติดต่อกันทุกวันจนยาหมด", "warn2": "", "indication": "ยาปฏิชีวนะ ยาฆ่าเชื้อ", "exp": false, "active": true },
    { "id": "simet80", "name": "Simethicone 80 mg", "unit": "เม็ด", "pack": 10, "max": 5, "group": "tablet", "warn1": "", "warn2": "", "indication": "ยาขับลม แก้ท้องอืด เคี้ยวให้ละเอียดก่อนกลืน", "exp": false, "active": true },
    { "id": "norgesic", "name": "Norgesic (450/35)", "unit": "เม็ด", "pack": 10, "max": 5, "group": "tablet", "warn1": "กินยาแล้วอาจง่วงนอน", "warn2": "", "indication": "ยาคลายกล้ามเนื้อ แก้ปวด", "exp": false, "active": true },
    { "id": "ammoncarb", "name": "Ammonium carbonate mixture (เด็ก) 60 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup", "warn1": "", "warn2": "", "indication": "ยาแก้ไอ ขับเสมหะ", "exp": false, "active": true },
    { "id": "amoxsyr", "name": "Amoxicillin 125 mg/5 ml 60 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup", "warn1": "รับประทานยาติดต่อกันทุกวันจนยาหมด", "warn2": "", "indication": "ยาปฏิชีวนะ ยาฆ่าเชื้อ", "exp": false, "active": true },
    { "id": "antacil", "name": "Antacil gel 240 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "antacid", "warn1": "", "warn2": "", "indication": "ยาลดกรด แก้ท้องอืด", "exp": false, "active": true },
    { "id": "cpmsyr", "name": "CPM syrup 60 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup", "warn1": "กินยาแล้วอาจง่วงนอน", "warn2": "", "indication": "ยาแก้แพ้ ลดน้ำมูก แก้คัน", "exp": false, "active": true },
    { "id": "cotrim", "name": "Cotrimoxazole susp 60 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup", "warn1": "รับประทานยาติดต่อกันทุกวันจนยาหมด", "warn2": "", "indication": "ยาปฏิชีวนะ ยาฆ่าเชื้อ", "exp": false, "active": true },
    { "id": "dicloxsyr", "name": "Dicloxacillin dry syrup 60 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup_ac", "warn1": "รับประทานยาติดต่อกันทุกวันจนยาหมด", "warn2": "", "indication": "ยาปฏิชีวนะ ยาฆ่าเชื้อ", "exp": false, "active": true },
    { "id": "domsusp", "name": "Domperidone susp 30 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup_ac", "warn1": "", "warn2": "", "indication": "ยาแก้คลื่นไส้ อาเจียน", "exp": false, "active": true },
    { "id": "erysyr", "name": "Erythromycin dry syr (D) 125 mg/5 ml 60 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup", "warn1": "รับประทานยาติดต่อกันทุกวันจนยาหมด", "warn2": "", "indication": "ยาปฏิชีวนะ ยาฆ่าเชื้อ", "exp": false, "active": true },
    { "id": "guaisyr", "name": "Guaifenesin syr 60 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup", "warn1": "", "warn2": "", "indication": "ยาละลายเสมหะ", "exp": false, "active": true },
    { "id": "hyosyr", "name": "Hyoscine syr 30 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup", "warn1": "", "warn2": "", "indication": "ยาแก้ปวดท้อง ปวดเกร็ง", "exp": false, "active": true },
    { "id": "ibususp", "name": "Ibuprofen susp 60 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup", "warn1": "รับประทานหลังอาหารทันที", "warn2": "", "indication": "ยาแก้ปวด ลดไข้", "exp": false, "active": true },
    { "id": "parasusp", "name": "Paracetamol susp 120 mg/5 ml 60 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "syrup_prn", "warn1": "", "warn2": "", "indication": "ยาแก้ปวด ลดไข้", "exp": false, "active": true },
    { "id": "simetdrop", "name": "Simethicone drop 40 mg/0.6 ml", "unit": "ขวด", "pack": 1, "max": 3, "group": "syrup", "warn1": "", "warn2": "", "indication": "ยาขับลม แก้ท้องอืด", "exp": false, "active": true },
    { "id": "orskid", "name": "ORS (เด็ก)", "unit": "ซอง", "pack": 1, "max": 10, "group": "ors", "warn1": "", "warn2": "", "indication": "ทดแทนน้ำและเกลือแร่ เมื่อท้องเสีย", "exp": false, "active": true },
    { "id": "orsadult", "name": "ORS (ผู้ใหญ่)", "unit": "ซอง", "pack": 1, "max": 10, "group": "ors", "warn1": "", "warn2": "", "indication": "ทดแทนน้ำและเกลือแร่ เมื่อท้องเสีย", "exp": false, "active": true },
    { "id": "nac200", "name": "Acetylcysteine 200 mg (3 g)", "unit": "ซอง", "pack": 1, "max": 10, "group": "nac", "warn1": "", "warn2": "", "indication": "ยาละลายเสมหะ", "exp": false, "active": true },
    { "id": "calamine", "name": "Calamine lotion 60 ml", "unit": "ขวด", "pack": 1, "max": 5, "group": "calamine", "warn1": "", "warn2": "", "indication": "บรรเทาอาการคัน เขย่าขวดก่อนใช้ยา", "exp": false, "active": true },
    { "id": "unisonkid", "name": "Unison enema (เด็ก) 10 ml", "unit": "ขวด", "pack": 1, "max": 2, "group": "enema", "warn1": "", "warn2": "", "indication": "ยาสวนถ่าย แก้ท้องผูก", "exp": false, "active": true },
    { "id": "unisonadult", "name": "Unison enema (ผู้ใหญ่) 100 ml", "unit": "ขวด", "pack": 1, "max": 2, "group": "enema", "warn1": "", "warn2": "", "indication": "ยาสวนถ่าย แก้ท้องผูก", "exp": false, "active": true }
  ]
};
