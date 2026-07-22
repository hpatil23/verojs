export type ResizeCallback = (size: { width: number; height: number }) => void;

/**
 * Observes an element's content-box size and invokes the callback with
 * integer pixel dimensions. Returns a disposer to stop observing.
 */
export function observeResize(target: Element, callback: ResizeCallback): () => void {
  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const box = entry.contentBoxSize?.[0];
      const width = box ? box.inlineSize : entry.contentRect.width;
      const height = box ? box.blockSize : entry.contentRect.height;
      callback({ width: Math.round(width), height: Math.round(height) });
    }
  });
  observer.observe(target);
  return () => observer.disconnect();
}
