"""Transforma a foto em uma grade de tinta (content/portrait.json).

Uso:  pip install opencv-python-headless numpy
      python scripts/build-portrait.py "foto.png" [previa.png]

A foto é processada localmente; só a grade gerada vai para o site.
As coordenadas abaixo são da foto em 1659x2212.
"""
import json
import sys

import cv2
import numpy as np

COLS = 124
CROP = (60, 140, 1003, 1215)  # x0, y0, x1, y1; termina logo antes do celular
SIZE = (1659, 2212)
SCALE = 0.6  # o recorte roda em tamanho menor, para ser rápido

# Contorno aproximado do Antonio. O fundo tem flores escuras perto do cabelo.
OUTER = [(410, 480), (425, 330), (470, 235), (550, 170), (680, 160), (800, 170), (885, 232),
         (917, 272), (932, 305), (946, 340), (950, 380), (940, 415), (922, 450), (916, 540), (922, 640), (905, 760), (865, 850),
         (900, 885), (1010, 935), (1010, 1460), (0, 1460), (30, 1250), (60, 1030), (180, 970),
         (380, 890), (490, 820), (520, 765), (525, 660), (480, 640), (440, 590)]
# Áreas que com certeza são pessoa.
SURE = [
    [(450, 460), (465, 330), (520, 245), (600, 200), (780, 200), (880, 250), (910, 285), (925, 315),
     (938, 350), (940, 385), (925, 420), (906, 455), (904, 640), (880, 740), (840, 840), (760, 870), (640, 800), (560, 700),
     (540, 610), (480, 600), (460, 520)],
    [(545, 740), (640, 810), (760, 880), (830, 870), (870, 910), (1003, 960), (1003, 1460),
     (50, 1460), (75, 1250), (100, 1050), (300, 960), (480, 880), (510, 820)],
]


def scaled(poly):
    return np.round(np.array(poly) * SCALE).astype(np.int32)


def main() -> None:
    data = np.fromfile(sys.argv[1], np.uint8)
    img = cv2.resize(cv2.imdecode(data, cv2.IMREAD_COLOR), [round(v * SCALE) for v in SIZE], interpolation=cv2.INTER_AREA)

    mask = np.full(img.shape[:2], cv2.GC_BGD, np.uint8)
    cv2.fillPoly(mask, [scaled(OUTER)], cv2.GC_PR_FGD)
    for poly in SURE:
        cv2.fillPoly(mask, [scaled(poly)], cv2.GC_FGD)
    cv2.grabCut(img, mask, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK)
    person = np.isin(mask, (cv2.GC_FGD, cv2.GC_PR_FGD)).astype(np.uint8)
    n, labels, stats, _ = cv2.connectedComponentsWithStats(person)
    person = (labels == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])).astype(np.float32)

    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)[:, :, 0]
    light = cv2.createCLAHE(1.4, (4, 4)).apply(lab).astype(np.float32)

    x0, y0, x1, y1 = (round(v * SCALE) for v in CROP)
    person, light = person[y0:y1, x0:x1], light[y0:y1, x0:x1]
    inside = light[person > 0]
    lo, hi = np.percentile(inside, (3, 96))
    ink = 1 - np.clip((light - lo) / (hi - lo), 0, 1) ** 0.72

    rows = 2 * round(COLS * (y1 - y0) / (x1 - x0) / 2)  # par: cada caractere ocupa 2 linhas
    size = (COLS, rows)
    cover = cv2.resize(person, size, interpolation=cv2.INTER_AREA)
    ink = cv2.resize(ink * person, size, interpolation=cv2.INTER_AREA) / np.maximum(cover, 0.01)

    # 0 = vazio; 1..35 = dentro da silhueta, do claro ao escuro.
    level = np.where(cover > 0.45, 1 + np.round(ink * 34), 0).astype(int)
    digits = "0123456789abcdefghijklmnopqrstuvwxyz"
    grid = ["".join(digits[v] for v in row) for row in level]
    with open("content/portrait.json", "w", encoding="utf8") as f:
        json.dump({"cols": COLS, "rows": rows, "grid": grid}, f, indent=0)

    if len(sys.argv) > 2:
        s = 8
        out = np.full((rows * s, COLS * s), 225, np.uint8)
        for y, x in zip(*np.nonzero(level)):
            r = max(1, round(np.sqrt(level[y, x] / 35) * s * 0.95))
            o = (s - r) // 2
            out[y * s + o:y * s + o + r, x * s + o:x * s + o + r] = 15
        cv2.imwrite(sys.argv[2], out)


main()
