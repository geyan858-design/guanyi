import { supabase, hasSupabaseConfig } from '../lib/supabaseClient';
import {
  MERIDIAN_ORGANS,
  type MeridianOrgan,
  type OrganPosition,
} from './meridianOrgans';
import {
  MERIDIAN_BODY_IMAGE_URL,
  MERIDIAN_BODY_IMAGE_URLS,
  MERIDIAN_ORGAN_IMAGE_URLS,
} from './meridianOrganImages.generated';

export type MeridianOrganRow = {
  id: string;
  name: string;
  meridian: string;
  body_part?: string | null;
  pathway?: string | null;
  pairing?: string | null;
  pairing_label?: string | null;
  common_care?: string | null;
  description?: string | null;
  image_url: string | null;
  default_pos_x: number;
  default_pos_y: number;
  sphere_class: string;
  sort_order: number;
};

function rowToOrgan(row: MeridianOrganRow): MeridianOrgan {
  const fallback = MERIDIAN_ORGANS.find((o) => o.id === row.id);
  return {
    id: row.id,
    name: row.name,
    meridian: row.meridian,
    pathway: row.pathway ?? fallback?.pathway ?? row.description ?? '',
    pairing: row.pairing ?? fallback?.pairing ?? '',
    pairingLabel: row.pairing_label ?? fallback?.pairingLabel,
    commonCare: row.common_care ?? fallback?.commonCare ?? '',
    defaultPosition: { x: Number(row.default_pos_x), y: Number(row.default_pos_y) },
    sphereClass: row.sphere_class,
    imageUrl: row.image_url ?? undefined,
  };
}

function mergeLocalImages(organs: MeridianOrgan[]): MeridianOrgan[] {
  return organs.map((o) => ({
    ...o,
    imageUrl: MERIDIAN_ORGAN_IMAGE_URLS[o.id] ?? o.imageUrl,
  }));
}

export function getMeridianBodyImageUrls(): string[] {
  if (MERIDIAN_BODY_IMAGE_URLS.length > 0) return MERIDIAN_BODY_IMAGE_URLS;
  return MERIDIAN_BODY_IMAGE_URL ? [MERIDIAN_BODY_IMAGE_URL] : [];
}

export function getMeridianBodyImageUrl(): string | null {
  const urls = getMeridianBodyImageUrls();
  return urls[0] ?? null;
}

export async function fetchMeridianOrgans(): Promise<{
  organs: MeridianOrgan[];
  bodyImageUrls: string[];
  bodyImageUrl: string | null;
  usedLocal: boolean;
  error: string | null;
}> {
  const bodyImageUrls = getMeridianBodyImageUrls();
  const bodyImageUrl = bodyImageUrls[0] ?? null;
  const localOrgans = mergeLocalImages(MERIDIAN_ORGANS);

  if (!hasSupabaseConfig || !supabase) {
    return {
      organs: localOrgans,
      bodyImageUrls,
      bodyImageUrl,
      usedLocal: true,
      error: null,
    };
  }

  const { data, error } = await supabase
    .from('meridian_organs')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error || !data?.length) {
    return {
      organs: localOrgans,
      bodyImageUrls,
      bodyImageUrl,
      usedLocal: true,
      error: error?.message ?? null,
    };
  }

  const organs = (data as MeridianOrganRow[]).map(rowToOrgan);
  return {
    organs: mergeLocalImages(organs),
    bodyImageUrls,
    bodyImageUrl,
    usedLocal: false,
    error: null,
  };
}

export function defaultPositionsFromOrgans(organs: MeridianOrgan[]): Record<string, OrganPosition> {
  return Object.fromEntries(organs.map((o) => [o.id, { ...o.defaultPosition }]));
}
