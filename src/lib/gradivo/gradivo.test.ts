import { describe, expect, it } from "vitest";
import { getLessonById } from "@/lib/courses";
import {
  ALL_GRADIVO_LESSONS,
  GRADES,
  GRADIVO_LESSON_COUNT,
  GRADIVO_UNIT_COUNT,
  gradivoLessonHref,
  getGradeTheme,
  getGradivoLessonContext,
  stripGradivoMarkup,
} from "@/lib/gradivo";

const EXPECTED_LESSONS_PER_GRADE: Record<number, number> = {
  1: 10,
  2: 10,
  3: 11,
  4: 10,
  5: 12,
  6: 11,
  7: 12,
  8: 12,
};

const COVERAGE_KEYWORDS: Record<number, string[]> = {
  1: [
    "ispred",
    "iza",
    "levo",
    "desno",
    "iznad",
    "ispod",
    "skup",
    "pripada",
    "podskup",
    "prava",
    "kriva",
    "izlomljena",
    "otvorena",
    "zatvorena",
    "tačka",
    "duž",
    "krug",
    "trougao",
    "kvadrat",
    "pravougaonik",
    "lopta",
    "valjak",
    "kupa",
    "kocka",
    "kvadar",
    "cifra",
    "brojevna poluprava",
    "redni",
    "nula",
    "zamena mesta",
    "združivanje",
    "desetica",
    "jedinica",
    "prelaz",
    "stotina",
    "metar",
    "decimetar",
    "centimetar",
    "dinar",
    "para",
    "sat",
    "dan",
    "sedmica",
    "mesec",
    "godina",
  ],
  2: [
    "prelaz",
    "zagrad",
    "jednačin",
    "nejednačin",
    "množenje",
    "tablic",
    "deljenje",
    "nulom",
    "redosled",
    "polovin",
    "četvrtin",
    "desetin",
    "poluprava",
    "duž",
    "obim",
    "simetrij",
    "milimetar",
    "kilometar",
    "minut",
    "sekund",
    "kilogram",
    "gram",
    "litar",
  ],
  3: [
    "stotina",
    "mesna vrednost",
    "zaokruživanje",
    "rimski",
    "pismeno",
    "deljenje sa ostatkom",
    "brojilac",
    "imenilac",
    "ugao",
    "oštar",
    "tup",
    "paralelne",
    "normalne",
    "jednakostranični",
    "jednakokraki",
    "raznostrani",
    "kružnica",
    "poluprečnik",
    "prečnik",
    "pretvaranje",
  ],
  4: [
    "N₀",
    "milijard",
    "dekadni",
    "pismeno",
    "dvocifrenim",
    "svojstva",
    "površin",
    "m²",
    "hektar",
    "pravougaonik",
    "kvadrat",
    "kocka",
    "kvadar",
    "temena",
    "ivica",
    "zapremin",
    "m³",
    "tabel",
    "dijagram",
  ],
  5: [
    "Venov",
    "unija",
    "presek",
    "razlika",
    "stepen",
    "deljivost",
    "prost",
    "složen",
    "NZD",
    "NZS",
    "tetiva",
    "luk",
    "isečak",
    "centralni ugao",
    "osna simetrija",
    "minut",
    "sekund",
    "susedni",
    "unakrsni",
    "simetrala",
    "proširivanje",
    "skraćivanje",
    "decimalni",
    "Q",
  ],
  6: [
    "Z = ",
    "suprotni",
    "apsolutna",
    "spoljašnj",
    "podudarnost",
    "SUS",
    "USU",
    "SSS",
    "SSU",
    "težišt",
    "ortocentar",
    "upisanog",
    "opisanog",
    "Q",
    "dvojni",
    "paralelogram",
    "romb",
    "trapez",
    "deltoid",
    "srednja linija",
    "površina",
  ],
  7: [
    "kvadratni koren",
    "iracional",
    "racionalisanje",
    "Pitagorin",
    "dijagonala",
    "polinom",
    "monom",
    "grupisanje",
    "pravilan mnogougao",
    "centralni",
    "obim",
    "isečak",
    "prsten",
    "direktna proporcionalnost",
    "obrnuta proporcionalnost",
    "hiperbola",
    "procent",
    "kamata",
    "aritmetička sredina",
    "medijana",
    "mod",
    "verovatnoća",
  ],
  8: [
    "Tales",
    "sličnost",
    "UU",
    "SUS",
    "SSS",
    "Euklid",
    "paramet",
    "apsolutn",
    "interval",
    "linearna funkcija",
    "domen",
    "kodomen",
    "nula funkcije",
    "sistem",
    "zamene",
    "suprotnih koeficijenata",
    "beskonačno",
    "prizma",
    "piramida",
    "apotema",
    "valjak",
    "kupa",
    "izvodnica",
    "lopta",
    "veliki krug",
  ],
};

