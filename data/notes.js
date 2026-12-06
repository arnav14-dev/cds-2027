/* Arnav's notes shelf, kept by Claude. Each folder is a section in the sidebar under Notes.
   folders[].items[]:
     id     short id used in the link (#notes/<folder>/<id>)
     title  shown in the list and the reader
     desc   one line: what's inside
     html   reading copy, opened inside the tracker (relative to tracker.html)
     pdf    printable copy, opened in a new tab
     week, subj  link the sheet to a plan module ("m" | "g" | "sci" | "e"); the module's Learn panel then shows it
     added  date added
   Claude adds a sheet here whenever it teaches a module or Arnav asks to save something ("CDS Notes: …"). */
window.CDS_NOTES = {
  updated: "2026-12-05",
  folders: [
    {
      id: "maths", name: "Maths",
      desc: "Lesson sheets, formulas and shortcuts for Elementary Maths.",
      items: [
        {
          id: "m0-speed-basics", title: "Module 0 · Speed basics",
          desc: "Squares 1–30, cubes 1–15, the fraction ↔ percent table, table tricks, and a 54-question 10-minute drill with answer key.",
          html: "notes/maths/CDS-Maths-Module-0.html", pdf: "notes/maths/CDS-Maths-Module-0.pdf",
          week: 0, subj: "m", added: "2026-12-05",
        },
      ],
    },
  ],
};
