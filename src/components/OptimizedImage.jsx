/**
 * CLS-safe image wrapper enforcing explicit width & height and native lazy-loading.
 */
export default function OptimizedImage({
  asset,
  className = '',
  priority = false,
  altOverride,
  sizes,
}) {
  if (!asset) return null;

  return (
    <img
      src={asset.src}
      alt={altOverride ?? asset.alt}
      width={asset.width}
      height={asset.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      sizes={sizes}
      className={className}
    />
  );
}
