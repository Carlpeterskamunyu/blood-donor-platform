export const BRAND_ICON_SRC = `${process.env.PUBLIC_URL}/10475974.png`;

export default function BrandIcon({ size = 32, className = '', alt = 'LifeFlow' }) {
  return (
    <img
      src={BRAND_ICON_SRC}
      alt={alt}
      className={`lf-brand-icon ${className}`.trim()}
      width={size}
      height={size}
      draggable={false}
    />
  );
}
