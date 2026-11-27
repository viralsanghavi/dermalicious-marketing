// Arched photo frame. The photo drifts slowly on its own (CSS loop in styles.css), no scroll needed.
export default function ArchImage({ photo, ratio = '3 / 4', className = '', priority = false }) {
  return (
    <div className={`arch ${className}`} style={{ aspectRatio: ratio }}>
      <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.pos }} loading={priority ? 'eager' : 'lazy'} decoding="async" />
    </div>
  );
}
