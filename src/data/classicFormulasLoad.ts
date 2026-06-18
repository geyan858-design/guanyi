import { supabase, hasSupabaseConfig } from '../lib/supabaseClient';
import {
  CLASSIC_FORMULAS,
  type ClassicFormula,
  type FormulaHerb,
  type PharmacologySection,
} from './classicFormulas';

export type ClassicFormulaRow = {
  id: string;
  sort_order: number;
  name: string;
  source: string;
  subtitle: string;
  category: string;
  indication: string;
  composition: string;
  herbs: FormulaHerb[];
  pharmacology: ClassicFormula['pharmacology'];
  case_study: ClassicFormula['caseStudy'];
  preparation: ClassicFormula['preparation'];
  cautions: string[];
};

function rowToFormula(row: ClassicFormulaRow): ClassicFormula {
  const fallback = CLASSIC_FORMULAS.find((f) => f.id === row.id);
  const pharmacology = row.pharmacology ?? fallback?.pharmacology;
  const mechanisms = (pharmacology?.mechanisms ?? []) as PharmacologySection[];
  return {
    id: row.id,
    name: row.name,
    source: row.source,
    subtitle: row.subtitle,
    category: row.category,
    indication: row.indication,
    composition: row.composition,
    herbs: row.herbs?.length ? row.herbs : (fallback?.herbs ?? []),
    pharmacology: {
      overview: pharmacology?.overview ?? fallback?.pharmacology.overview ?? '',
      mechanisms: mechanisms.length ? mechanisms : (fallback?.pharmacology.mechanisms ?? []),
      activeCompounds: pharmacology?.activeCompounds ?? fallback?.pharmacology.activeCompounds ?? [],
      researchHighlights: pharmacology?.researchHighlights ?? fallback?.pharmacology.researchHighlights ?? [],
      modernApplications: pharmacology?.modernApplications ?? fallback?.pharmacology.modernApplications ?? [],
    },
    caseStudy: row.case_study ?? fallback?.caseStudy ?? { summary: '', outcome: '' },
    preparation: row.preparation ?? fallback?.preparation ?? {
      method: '',
      duration: '',
      waterRatio: '',
      dosage: '',
      notes: [],
    },
    cautions: row.cautions?.length ? row.cautions : (fallback?.cautions ?? []),
  };
}

export async function fetchClassicFormulas(): Promise<{
  formulas: ClassicFormula[];
  usedLocal: boolean;
  error: string | null;
}> {
  if (!hasSupabaseConfig || !supabase) {
    return { formulas: CLASSIC_FORMULAS, usedLocal: true, error: null };
  }

  const { data, error } = await supabase
    .from('classic_formulas')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error || !data?.length) {
    return {
      formulas: CLASSIC_FORMULAS,
      usedLocal: true,
      error: error?.message ?? null,
    };
  }

  return {
    formulas: (data as ClassicFormulaRow[]).map(rowToFormula),
    usedLocal: false,
    error: null,
  };
}
