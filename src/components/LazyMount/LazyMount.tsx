import { Suspense, useRef, type CSSProperties, type ReactNode } from 'react';

import { useNearViewport } from '../../motion/useOnScreen';

type Props = {
  children: ReactNode;
  /** Reserve space so nothing shifts when the scene arrives. */
  minHeight?: CSSProperties['minHeight'];
  aspectRatio?: CSSProperties['aspectRatio'];
  className?: string;
};

/**
 * Renders its (usually React.lazy) children only when the placeholder is
 * within ~800 px of the viewport, so below-the-fold scenes don't cost the
 * first load.
 */
export function LazyMount({ children, minHeight, aspectRatio, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNearViewport(ref);
  const style: CSSProperties = { minHeight, aspectRatio };
  return (
    <div ref={ref} className={className} style={near ? undefined : style}>
      {near ? <Suspense fallback={<div style={style} />}>{children}</Suspense> : null}
    </div>
  );
}
