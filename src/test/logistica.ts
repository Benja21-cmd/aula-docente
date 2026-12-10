// Banco de Logística para las pruebas: en la aplicación se descarga aparte, al usarlo.
import raw from "@/data/ecep/banco.json";
import { AREAS } from "@/data/ecep/areas";
import type { BaseDeEspecialidad, Pregunta } from "@/data/bank";

export const BANCO = raw as unknown as Pregunta[];
export const PUNTUABLES = BANCO.filter((q) => !q.x);
export const ANIOS = [...new Set(PUNTUABLES.map((q) => q.y))].sort((a, b) => a - b);
export const LOGISTICA: BaseDeEspecialidad = { areas: AREAS, puntuables: PUNTUABLES, anios: ANIOS };
