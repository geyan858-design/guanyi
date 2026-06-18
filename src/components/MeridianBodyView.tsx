import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { pairingLabelFor, type MeridianOrgan, type OrganPosition } from '../data/meridianOrgans';
import {
  defaultPositionsFromOrgans,
  fetchMeridianOrgans,
} from '../data/meridianOrgansLoad';

const POSITIONS_KEY = 'guanyi_meridian_organ_positions';
const DRAG_THRESHOLD = 6;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function loadPositions(defaults: Record<string, OrganPosition>): Record<string, OrganPosition> {
  try {
    const raw = localStorage.getItem(POSITIONS_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Record<string, OrganPosition>;
    return { ...defaults, ...parsed };
  } catch {
    return defaults;
  }
}

type DraggableOrganProps = {
  organ: MeridianOrgan;
  position: OrganPosition;
  selected: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onSelect: (id: string) => void;
  onMove: (id: string, position: OrganPosition) => void;
};

const DraggableOrgan: React.FC<DraggableOrganProps> = ({
  organ,
  position,
  selected,
  containerRef,
  onSelect,
  onMove,
}) => {
  const draggedRef = useRef(false);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const container = containerRef.current;
    if (!container) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;

    const moved = Math.hypot(info.offset.x, info.offset.y) > DRAG_THRESHOLD;
    draggedRef.current = moved;

    onMove(organ.id, {
      x: clamp(position.x + (info.offset.x / w) * 100, 4, 96),
      y: clamp(position.y + (info.offset.y / h) * 100, 8, 92),
    });

    if (moved) {
      onSelect(organ.id);
    }
  };

  return (
    <motion.button
      type="button"
      drag
      dragMomentum={false}
      dragElastic={0.08}
      animate={{ x: 0, y: 0, scale: selected ? 1.12 : 1 }}
      whileDrag={{ scale: 1.18, zIndex: 40 }}
      onDragStart={() => {
        draggedRef.current = false;
      }}
      onDragEnd={handleDragEnd}
      onTap={() => {
        if (!draggedRef.current) onSelect(organ.id);
        draggedRef.current = false;
      }}
      aria-label={`${organ.name} · ${organ.meridian}，点击查看详情`}
      className={cn(
        'absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full border-2 border-white/95 font-serif text-sm font-bold text-white shadow-md active:cursor-grabbing touch-none',
        organ.sphereClass,
        selected && 'ring-2 ring-primary ring-offset-1 ring-offset-transparent'
      )}
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
    >
      {organ.name}
    </motion.button>
  );
};

function MeridianDetailPopup({
  organ,
  onClose,
}: {
  organ: MeridianOrgan;
  onClose: () => void;
}) {
  const secondLabel = pairingLabelFor(organ);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.97 }}
      className="absolute left-3 right-3 top-12 z-30 mx-auto max-w-sm rounded-xl border border-primary/15 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-auto sm:right-4 sm:top-16 sm:w-[min(100%,20rem)]"
      role="dialog"
      aria-label={`${organ.name}经络详情`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-serif text-lg font-bold leading-tight text-on-surface">
            {organ.name} → {organ.meridian}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded-full p-1 text-outline hover:bg-surface-container hover:text-on-surface"
          aria-label="关闭"
        >
          <Icons.X size={18} />
        </button>
      </div>

      {organ.imageUrl && (
        <img
          src={organ.imageUrl}
          alt={`${organ.name}经络图`}
          className="mb-3 max-h-28 w-full rounded-lg border border-outline-variant/15 object-contain bg-surface-container-low"
        />
      )}

      <div className="space-y-2.5 text-xs font-serif leading-relaxed text-on-surface-variant">
        <p>
          <span className="font-bold text-on-surface">循行：</span>
          {organ.pathway}
        </p>
        <p>
          <span className="font-bold text-on-surface">{secondLabel}：</span>
          {organ.pairing}
        </p>
        <p>
          <span className="font-bold text-on-surface">常见调理：</span>
          {organ.commonCare}
        </p>
      </div>
    </motion.div>
  );
}

type MeridianBodyViewProps = {
  onReset?: () => void;
};

