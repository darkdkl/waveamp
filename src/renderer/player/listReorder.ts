import { insertionIndex } from "../../shared/listOrder";

const REORDER_TYPE = "application/x-waveamp-reorder";
const EDGE = 28;
const SCROLL_STEP = 12;

export interface ReorderOptions {
  itemSelector: string;
  onReorder: (from: number, to: number) => void;
}

export function attachListReorder(list: HTMLElement, { itemSelector, onReorder }: ReorderOptions): void {
  let from = -1;
  let draggedRow: HTMLElement | null = null;
  let pointerY = 0;
  let scrollFrame = 0;

  const rows = (): HTMLElement[] => Array.from(list.querySelectorAll<HTMLElement>(itemSelector));
  const rowOf = (target: EventTarget | null): HTMLElement | null => {
    const el = (target as HTMLElement | null)?.closest?.(itemSelector) as HTMLElement | null;
    return el && list.contains(el) ? el : null;
  };
  const bounds = () => rows().map((row) => { const rect = row.getBoundingClientRect(); return { top: rect.top, height: rect.height }; });
  const clearIndicator = () => rows().forEach((row) => row.classList.remove("is-drop-before", "is-drop-after"));
  const stopScroll = () => { if (scrollFrame) cancelAnimationFrame(scrollFrame); scrollFrame = 0; };

  const cleanup = () => {
    rows().forEach((row) => row.classList.remove("is-dragging"));
    clearIndicator();
    stopScroll();
    from = -1;
    draggedRow = null;
  };

  const autoScroll = () => {
    scrollFrame = 0;
    if (from < 0) return;
    if (!draggedRow?.isConnected) { cleanup(); return; }
    const rect = list.getBoundingClientRect();
    if (pointerY < rect.top + EDGE) list.scrollTop -= SCROLL_STEP;
    else if (pointerY > rect.bottom - EDGE) list.scrollTop += SCROLL_STEP;
    else return;
    scrollFrame = requestAnimationFrame(autoScroll);
  };

  const markInsertion = (y: number) => {
    const all = rows();
    const to = insertionIndex(bounds(), y);
    clearIndicator();
    if (to < all.length) all[to].classList.add("is-drop-before");
    else all[all.length - 1]?.classList.add("is-drop-after");
  };

  list.addEventListener("dragstart", (e) => {
    const row = rowOf(e.target);
    if (!row || !e.dataTransfer) return;
    from = rows().indexOf(row);
    draggedRow = row;
    pointerY = e.clientY;
    e.dataTransfer.setData(REORDER_TYPE, String(from));
    e.dataTransfer.effectAllowed = "move";
    row.classList.add("is-dragging");
  });

  list.addEventListener("dragover", (e) => {
    if (from < 0 || !e.dataTransfer) return;
    if (!draggedRow?.isConnected) { cleanup(); return; }
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    pointerY = e.clientY;
    markInsertion(e.clientY);
    if (!scrollFrame) scrollFrame = requestAnimationFrame(autoScroll);
  });

  list.addEventListener("drop", (e) => {
    if (from < 0 || !e.dataTransfer) return;
    e.preventDefault();
    const source = from;
    const to = insertionIndex(bounds(), e.clientY);
    cleanup();
    if (to !== source && to !== source + 1) onReorder(source, to);
  });

  list.addEventListener("dragend", cleanup);
  list.addEventListener("dragleave", (e) => {
    if (!list.contains(e.relatedTarget as Node | null)) clearIndicator();
  });
}