/**
 * Contratos del Grafo de Competencias — SSOT
 * ===========================================
 * Documento Maestro v6.0, secciones 5.2, 5.3 y 5.4.
 *
 * Estos tipos describen tanto el Grafo Maestro como el Grafo del Usuario.
 * El Grafo Maestro es el esqueleto compartido. El Grafo del Usuario es
 * la carne personalizada que crece sobre ese esqueleto.
 */

// ---------- Versionado del nodo ----------

export type NodeStatus =
  | "estable"      // consolidado en la industria
  | "legacy"       // obsoleto pero válido en sistemas existentes (tono ámbar)
  | "vanguardia"   // moderno adoptado como estándar (destello azul)
  | "nuevo"        // recién incorporado (notificación a usuarios elegibles)
  | "deprecado";   // eliminado de la práctica moderna

export interface NodeVersion {
  status: NodeStatus;
  /** ID del nodo que reemplaza a este (solo legacy o deprecado). */
  sustituido_por?: string;
  /** Cambio clave respecto a la versión anterior. */
  cambio_critico?: string;
}

// ---------- Dependencias ----------

export type DependencyType =
  | "normal"            // prerequisito estándar — enseñar desde cero
  | "puente_migracion"  // usuario domina la versión anterior — contrastar, no reenseñar
  | "opcional";         // complementario, no bloquea

export interface NodeRequirement {
  nodoId: string;
  tipo: DependencyType;
}

// ---------- Estado del nodo (solo en Grafo del Usuario) ----------

export interface NodeState {
  /** 0 a 100. Separado de `completado` para alimentar el Mapa de Calor. */
  nivelDominio: number;
  /** Un nodo puede completarse con dominio bajo, activando refuerzo futuro. */
  completado: boolean;
  /** Activado cuando el Grafo Maestro inyecta un nodo nuevo al grafo del usuario. */
  es_actualizacion_reciente?: boolean;
}

// ---------- Metadatos para la IA ----------

export interface LearningMetadata {
  tiempoInvertidoSegundos: number;
  erroresFrecuentes: string[];
  analogiasExitosas: string[];
  contextoFallo?: string;
}

export interface AIStrategy {
  /** Instrucciones específicas para el tutor en este nodo. */
  modoEnsenanza: string;
  analogiaSugerida?: string;
  enfoqueContraste?: string;
}

export interface ReinforcementBlock {
  motivo: string;
  ejerciciosExtra: string[];
  pistasAdicionales: string[];
}

// ---------- El nodo de competencia ----------

export interface LearningNode {
  /** Convención: {tecnologia}_{concepto}_{version}. Ej: react_hooks_v19. */
  id: string;
  titulo: string;
  descripcion: string;
  etiquetasSemanticas: string[];

  version: NodeVersion;
  requisitos: NodeRequirement[];

  /** Solo presente en el Grafo del Usuario. */
  estado?: NodeState;
  /** Solo presente en el Grafo del Usuario. */
  metadatosAprendizaje?: LearningMetadata;

  estrategiaIA: AIStrategy;
  /** null por defecto. Se inyecta dinámicamente si la IA detecta falla persistente. */
  refuerzo?: ReinforcementBlock | null;
}

// ---------- Grafos ----------

export interface MasterGraph {
  id: string;
  tecnologia: string;
  version: string;
  status: "draft" | "published";
  nodos: LearningNode[];
}

export interface UserGraph {
  userId: string;
  masterGraphId: string;
  nodos: LearningNode[];
  /** IDs iluminados por el Reto de Validación. Distintos de "completados por lección". */
  nodosValidados: string[];
}
