#!/usr/bin/env python3
"""Icone di Artigianato Digitale · PNG senza dipendenze esterne.

Disegna il marchio del programma (arco di bottega, punzone e punto) su una
mattonella verde arrotondata, nelle misure 192 e 512 del manifest.
Licenza del codice: MIT · Danilo D'Auria
"""

import struct
import zlib
from pathlib import Path

VERDE = (31, 77, 58)
CREMA = (238, 245, 232)
OCRA = (217, 160, 91)
RAGGIO = 0.235


def in_arrotondata(x, y, lato, raggio):
    r = raggio * lato
    if r <= x <= lato - r or r <= y <= lato - r:
        return True
    cx = r if x < r else lato - r
    cy = r if y < r else lato - r
    return (x - cx) ** 2 + (y - cy) ** 2 <= r * r


def dist_segmento(px, py, ax, ay, bx, by):
    vx, vy = bx - ax, by - ay
    wx, wy = px - ax, py - ay
    lung = vx * vx + vy * vy
    t = 0.0 if lung == 0 else max(0.0, min(1.0, (wx * vx + wy * vy) / lung))
    dx, dy = px - (ax + t * vx), py - (ay + t * vy)
    return (dx * dx + dy * dy) ** 0.5


def disegna(lato):
    su = lato / 64.0
    pixel = bytearray()
    for y in range(lato):
        pixel.append(0)
        for x in range(lato):
            colore = VERDE
            if not in_arrotondata(x + 0.5, y + 0.5, lato, RAGGIO):
                colore = (10, 20, 15)
            else:
                px, py = (x + 0.5) / su, (y + 0.5) / su
                # arco della bottega: due montanti e l'arco
                spesso = 1.7
                if dist_segmento(px, py, 17, 48, 47, 48) < spesso:
                    colore = CREMA
                if 21 <= py <= 48 and abs((px - 21) - 0) < spesso and py > 30:
                    colore = CREMA
                if 43 <= py <= 48 and abs((px - 43) - 0) < spesso and py > 30:
                    colore = CREMA
                # arco superiore: semicerchio fra i due montanti, centro (32, 34)
                if py <= 34 and 25 <= px <= 40:
                    d = ((px - 32) ** 2 + (py - 34) ** 2) ** 0.5
                    if abs(d - 11) < spesso:
                        colore = CREMA
                # pilastrino e punzone
                if dist_segmento(px, py, 32, 21, 32, 13) < spesso:
                    colore = CREMA
                if 12 <= py <= 20 and 32 <= px <= 40:
                    if (py - 12) >= (px - 32) and (40 - px) >= (py - 12) * 0:
                        if abs((py - 12) - (40 - px) * 0.9) < 1.4 and px >= 32:
                            colore = OCRA
                if 9.5 <= py <= 16 and 32 <= px <= 40:
                    if (py - 13) >= 0 and (px - 32) <= (py - 13) * 1.1:
                        colore = OCRA
                # punto centrale
                d2 = (px - 32) ** 2 + (py - 40) ** 2
                if d2 <= 3.2 ** 2:
                    colore = OCRA
            pixel.extend((colore[0], colore[1], colore[2], 255))
    return pixel


def scrivi_png(percorso, lato):
    dati = disegna(lato)
    righe = b"".join(b"\x00" + dati[y * lato * 4:(y + 1) * lato * 4] for y in range(lato))

    def blocco(tipo, corpo):
        return struct.pack(">I", len(corpo)) + tipo + corpo + struct.pack(">I", zlib.crc32(tipo + corpo) & 0xFFFFFFFF)

    intestazione = struct.pack(">IIBBBBB", lato, lato, 8, 6, 0, 0, 0)
    with open(percorso, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n")
        f.write(blocco(b"IHDR", intestazione))
        f.write(blocco(b"IDAT", zlib.compress(righe, 9)))
        f.write(blocco(b"IEND", b""))


def main():
    uscita = Path(__file__).resolve().parent.parent / "assets" / "img"
    uscita.mkdir(parents=True, exist_ok=True)
    for lato in (192, 512):
        percorso = uscita / ("icon-%d.png" % lato)
        scrivi_png(percorso, lato)
        print("Scritta", percorso.relative_to(uscita.parent.parent))


if __name__ == "__main__":
    main()
