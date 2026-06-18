import { supabase, hasSupabaseConfig } from '../lib/supabaseClient';
import {
  getSolarTermBackgroundUrl,
  SOLAR_TERM_BACKGROUND_URLS,
} from './solarTermBackgrounds.generated';

export type SolarTermBackgroundRow = {
  index: number;
  name: string;
  background_url: string | null;
};

function mergeLocalBackgrounds(urls: Record<number, string | null>): Record<number, string | null> {
  const merged: Record<number, string | null> = { ...SOLAR_TERM_BACKGROUND_URLS };
  for (const [index, url] of Object.entries(urls)) {
    const i = Number(index);
    if (url) merged[i] = url;
  }
  return merged;
}

export async function fetchSolarTermBackgrounds(): Promise<{
  backgrounds: Record<number, string | null>;
  usedLocal: boolean;
  error: string | null;
}> {
  const local = { ...SOLAR_TERM_BACKGROUND_URLS };

  if (!hasSupabaseConfig || !supabase) {
    return { backgrounds: local, usedLocal: true, error: null };
  }

  const { data, error } = await supabase
    .from('solar_terms')
    .select('index, name, background_url')
    .order('index', { ascending: true });

  if (error || !data?.length) {
    return {
      backgrounds: local,
      usedLocal: true,
      error: error?.message ?? null,
    };
  }

  const fromDb = Object.fromEntries(
    (data as SolarTermBackgroundRow[]).map((row) => [row.index, row.background_url])
  );
  return {
    backgrounds: mergeLocalBackgrounds(fromDb),
    usedLocal: false,
    error: null,
  };
}

export function getLocalSolarTermBackgroundUrl(index: number): string | null {
  return getSolarTermBackgroundUrl(index);
}
