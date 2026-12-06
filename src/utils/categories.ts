export const CES_TEST_CATEGORIES = new Set(['FFS', 'ES', 'LSA']);

export function isCesTestCategory(category: string): boolean {
  return CES_TEST_CATEGORIES.has(category.toUpperCase());
}

export function getCategorySubtitle(category: string, lang: 'es' | 'en'): string {
  const key = category.toUpperCase();
  const map: Record<string, { es: string; en: string }> = {
    ES: { es: 'Apoyo de Máquinas (Engine Support)', en: 'Engine Support' },
    FFS: { es: 'Lucha Contra Incendios (Fire Fighting)', en: 'Fire Fighting & Safety' },
    LSA: { es: 'Dispositivos de Salvamento (Life-Saving)', en: 'Life-Saving Appliances' },
    SOLAS: { es: 'Seguridad de la Vida Humana en el Mar', en: 'Safety of Life at Sea' },
    MARPOL: { es: 'Prevención de la Contaminación', en: 'Marine Pollution Prevention' },
    SMCP: { es: 'Frases Normalizadas OMI', en: 'Standard Marine Communication Phrases' },
    OMI: { es: 'Señalización y Símbolos OMI', en: 'IMO Safety Signs & Symbols' }
  };
  return map[key]?.[lang] || '';
}