const ALL_TEXT_FIELDS = (lesson: (typeof ALL_GRADIVO_LESSONS)[number]["lesson"]): string[] => [
  lesson.summary,
  lesson.plainTalk,
  lesson.why,
  ...lesson.uses,
  ...lesson.notes.flatMap((note) => [note.title, note.text, note.formula ?? ""]),
  ...lesson.examples.flatMap((example) => [
    example.problem,
    example.answer,
    ...example.steps.flatMap((step) => [step.work, step.note ?? ""]),
  ]),
  ...lesson.watchOut,
  ...lesson.keyPoints,
];

describe("Gradivo curriculum (grades 1–8)", () => {
  it("covers eight grades with complete lesson and unit counts", () => {
    expect(GRADES).toHaveLength(8);
    expect(GRADES.map((grade) => grade.grade)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    for (const grade of GRADES) {
      expect(grade.lessons.length, `grade ${grade.grade}`).toBe(
        EXPECTED_LESSONS_PER_GRADE[grade.grade],
      );
      expect(grade.title).toContain(`${grade.grade}. razred`);
      expect(grade.tagline.length).toBeGreaterThan(20);
      expect(grade.intro.length).toBeGreaterThan(80);
      expect(grade.units.length).toBeGreaterThanOrEqual(4);
      expect(new Set(grade.units.map((unit) => unit.id)).size).toBe(grade.units.length);
      expect(getGradeTheme(grade.grade).accent).toMatch(/^#[0-9A-F]{6}$/i);
    }
    expect(GRADIVO_LESSON_COUNT).toBe(88);
    expect(ALL_GRADIVO_LESSONS).toHaveLength(88);
    expect(GRADIVO_UNIT_COUNT).toBeGreaterThanOrEqual(35);
  });

  it("gives every lesson a full, well-formed, detailed structure", () => {
    for (const entry of ALL_GRADIVO_LESSONS) {
      const { lesson, grade, unit } = entry;
      const id = `${grade.grade}/${lesson.slug}`;
      expect(lesson.slug, id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(grade.units.some((item) => item.id === unit.id), id).toBe(true);
      expect(lesson.title.trim().length, id).toBeGreaterThan(3);
      expect(lesson.summary.trim().length, `${id} summary`).toBeGreaterThan(25);
      expect(lesson.plainTalk.trim().length, `${id} plainTalk`).toBeGreaterThan(90);
      expect(lesson.why.trim().length, `${id} why`).toBeGreaterThan(25);
      expect(lesson.uses.length, `${id} uses`).toBeGreaterThanOrEqual(3);
      expect(new Set(lesson.uses).size, `${id} duplicate uses`).toBe(lesson.uses.length);
      for (const use of lesson.uses) expect(use.trim().length, `${id} use`).toBeGreaterThan(8);
      expect(lesson.notes.length, `${id} notes`).toBeGreaterThanOrEqual(3);
      for (const note of lesson.notes) {
        expect(note.title.trim().length, `${id} note title`).toBeGreaterThan(2);
        expect(note.text.trim().length, `${id} note text`).toBeGreaterThan(25);
        if (note.formula !== undefined) {
          expect(note.formula.trim().length, `${id} formula`).toBeGreaterThan(2);
        }
      }
      expect(lesson.examples.length, `${id} examples`).toBeGreaterThanOrEqual(2);
      for (const example of lesson.examples) {
        expect(example.problem.trim().length, `${id} example problem`).toBeGreaterThan(5);
        expect(example.steps.length, `${id} example steps`).toBeGreaterThanOrEqual(2);
        for (const step of example.steps) {
          expect(step.work.trim().length, `${id} step work`).toBeGreaterThan(1);
        }
        expect(example.answer.trim().length, `${id} example answer`).toBeGreaterThan(0);
      }
      expect(lesson.watchOut.length, `${id} watchOut`).toBeGreaterThanOrEqual(2);
      for (const item of lesson.watchOut) expect(item.trim().length, `${id} watchOut`).toBeGreaterThan(15);
      expect(lesson.keyPoints.length, `${id} keyPoints`).toBeGreaterThanOrEqual(3);
      for (const point of lesson.keyPoints) expect(point.trim().length, `${id} keyPoint`).toBeGreaterThan(5);
    }
  });

  it("keeps identifiers unique, links valid, and text free of markup or placeholder bugs", () => {
    const hrefs = new Set<string>();
    for (const entry of ALL_GRADIVO_LESSONS) {
      const { grade, lesson } = entry;
      const id = `${grade.grade}/${lesson.slug}`;
      expect(hrefs.has(entry.href), `duplicate href ${entry.href}`).toBe(false);
      hrefs.add(entry.href);
      expect(entry.href).toBe(gradivoLessonHref(grade.grade, lesson.slug));
      expect(lesson.summary.includes("[["), `${id} summary has markup`).toBe(false);

      for (const link of lesson.practice ?? []) {
        expect(getLessonById(link.lessonId), `${id} practice link ${link.lessonId}`).toBeDefined();
        expect(link.label.trim().length, `${id} practice label`).toBeGreaterThan(2);
      }

      for (const field of ALL_TEXT_FIELDS(lesson)) {
        expect(field, `${id} contains placeholder`).not.toMatch(/TODO|undefined|NaN|\uFFFD/);
        const opens = (field.match(/\[\[/g) ?? []).length;
        const closes = (field.match(/\]\]/g) ?? []).length;
        expect(opens, `${id} unbalanced [[ ]] in: ${field}`).toBe(closes);
        const leftover = field.replace(/\[\[([^\]/]+)\/([^\]]+)\]\]/g, "");
        expect(leftover.includes("[[") || leftover.includes("]]"), `${id} malformed fraction in: ${field}`).toBe(
          false,
        );
      }
      expect(stripGradivoMarkup("[[a/b]] + 1/2")).toBe("a/b + 1/2");
    }
    // Same slug may exist in different grades, but lookup must stay grade-scoped.
    const context = getGradivoLessonContext(8, "kupa");
    expect(context?.lesson.title).toBe("Kupa");
    expect(context?.grade.grade).toBe(8);
    expect(getGradivoLessonContext(1, "kupa")).toBeUndefined();
    expect(getGradivoLessonContext(99, "kupa")).toBeUndefined();
  });

  it("includes the required curriculum topics in every grade", () => {
    for (const grade of GRADES) {
      const haystack = JSON.stringify(grade).toLowerCase();
      for (const keyword of COVERAGE_KEYWORDS[grade.grade]) {
        expect(
          haystack.includes(keyword.toLowerCase()),
          `Grade ${grade.grade} is missing "${keyword}"`,
        ).toBe(true);
      }
    }
  });

  it("links previous and next lessons within a grade", () => {
    const grade8 = ALL_GRADIVO_LESSONS.filter((entry) => entry.grade.grade === 8);
    const first = getGradivoLessonContext(8, grade8[0].lesson.slug);
    expect(first?.previous).toBeNull();
    expect(first?.next?.lesson.slug).toBe(grade8[1].lesson.slug);
    const last = getGradivoLessonContext(8, grade8[grade8.length - 1].lesson.slug);
    expect(last?.next).toBeNull();
    expect(last?.previous?.lesson.slug).toBe(grade8[grade8.length - 2].lesson.slug);
  });
});