export const MeridianBodyView: React.FC<MeridianBodyViewProps> = ({ onReset }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [organs, setOrgans] = useState<MeridianOrgan[]>([]);
  const [bodyImageUrls, setBodyImageUrls] = useState<string[]>([]);
  const [bodyImageIndex, setBodyImageIndex] = useState(0);
  const [positions, setPositions] = useState<Record<string, OrganPosition>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMeridianOrgans().then((res) => {
      setOrgans(res.organs);
      setBodyImageUrls(res.bodyImageUrls);
      setBodyImageIndex(0);
      setPositions(loadPositions(defaultPositionsFromOrgans(res.organs)));
      setLoading(false);
    });
  }, []);

  const bodyImageUrl = bodyImageUrls[bodyImageIndex] ?? null;
  const selected = selectedId ? organs.find((o) => o.id === selectedId) ?? null : null;

  useEffect(() => {
    if (organs.length > 0) {
      localStorage.setItem(POSITIONS_KEY, JSON.stringify(positions));
    }
  }, [positions, organs.length]);

  const handleMove = useCallback((id: string, position: OrganPosition) => {
    setPositions((prev) => ({ ...prev, [id]: position }));
  }, []);

  const resetPositions = useCallback(() => {
    if (!organs.length) return;
    setPositions(defaultPositionsFromOrgans(organs));
    localStorage.removeItem(POSITIONS_KEY);
    setSelectedId(null);
    onReset?.();
  }, [onReset, organs]);

  if (loading) {
    return (
      <div className="flex min-h-[420px] flex-1 items-center justify-center rounded-3xl bg-surface-container-low">
        <p className="font-serif text-sm text-outline">加载经络数据…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-0">
      <div
        ref={containerRef}
        className="relative min-h-[420px] flex-1 overflow-hidden rounded-3xl border border-outline-variant/10 bg-surface-container-low shadow-inner"
      >
        <div className="pointer-events-none absolute inset-0 opacity-5 parchment-texture" />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {bodyImageUrl ? (
            <img
              src={bodyImageUrl}
              alt="经络人体示意图"
              className="h-[88%] w-auto max-w-[85%] object-contain opacity-90"
            />
          ) : null}
        </div>

        {bodyImageUrls.length > 1 && (
          <div className="absolute left-1/2 top-3 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/80 px-2 py-1 shadow-sm backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setBodyImageIndex((i) => (i - 1 + bodyImageUrls.length) % bodyImageUrls.length)}
              className="rounded-full p-1 text-primary hover:bg-primary/10"
              aria-label="上一张全身图"
            >
              <Icons.ChevronLeft size={16} />
            </button>
            <span className="text-[10px] font-serif text-outline">
              全身图 {bodyImageIndex + 1}/{bodyImageUrls.length}
            </span>
            <button
              type="button"
              onClick={() => setBodyImageIndex((i) => (i + 1) % bodyImageUrls.length)}
              className="rounded-full p-1 text-primary hover:bg-primary/10"
              aria-label="下一张全身图"
            >
              <Icons.ChevronRight size={16} />
            </button>
          </div>
        )}

        <p className="absolute bottom-16 left-4 z-10 rounded-full bg-white/75 px-3 py-1 text-[10px] font-serif text-outline backdrop-blur-sm">
          拖动圆球定位 · 点击或拖动后查看详情
        </p>

        <button
          type="button"
          onClick={resetPositions}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-primary shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
          aria-label="重置圆球位置"
        >
          <Icons.RotateCcw size={18} />
        </button>

        {organs.map((organ) => (
          <DraggableOrgan
            key={organ.id}
            organ={organ}
            position={positions[organ.id] ?? organ.defaultPosition}
            selected={selectedId === organ.id}
            containerRef={containerRef}
            onSelect={setSelectedId}
            onMove={handleMove}
          />
        ))}

        <AnimatePresence>
          {selected && <MeridianDetailPopup organ={selected} onClose={() => setSelectedId(null)} />}
        </AnimatePresence>

        <div className="absolute bottom-4 left-4 right-4 z-10 flex gap-2 overflow-x-auto py-1 no-scrollbar">
          {organs.map((organ) => (
            <button
              key={organ.id}
              type="button"
              onClick={() => setSelectedId(organ.id)}
              className={cn(
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-xs font-bold text-white transition-all',
                organ.sphereClass,
                selectedId === organ.id ? 'scale-110 ring-2 ring-primary ring-offset-1' : 'opacity-90 hover:opacity-100'
              )}
            >
              {organ.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
