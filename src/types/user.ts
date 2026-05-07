/**
 * Contratos del Usuario y su perfil de aprendizaje
 * =================================================
 * Documento Maestro v6.0, secciones 1, 2 y 5.5.
 */

export type UserRole = "user" | "admin";

export type DiagnosticLevel =
  | "principiante"
  | "intermedio"
  | "avanzado"
  | "experto";

export type ModeSetting =
  | "explorador"     // libertad total — la IA advierte pero no bloquea
  | "aspiracional";  // paquete inteligente por meta declarada

// ---------- Perfil base del usuario ----------

export interface UserProfile {
  userId: string;
  email: string;
  role: UserRole;
  profesion?: string;
  objetivo?: string;
  tiempoDisponible?: string;
  tonoTutor?: string;
  contextoIndustria?: string;
  onboardingCompletado: boolean;
  modoActivo?: ModeSetting;
  metaActual?: string;
}

// ---------- Perfil de aprendizaje (vive dentro del progressData JSONB) ----------

export interface ProactiveSuggestion {
  nodoId: string;
  /** Razón basada en datos reales del usuario. */
  razon: string;
  mensajeMotivacional: string;
}

export interface LearningProfile {
  diagnosticoNivel: DiagnosticLevel;
  /** IDs de competencias con dominio consistente demostrado. */
  fortalezas: string[];
  /** IDs con patrón de error repetido o bajo nivelDominio. */
  debilidades: string[];
  modoActivo: ModeSetting;
  metaActual?: string;
  proximaSugerenciaIA?: ProactiveSuggestion;
}

// ---------- Snapshot de sesión ----------

export interface SessionSnapshot {
  sessionId: string;
  userId: string;
  courseId: string;
  duracionSegundos: number;
  nodosVisitados: string[];
  erroresSesion: string[];
  creadoEn: string; // ISO
}

// ---------- Intento de validación ----------

export interface ValidationAttempt {
  id: string;
  userId: string;
  courseId: string;
  nodoId: string;
  ejercicioId: string;
  resultado: "pass" | "fail";
  tiempoSegundos: number;
  creadoEn: string; // ISO
}
