import { useState, type ImgHTMLAttributes } from 'react';

/**
 * Image that gracefully blurs/fades into view once decoded.
 * Animates only opacity + blur (filter), so it never conflicts with
 * transform-based effects like hover-scale, parallax, or Ken Burns.
 */
export function FadeImage({
  className = '',
  onLoad,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      {...props}
      loading="lazy"
      decoding="async"
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      className={`${className} transition-[opacity,filter] duration-[1100ms] ease-luxury ${
        loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-[12px]'
      }`}
    />
  );
}
