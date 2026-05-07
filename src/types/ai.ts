/**
 * Contratos de las 10 funciones de negocio de IA
 * ===============================================
 * Estos tipos definen Params y Result de cada función expuesta por
 * `learning-ia-api/src/lib/ai/index.ts`. El frontend los usa para tipar
 * las respuestas del API REST.
 *
 * Documento Maestro v6.0, sección 4.3 y 4.4.
 */

import type { LearningProfile, UserProfile } from "./user";
import type { LearningNode, MasterGraph, UserGraph } from "./graph";

// ---------- 1. generateMasterGraph ----------

export interface GenerateMasterGraphParams {
  url?: string;
  textoManual?: string;
  tecnologia: string;
  version: string;
}

export interface GenerateMasterGraphResult {
  masterGraph: MasterGraph;
  warnings: string[];
}

// ---------- 2. generateUserGraph ----------

export interface GenerateUserGraphParams {
  userProfile: UserProfile;
  masterGraph: MasterGraph;
  nodosValidados: string[];
}

export interface GenerateUserGraphResult {
  userGraph: UserGraph;
}

// ---------- 3. runValidationChallenge ----------

export interface ValidationChallenge {
  ejercicioId: string;
  enunciado: string;
  contextoProfesional: string;
  nodoCubierto: string;
}

export interface RunValidationChallengeParams {
  userId: string;
  tecnologia: string;
  cantidadEjercicios?: number; // 3-5 por defecto
}

export interface RunValidationChallengeResult {
  challenges: ValidationChallenge[];
}

// ---------- 4. generateIntelligentPackage ----------

export interface IntelligentPackage {
  rutaSugerida: string[]; // IDs de nodos en orden recomendado
  gapsCriticos: string[];
  estimadoSemanas: number;
}

export interface GenerateIntelligentPackageParams {
  userProfile: UserProfile;
  userGraph: UserGraph;
  meta: string;
}

export interface GenerateIntelligentPackageResult {
  package: IntelligentPackage;
}

// ---------- 5. evaluateExercise ----------

export type IntentionAnalysis =
  | "error_tipografico"
  | "falla_conceptual"
  | "ejecucion_correcta"
  | "solucion_inelegante";

export interface EvaluateExerciseParams {
  code: string;
  ejercicioId: string;
  userProfile: UserProfile;
}

export interface EvaluateExerciseResult {
  pass: boolean;
  intencion: IntentionAnalysis;
  feedbackTutor: string;
  /** Delta del Mapa de Calor por dimensión: sintaxis, lógica, abstracción, depuración. */
  deltaMaestria: {
    sintaxis: number;
    logica: number;
    abstraccion: number;
    depuracion: number;
  };
}

// ---------- 6. generateLesson ----------

export interface LessonContent {
  titulo: string;
  /** Markdown con la lección completa, adaptada al perfil. */
  cuerpo: string;
  metaCommentary: string;
  suggestedFocus: string[];
  quickQuiz: {
    pregunta: string;
    opciones: string[];
    correctaIndex: number;
  };
}

export interface GenerateLessonParams {
  nodeId: string;
  userProfile: UserProfile;
  learningProfile: LearningProfile;
}

export interface GenerateLessonResult {
  lesson: LessonContent;
}

// ---------- 7. generateDailyWarmup ----------

export interface DailyWarmup {
  saludoTutor: string;
  diagnosticoTutor: string;
  ejerciciosRepasoEspaciado: string[];
}

export interface GenerateDailyWarmupParams {
  userId: string;
  ultimaSesion?: SessionHistoryEntry;
}

export interface SessionHistoryEntry {
  fecha: string;
  nodosVisitados: string[];
  errores: string[];
}

export interface GenerateDailyWarmupResult {
  warmup: DailyWarmup;
}

// ---------- 8. generateGapAnalysis ----------

export interface ProactiveGapSuggestion {
  nodoSugerido: string;
  razon: string;
  mensaje: string;
  impactoEstimado: string;
}

export interface GenerateGapAnalysisParams {
  userId: string;
  userGraph: UserGraph;
}

export interface GenerateGapAnalysisResult {
  sugerencia: ProactiveGapSuggestion;
}

// ---------- 9. generateHint ----------

export type HintLevel = 1 | 2 | 3;

export interface GenerateHintParams {
  level: HintLevel;
  ejercicioId: string;
  currentCode: string;
}

export interface GenerateHintResult {
  hint: string;
  costoXP: number; // 5 por defecto
}

// ---------- 10. generateCuriosityFeed ----------

export interface CuriosityItem {
  nodoId: string;
  titulo: string;
  hookEmocional: string;
}

export interface GenerateCuriosityFeedParams {
  userProfile: UserProfile;
  learningProfile: LearningProfile;
}

export interface GenerateCuriosityFeedResult {
  items: CuriosityItem[]; // exactamente 3
}
