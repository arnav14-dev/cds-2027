/* Arnav's CDS progress, kept by Claude. Claude updates this after every evaluated test, every "CDS Sync" and every plan change.
   tests[].papers.<subject> = { c: correct, w: wrong, s: skipped, n: questions }
   Net marks follow UPSC: a wrong answer costs 1/3 of a question's marks.
   ready[testId] = path of the question-paper PDF Claude made (relative to tracker.html).
   modules["<week>.<m|g|sci|e>"] = "learning" | "done" | "weak"  (Claude's view; the tracker also keeps your own ticks).
   weak = topics to revisit, newest first. */
window.CDS_PROGRESS = {
  updated: "2026-12-07",
  applied: false,
  tests: [],
  ready: { diag: "tests/diag/CDS-Diagnostic.pdf" },
  modules: { "0.m": "learning" },
  weak: [],
  notes: [
    { date: "2026-12-07", text: "Sync of 6 Dec: Week 0 1/11 done, not applied yet, vocab reviews not started. The Diagnostic paper is ready (Tests → Diagnostic → Get test): take it today, Mon 7 Dec. Week 0's open jobs moved into Week 1: the application on Tue 8 Dec (closes Tue 22 Dec), 10-minute speed warm-ups Tue–Fri, and books + a news source + the drill retake on Sat 12 Dec. Daily vocab now points at the Vocabulary page." },
    { date: "2026-12-05", text: "Maths Module 0 sent: Notes → Maths → “Module 0 · Speed basics” (squares, cubes, fraction ↔ percent, plus a 54-question 10-minute drill with key). Do the drill and send “CDS Practice Week 0 Maths: score, time, missed numbers”. Target 48+/54 in under 10 min by the end of week 1." },
    { date: "2026-12-05", text: "Vocabulary is live: 10 starter words with pictures. Review the due cards daily, and send new words as “CDS Vocab: word, word”." },
    { date: "2026-12-05", text: "Tracker v2 is live. Today (Sat 5 Dec) is the Diagnostic. Open Tests → Diagnostic → “Get test”, send me “CDS Diagnostic”, and I will make the question-paper PDF." },
  ],
  planChanges: [
    { date: "2026-12-02", text: "Plan v1: 18 weeks in five phases, 22 h a week in build weeks." },
    { date: "2026-12-07", text: "v1.1: Diagnostic moved to Mon 7 Dec. Unfinished Week 0 work carried into Week 1 (apply Tue 8 Dec; speed warm-ups; books and news source Sat 12 Dec). Carried tasks tick themselves if the Week 0 item is already done." },
    { date: "2026-12-05", text: "Tracker v2: documentation-style layout; Learn / Practice / Test actions on every module; PDF test loop; progress and projection view." },
  ],
};
