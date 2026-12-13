export function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (from < 0 || from >= items.length || to < 0 || to > items.length || to === from || to === from + 1) return items.slice();
  const next = items.slice();
  const [item] = next.splice(from, 1);
  next.splice(to > from ? to - 1 : to, 0, item);
  return next;
}

export function insertionIndex(bounds: { top: number; height: number }[], y: number): number {
  for (let i = 0; i < bounds.length; i++) {
    if (y < bounds[i].top + bounds[i].height / 2) return i;
  }
  return bounds.length;
}