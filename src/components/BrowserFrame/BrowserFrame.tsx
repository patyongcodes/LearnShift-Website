import './BrowserFrame.css';

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  url?: string;
  className?: string;
  /** Above the fold? Then load eagerly. */
  eager?: boolean;
};

/** Real screenshot inside a calm, flat browser window. */
export function BrowserFrame({ src, alt, width, height, url = 'learnshift.expo.app/teacher', className, eager }: Props) {
  return (
    <figure className={`browser${className ? ` ${className}` : ''}`}>
      <div className="browser__bar" aria-hidden="true">
        <span className="browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser__url">{url}</span>
      </div>
      <img
        className="browser__img"
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </figure>
  );
}
