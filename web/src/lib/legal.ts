export interface LegalSectionInfo {
  id: string;
  title: string;
  n: number;
}

/**
 * define las secciones de una pagina legal una sola vez: el orden del objeto da la
 * numeracion y la misma lista alimenta el indice y los encabezados.
 */
export function defineSections<K extends string>(titles: Record<K, string>) {
  const list: LegalSectionInfo[] = Object.entries<string>(titles).map(([id, title], i) => ({
    id,
    title,
    n: i + 1,
  }));
  const byId = Object.fromEntries(list.map((s) => [s.id, s])) as Record<K, LegalSectionInfo>;
  return { list, byId };
}
