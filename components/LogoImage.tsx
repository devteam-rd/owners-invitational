/**
 * Plain img on purpose. The crops in public/brand are temporary, and a
 * vector dropped in later (including SVG) should not need an optimizer
 * setting. Keep the rendered size modest — the files are low resolution.
 */
export function LogoImage({
  src,
  alt,
  width,
  height,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
}
