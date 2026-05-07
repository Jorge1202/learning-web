/**
 * Contratos de progreso, Mapa de Calor y sugerencias proactivas
 * ==============================================================
 * Documento Maestro v6.0, secciones 1.4, 2.4 y 5.5.
 */

import type { LearningProfile } from "./user";
import type { UserGraph } from "./graph";

// ---------- Mapa de Calor (4 dimensiones) ----------

export interface CompetencyMap {
  sintaxis: number;     // 0-100
  logica: number;       // 0-100
  abstraccion: number;  // 0-100
  depuracion: number;   // 0-100
}

// ---------- ProgressData (lo que vive en el JSONB del UserCourse) ----------

export interface ProgressData {
  graph: UserGraph;
  learningProfile: LearningProfile;
  competencyMap: CompetencyMap;
  rachaDias: number;
  puntosTotal: number;
  ultimoNodoVisto?: string;
  ultimaSesionEn: string; // ISO
}

// ---------- Análisis de brechas ----------

export interface GapAnalysis {
  fortalezasReconocidas: string[];
  brechasDetectadas: string[];
  recomendacionPrincipal: string;
}

// ---------- Sugerencia proactiva (Loop Infinito de Dopamina) ----------

export interface ProactiveSuggestion {
  nodoId: string;
  razonBasadaEnDatos: string;
  mensaje: string;
  expiraEn?: string; // ISO — null = persistente en el mapa
}

// ---------- Item del Feed de Curiosidad ----------

export interface CuriosityItem {
  nodoId: string;
  titulo: string;
  hook: string;
}
