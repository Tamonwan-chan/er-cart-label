"""Build formulary.js (name suggestions in the admin drug table) from the hospital formulary xlsx.

Usage:  python tools/formulary-from-xlsx.py "path/to/บัญชียาโรงพยาบาลสันกำแพงปี2570.xlsx"
Reads every sheet; a drug row has a number in column A, name in B, form in C, strength in D.
"""
import json
import re
import sys
from pathlib import Path

import openpyxl

src = Path(sys.argv[1])
out = Path(__file__).resolve().parent.parent / 'formulary.js'


def clean(s):
    s = re.sub(r'\s+', ' ', str(s or '')).strip()
    return re.sub(r'\b(mg|gm|g|ml|mcg)\.', r'\1', s, flags=re.I)   # '5 mg.' -> '5 mg'


wb = openpyxl.load_workbook(src, read_only=True, data_only=True)
seen, drugs = set(), []
for ws in wb.worksheets:
    for row in ws.iter_rows(values_only=True):
        if len(row) < 4 or not isinstance(row[0], (int, float)) or not row[1]:
            continue
        name = ' '.join(filter(None, [clean(row[1]), clean(row[3])]))
        if name.lower() in seen:
            continue
        seen.add(name.lower())
        drugs.append({'name': name, 'form': clean(row[2]).lower()})

drugs.sort(key=lambda d: d['name'].lower())
header = (f'/* บัญชียาโรงพยาบาลสันกำแพง ({src.stem}) — ใช้เป็นรายชื่อแนะนำตอนพิมพ์ชื่อยาในหน้าผู้ดูแล\n'
          '   สร้างจากไฟล์ xlsx ด้วย tools/formulary-from-xlsx.py — อย่าแก้ไฟล์นี้ด้วยมือ */\n')
body = ',\n'.join('    ' + json.dumps(d, ensure_ascii=False) for d in drugs)
out.write_text(header + 'window.FORMULARY = [\n' + body + '\n];\n', encoding='utf-8')
print(f'{len(drugs)} drugs -> {out}')
