/* Arnav's vocabulary notebook, kept by Claude.
   Arnav sends "CDS Vocab: word, word …" (or adds words in the tracker and copies them over).
   Claude adds one entry per word, newest at the end, and draws its picture in vocab/img/<word>.svg.

   Fields:
     w        the word, idiom or phrase              kind     "word" (default) | "idiom" | "phrasal"
     pos      part of speech                         say      pronunciation, plain spelling (uh-BAYT)
     hi       Hindi meaning                          meaning  plain English meaning
     picture  the scene to imagine (matches img)     img      picture path, relative to tracker.html
     mnemonic the memory trick (sound-alike / root)  examples 2–3 sentences, one in an exam or defence context
     syn/ant  synonyms / antonyms                    q        CDS-style check {stem, opts[4], a: index of the right option}
     added    date added                             src      where it came from ("starter", "Arnav", "Diagnostic"…)
   Review boxes, due dates and lapses live in the browser (localStorage cds2027-v2 → vocab) and reach Claude through "CDS Sync". */
window.CDS_VOCAB = {
  updated: "2026-12-05",
  words: [
    {
      w: "Abate", pos: "verb", say: "uh-BAYT", hi: "कम होना, घटना",
      meaning: "To become less strong or less severe; to make something less.",
      picture: "A huge black storm cloud with lightning shrinks, step by step, into a small white cloud next to the sun.",
      img: "vocab/img/abate.svg",
      mnemonic: "A-BAIT: throw a bait (a biscuit) to a barking dog and its anger abates. The storm in the picture abates the same way: big, smaller, gone.",
      examples: ["We waited in the car until the rain abated.", "The government took new steps to abate air pollution in Delhi.", "The firing along the border abated after the flag meeting."],
      syn: ["subside", "diminish", "wane", "ease off"], ant: ["intensify", "escalate", "aggravate"],
      q: { stem: "Choose the word most nearly the SAME in meaning to ABATE.", opts: ["Increase", "Subside", "Abandon", "Accuse"], a: 1 },
      added: "2026-12-05", src: "starter",
    },
    {
      w: "Benevolent", pos: "adjective", say: "buh-NEV-uh-lunt", hi: "परोपकारी, दयालु",
      meaning: "Kind and generous; wanting to do good for other people.",
      picture: "Two open, cupped hands offering a glowing red heart, with small hearts floating away to others.",
      img: "vocab/img/benevolent.svg",
      mnemonic: "BENE = good (as in benefit) + VOL = wish (as in voluntary). A benevolent person wishes good for everyone. Its opposite is MALE-volent: mal = bad.",
      examples: ["A benevolent stranger paid for the old man's medicines.", "The king was remembered as a benevolent ruler who built wells in every village."],
      syn: ["kind", "charitable", "generous", "compassionate"], ant: ["malevolent", "cruel", "selfish"],
      q: { stem: "Choose the word OPPOSITE in meaning to BENEVOLENT.", opts: ["Generous", "Malevolent", "Beneficial", "Humble"], a: 1 },
      added: "2026-12-05", src: "starter",
    },
    {
      w: "Frugal", pos: "adjective", say: "FROO-gul", hi: "मितव्ययी, किफ़ायती",
      meaning: "Careful not to waste money, food or anything else; simple and economical.",
      picture: "A piggy bank swallowing ₹ coins one by one, with a single apple next to it.",
      img: "vocab/img/frugal.svg",
      mnemonic: "FRU-GALLA: a FRUit seller who drops every coin into his GALLA (cash box) and never wastes a paisa.",
      examples: ["Living a frugal life, she saved enough to pay for her sister's college.", "Soldiers on long patrols learn to be frugal with water."],
      syn: ["thrifty", "economical", "sparing", "prudent"], ant: ["extravagant", "lavish", "wasteful"],
      q: { stem: "Choose the word OPPOSITE in meaning to FRUGAL.", opts: ["Thrifty", "Careful", "Extravagant", "Simple"], a: 2 },
      added: "2026-12-05", src: "starter",
    },
    {
      w: "Lethargic", pos: "adjective", say: "luh-THAR-jik", hi: "सुस्त, आलसी",
      meaning: "Sluggish and without energy; not wanting to do anything.",
      picture: "A sloth hanging from a branch, eyes shut, 'Zzz' floating up. It will not move even for food.",
      img: "vocab/img/lethargic.svg",
      mnemonic: "LETHARGIC ≈ 'LET HER JUST LIE': the sloth just lies there all day. (Noun: lethargy.)",
      examples: ["After the heavy lunch, the whole class felt lethargic.", "A lethargic economy grows slowly and creates few jobs."],
      syn: ["sluggish", "listless", "inactive", "languid"], ant: ["energetic", "active", "lively", "vigorous"],
      q: { stem: "Choose the word most nearly the SAME in meaning to LETHARGIC.", opts: ["Sluggish", "Angry", "Lucky", "Logical"], a: 0 },
      added: "2026-12-05", src: "starter",
    },
    {
      w: "Ephemeral", pos: "adjective", say: "ih-FEM-er-ul", hi: "क्षणभंगुर, अल्पकालिक",
      meaning: "Lasting for a very short time.",
      picture: "Soap bubbles floating; one has just popped, and a stopwatch beside them reads 1 second.",
      img: "vocab/img/ephemeral.svg",
      mnemonic: "The mayfly is called Ephemeroptera: it lives for just one day (Greek ephemeros = 'lasting a day'). Ephemeral things are mayflies and soap bubbles.",
      examples: ["Fame on social media is often ephemeral.", "The beauty of the morning dew is ephemeral; it is gone by nine."],
      syn: ["fleeting", "transient", "momentary", "short-lived"], ant: ["permanent", "lasting", "enduring", "eternal"],
      q: { stem: "Choose the word OPPOSITE in meaning to EPHEMERAL.", opts: ["Transient", "Fleeting", "Permanent", "Brief"], a: 2 },
      added: "2026-12-05", src: "starter",
    },
    {
      w: "Obstinate", pos: "adjective", say: "OB-stuh-nut", hi: "ज़िद्दी, हठी",
      meaning: "Refusing to change your opinion or behaviour, even when you should.",
      picture: "A grumpy boulder with folded eyebrows sits in the middle of the road while a small man pushes it, sweating. It does not budge.",
      img: "vocab/img/obstinate.svg",
      mnemonic: "OBSTinate = OBSTacle: a stubborn person stands like a rock in the road and will not move.",
      examples: ["The obstinate child refused to eat anything green.", "Despite the evidence, the witness remained obstinate."],
      syn: ["stubborn", "headstrong", "adamant", "inflexible"], ant: ["flexible", "compliant", "docile", "amenable"],
      q: { stem: "Choose the word most nearly the SAME in meaning to OBSTINATE.", opts: ["Obedient", "Stubborn", "Obvious", "Hesitant"], a: 1 },
      added: "2026-12-05", src: "starter",
    },
    {
      w: "Gregarious", pos: "adjective", say: "grih-GAIR-ee-us", hi: "मिलनसार",
      meaning: "Fond of company; enjoys being with other people. (For animals: living in groups.)",
      picture: "One big smiling face in the middle, friends' faces all around, everyone talking at once.",
      img: "vocab/img/gregarious.svg",
      mnemonic: "GREG-ARIOUS: Greg is always at the centre of the party, chatting with everyone. (Latin grex = flock, as in 'congregation'.)",
      examples: ["Being gregarious, Rohan made friends on the very first day of training.", "Elephants are gregarious animals that live in herds."],
      syn: ["sociable", "outgoing", "friendly", "convivial"], ant: ["introverted", "reserved", "unsociable", "reclusive"],
      q: { stem: "Choose the word OPPOSITE in meaning to GREGARIOUS.", opts: ["Sociable", "Reclusive", "Cheerful", "Talkative"], a: 1 },
      added: "2026-12-05", src: "starter",
    },
    {
      w: "Meticulous", pos: "adjective", say: "muh-TIK-yuh-lus", hi: "अत्यंत सावधान, बारीकी से काम करने वाला",
      meaning: "Giving great attention to every small detail; very careful and precise.",
      picture: "A magnifying glass moving over a page, checking every line; each line gets a small green tick.",
      img: "vocab/img/meticulous.svg",
      mnemonic: "METIC-ulous ≈ METRIC: a meticulous person measures everything down to the last millimetre.",
      examples: ["A meticulous officer checks every document twice before signing it.", "Her notes were so meticulous that the whole class borrowed them."],
      syn: ["careful", "precise", "thorough", "scrupulous"], ant: ["careless", "sloppy", "negligent"],
      q: { stem: "Choose the word most nearly the SAME in meaning to METICULOUS.", opts: ["Careful", "Quick", "Generous", "Nervous"], a: 0 },
      added: "2026-12-05", src: "starter",
    },
    {
      w: "Candid", pos: "adjective", say: "KAN-did", hi: "स्पष्टवादी, खुलकर बोलने वाला",
      meaning: "Honest and direct, even when the truth is uncomfortable.",
      picture: "A camera flashing at someone who isn't posing, with a speech bubble saying 'As it is.'",
      img: "vocab/img/candid.svg",
      mnemonic: "A CANDID photo catches people as they really are, with no posing. A candid person tells you things as they really are.",
      examples: ["My coach gave me a candid opinion of my essay: it was too long.", "In a candid interview, the general admitted the mistakes of the operation."],
      syn: ["frank", "open", "honest", "forthright"], ant: ["evasive", "guarded", "deceitful"],
      q: { stem: "Choose the word OPPOSITE in meaning to CANDID.", opts: ["Frank", "Honest", "Evasive", "Direct"], a: 2 },
      added: "2026-12-05", src: "starter",
    },
    {
      w: "Ostentatious", pos: "adjective", say: "os-ten-TAY-shus", hi: "दिखावटी, आडंबरपूर्ण",
      meaning: "Made to impress people with wealth or importance; showy.",
      picture: "A giant striped wedding tent at night, covered in fairy lights, with a golden crown on top.",
      img: "vocab/img/ostentatious.svg",
      mnemonic: "OSTENT-atious ≈ 'SHOW-TENT': a giant shamiana put up only to show off.",
      examples: ["The ostentatious wedding had three bands and a helicopter.", "He wore an ostentatious gold watch to the interview."],
      syn: ["showy", "flashy", "pretentious", "flamboyant"], ant: ["modest", "simple", "understated", "plain"],
      q: { stem: "Choose the word most nearly the SAME in meaning to OSTENTATIOUS.", opts: ["Showy", "Humble", "Silent", "Ancient"], a: 0 },
      added: "2026-12-05", src: "starter",
    },
  ],
};
