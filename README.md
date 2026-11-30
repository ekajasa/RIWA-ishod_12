# RIWA-ishod_12
RIWA ishod_12

#Emily Kajasa
#30.11.2026

http://localhost:9000/#/unos 

npm install express cors body-parser
node index2.js


## index2.js
Pokrenut je backend naredbom node index2.js.
Zahtjev je poslan preko RESTED plugina na http://localhost:3000/api/unos.

**Metoda:** POST
**Header:** Content-Type: application/json

**Poslani podaci:**
{"ime": "emily", "prezime": "kajasa", "godina": "2006"}

**Poruke nakon slanja:**
- Odgovor u RESTED-u (200 OK): emily kajasa 2006
- Ispis u terminalu: Konzola; emily kajasa 2006
