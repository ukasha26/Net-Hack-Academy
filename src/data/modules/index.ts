import { AcademyModule } from '../../types/academy';
import { MODULE_00 } from './module00';
import { MODULE_01 } from './module01';
import { MODULES_02_TO_05 } from './modules02to05';
import { MODULES_06_TO_09 } from './modules06to09';
import { MODULES_10_TO_13 } from './modules10to13';

export const ALL_MODULES: AcademyModule[] = [
  MODULE_00,
  MODULE_01,
  ...MODULES_02_TO_05,
  ...MODULES_06_TO_09,
  ...MODULES_10_TO_13,
];

export function getModuleById(moduleId: string): AcademyModule | undefined {
  return ALL_MODULES.find((m) => m.id === moduleId);
}

export function getAllLessonsFlat() {
  return ALL_MODULES.flatMap((m) =>
    m.lessons.map((l) => ({ module: m, lesson: l }))
  );
}
