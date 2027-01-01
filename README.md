# Heron Trail

A practice app for BC Grade 3, with more advanced math and extra English from Hong Kong's primary curriculum.

- **Today:** 12 mixed questions, mostly math and English. Missed questions come back on later days.
- **Learn:** short lessons followed by questions, in math, Hong Kong math (Primary 2 to 4), English, Hong Kong English, science and social studies.
- **Games:** Bubble pop, Array garden, Word pairs, Sentence train, Spell it, Sort it, Fraction pizza, Market day and Treasure map. No timers.
- **My marsh:** animals she has found live here. Stars buy decorations, and she can pick and name a buddy.
- **For grown-ups:** progress by topic, the reading voice and sync (link at the bottom of each page).

## Run it

Double-click `index.html`. There is nothing to install.

To use it on a tablet on the same Wi-Fi, run this here, then open the tablet address it prints:

    python3 serve.py

Progress is saved per browser and per address. To share it between devices, connect a GitHub key on the "For grown-ups" page. It is then also kept in a secret gist in your account. Without that, progress is not sent anywhere. Voices marked "uses the internet" send the words being read to the browser's maker.

## Add questions

Topics are in `js/content-*.js`. Most are lists of rows: question, right answer, wrong answers, explanation. Math topics generate their questions.

After a change, start the server above and open `http://localhost:8000/tests/`. It should say PASS.

## Sources

- BC curriculum, Grade 3: https://curriculum.gov.bc.ca
- Hong Kong Education Bureau, English Language Curriculum Guide (Primary 1–6), 2025, Appendix 4. It lists language items for Primary 1–3 together; the Primary 2-level selection was made for this app.

- Hong Kong Education Bureau, Learning Content of Primary Mathematics, 2017. Each topic in `js/content-hkmath.js` lists its official learning units.

Questions are original and unofficial.
