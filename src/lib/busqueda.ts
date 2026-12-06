/**
 * Validación mínima de los parámetros de la URL (?eje=…&modo=…). Reemplaza a zod aquí:
 * zod entero pesaba más que el resto de la aplicación y se descargaba en la primera visita.
 * Un valor inválido o ausente queda en `undefined`, igual que con `.optional().catch(undefined)`.
 */
export function texto(v: unknown): string | undefined {
  return typeof v === "string" ? v : undefined;
}

export function enumerado<const T extends readonly string[]>(
  v: unknown,
  valores: T,
): T[number] | undefined {
  return typeof v === "string" && (valores as readonly string[]).includes(v)
    ? (v as T[number])
    : undefined;
}

export function entero(v: unknown): number | undefined {
  return typeof v === "number" && Number.isInteger(v) ? v : undefined;
}

export function busquedaEspecialidad(search: { especialidad?: string | undefined }): {
  especialidad?: string | undefined;
} {
  return { especialidad: texto(search.especialidad) };
}
