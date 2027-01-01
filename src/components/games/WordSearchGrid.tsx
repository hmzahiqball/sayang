import { useCallback, useMemo, useRef, useState } from 'react';
import {
  coordKey,
  getSnappedLineCells,
  type GridCoord,
} from '@/lib/wordSearchEngine';

interface WordSearchGridProps {
  grid: string[][];
  foundCellKeys: ReadonlySet<string>;
  onCompleteSelection: (cells: GridCoord[]) => void;
  feedbackState: 'idle' | 'found' | 'invalid' | 'duplicate';
  reducedMotion?: boolean;
}

function getCellFromPoint(clientX: number, clientY: number): GridCoord | null {
  if (typeof document === 'undefined') return null;
  const el = document.elementFromPoint(clientX, clientY);
  if (!el) return null;
  const cellEl = (el as HTMLElement).closest<HTMLElement>('[data-ws-cell]');
  if (!cellEl) return null;
  const row = Number(cellEl.dataset.row);
  const col = Number(cellEl.dataset.col);
  if (Number.isNaN(row) || Number.isNaN(col)) return null;
  return { row, col };
}

export function WordSearchGrid({
  grid,
  foundCellKeys,
  onCompleteSelection,
  feedbackState,
  reducedMotion = false,
}: WordSearchGridProps) {
  const size = grid.length;
  const [activeCells, setActiveCells] = useState<GridCoord[]>([]);
  const [anchorCell, setAnchorCell] = useState<GridCoord | null>(null);

  // Refs avoid unnecessary re-renders during pointer movement
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<GridCoord | null>(null);
  const lastEndKeyRef = useRef<string>('');
  const didDragMoveRef = useRef(false);

  const activeCellKeys = useMemo(() => {
    const set = new Set<string>();
    for (const c of activeCells) {
      set.add(coordKey(c.row, c.col));
    }
    return set;
  }, [activeCells]);

  const clearDrag = useCallback(() => {
    isDraggingRef.current = false;
    dragStartRef.current = null;
    lastEndKeyRef.current = '';
    didDragMoveRef.current = false;
    setActiveCells([]);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const start = getCellFromPoint(e.clientX, e.clientY);
    if (!start) return;

    e.currentTarget.setPointerCapture?.(e.pointerId);
    isDraggingRef.current = true;
    dragStartRef.current = start;
    lastEndKeyRef.current = coordKey(start.row, start.col);
    didDragMoveRef.current = false;
    setActiveCells([start]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !dragStartRef.current) return;
    const current = getCellFromPoint(e.clientX, e.clientY);
    if (!current) return;

    const currentKey = coordKey(current.row, current.col);
    if (currentKey === lastEndKeyRef.current) return;

    lastEndKeyRef.current = currentKey;
    didDragMoveRef.current = true;
    const line = getSnappedLineCells(dragStartRef.current, current, size);
    setActiveCells(line);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current || !dragStartRef.current) return;
    const start = dragStartRef.current;

    // If user dragged across 2+ cells, validate immediately
    if (didDragMoveRef.current && activeCells.length >= 2) {
      const selection = [...activeCells];
      setAnchorCell(null);
      clearDrag();
      onCompleteSelection(selection);
      return;
    }

    // Single tap / click fallback: supports accessible two-tap start -> end selection
    clearDrag();
    if (!anchorCell) {
      setAnchorCell(start);
    } else if (anchorCell.row === start.row && anchorCell.col === start.col) {
      setAnchorCell(null);
    } else {
      const line = getSnappedLineCells(anchorCell, start, size);
      setAnchorCell(null);
      onCompleteSelection(line);
    }
  };

  const handleKeySelect = (row: number, col: number) => {
    const target: GridCoord = { row, col };
    if (!anchorCell) {
      setAnchorCell(target);
      return;
    }
    if (anchorCell.row === row && anchorCell.col === col) {
      setAnchorCell(null);
      return;
    }
    const line = getSnappedLineCells(anchorCell, target, size);
    setAnchorCell(null);
    onCompleteSelection(line);
  };

  const previewWord = useMemo(() => {
    if (activeCells.length > 0) {
      return activeCells.map((c) => grid[c.row]?.[c.col] ?? '').join('');
    }
    if (anchorCell) {
      return `${grid[anchorCell.row]?.[anchorCell.col] ?? ''} …`;
    }
    return '';
  }, [activeCells, anchorCell, grid]);

  return (
    <div className="w-full">
      {/* Live Selection Preview Strip */}
      <div className="mb-3 flex items-center justify-between min-h-[1.5rem] px-0.5 text-[11px] font-editorial-mono uppercase tracking-[0.18em]">
        <span className="text-[var(--color-ink-muted)]">
          {previewWord ? `Selecting: ${previewWord}` : 'Drag across letters'}
        </span>
        {anchorCell && (
          <button
            type="button"
            onClick={() => setAnchorCell(null)}
            className="text-[10px] underline underline-offset-4 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
          >
            Cancel anchor
          </button>
        )}
      </div>

      {/* Newspaper Letter Matrix */}
      <div
        role="grid"
        aria-label="Interactive word search letter grid"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={clearDrag}
        style={{
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
        }}
        className={`grid w-full border border-[var(--color-rule)] bg-[var(--color-paper)] select-none touch-none ${
          !reducedMotion && feedbackState === 'invalid'
            ? 'ring-1 ring-[var(--color-ink)]/40'
            : ''
        }`}
      >
        {grid.map((rowArr, r) =>
          rowArr.map((letter, c) => {
            const key = coordKey(r, c);
            const isSelected = activeCellKeys.has(key);
            const isAnchor =
              anchorCell?.row === r && anchorCell?.col === c;
            const isFound = foundCellKeys.has(key);

            return (
              <button
                key={key}
                type="button"
                role="gridcell"
                data-ws-cell
                data-row={r}
                data-col={c}
                aria-label={`Row ${r + 1}, Column ${c + 1}, letter ${letter}${
                  isFound ? ', discovered' : ''
                }`}
                aria-pressed={isSelected || isAnchor}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleKeySelect(r, c);
                  } else if (e.key === 'Escape') {
                    setAnchorCell(null);
                  }
                }}
                className={`relative aspect-square flex items-center justify-center border-[0.5px] border-[var(--color-rule-hairline)] font-editorial-mono text-xs sm:text-sm md:text-base transition-colors duration-150 cursor-pointer focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-ink)] ${
                  isSelected || isAnchor
                    ? 'bg-[var(--color-ink)] text-[var(--color-paper)] font-semibold'
                    : isFound
                      ? 'bg-[#dcd5c6] text-[var(--color-ink)] font-semibold'
                      : 'bg-transparent text-[var(--color-ink-soft)] hover:bg-[var(--color-paper-alt)]/70'
                }`}
              >
                <span>{letter}</span>
                {isFound && !isSelected && !isAnchor && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1 right-1 h-1 w-1 rounded-full bg-[var(--color-ink)]/55"
                  />
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
