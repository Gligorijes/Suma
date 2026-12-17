import type { GradivoQuizTemplate } from "../types";
import { grade1Templates } from "./grade1";
import { grade2Templates } from "./grade2";
import { grade3Templates } from "./grade3";
import { grade4Templates } from "./grade4";
import { grade5Templates } from "./grade5";
import { grade6Templates } from "./grade6";
import { grade7Templates } from "./grade7";
import { grade8Templates } from "./grade8";

export const ALL_GRADIVO_QUIZ_TEMPLATES: GradivoQuizTemplate[] = [
  ...grade1Templates,
  ...grade2Templates,
  ...grade3Templates,
  ...grade4Templates,
  ...grade5Templates,
  ...grade6Templates,
  ...grade7Templates,
  ...grade8Templates,
];

export const gradivoQuizTemplates: Record<string, GradivoQuizTemplate> = {};

for (const template of ALL_GRADIVO_QUIZ_TEMPLATES) {
  if (gradivoQuizTemplates[template.id]) {
    throw new Error(`Duplicate Gradivo quiz template id: ${template.id}`);
  }
  gradivoQuizTemplates[template.id] = template;
}

export const GRADIVO_QUIZ_TEMPLATE_COUNT = ALL_GRADIVO_QUIZ_TEMPLATES.length;
