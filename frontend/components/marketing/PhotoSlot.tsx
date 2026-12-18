import Image from 'next/image';

type PhotoSlotProps = {
  src: string;
  alt: string;
  /** Forma del riquadro: ovale, arco, goccia o rettangolo morbido. */
  shape?: 'oval' | 'arch' | 'blob' | 'soft';
  sizes?: string;
  priority?: boolean;
};

/** Riquadro foto decorativo con forma non rettangolare, riutilizzabile nelle sezioni. */
export default function PhotoSlot({
  src,
  alt,
  shape = 'oval',
  sizes = '(min-width: 900px) 34vw, 100vw',
  priority,
}: PhotoSlotProps) {
  return (
    <figure className={`photo-slot photo-slot--${shape}`}>
      <Image
        alt={alt}
        className="photo-slot__image"
        fill
        priority={priority}
        sizes={sizes}
        src={src}
      />
    </figure>
  );
}
