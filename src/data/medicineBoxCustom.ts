import type { MedicineCategory, MedicineExpiryStatus } from './medicineBoxCatalog';
import type { MedicineItem } from './medicineBoxLoad';

const STORAGE_KEY = 'gy:medicine-box:custom';

export type CustomMedicineInput = {
  name: string;
  spec: string;
  tag?: string;
  effect?: string;
  category: MedicineCategory;
  batchNo?: string;
  expiryStatus: MedicineExpiryStatus;
  expiryLabel?: string;
  description?: string;
};

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function readRaw(): MedicineItem[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as MedicineItem[];
    return Array.isArray(parsed) ? parsed.filter((m) => m.id?.startsWith('custom-')) : [];
  } catch {
    return [];
  }
}

function writeRaw(items: MedicineItem[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function defaultExpiryLabel(status: MedicineExpiryStatus): string | undefined {
  if (status === 'expired') return '已过期';
  if (status === 'expiring') return '即将过期';
  return undefined;
}

export function readCustomMedicines(): MedicineItem[] {
  return readRaw().map((m) => ({ ...m, isCustom: true as const }));
}

export function addCustomMedicine(input: CustomMedicineInput): MedicineItem {
  const item: MedicineItem = {
    id: `custom-${Date.now()}`,
    name: input.name.trim(),
    spec: input.spec.trim(),
    tag: input.tag?.trim() || '常备',
    effect: input.effect?.trim() || '',
    category: input.category,
    batchNo: input.batchNo?.trim() || undefined,
    expiryStatus: input.expiryStatus,
    expiryLabel: input.expiryLabel?.trim() || defaultExpiryLabel(input.expiryStatus),
    description: input.description?.trim() || undefined,
    isCustom: true,
  };
  writeRaw([...readRaw(), item]);
  return item;
}

export function removeCustomMedicine(id: string): boolean {
  if (!id.startsWith('custom-')) return false;
  const next = readRaw().filter((m) => m.id !== id);
  if (next.length === readRaw().length) return false;
  writeRaw(next);
  return true;
}
