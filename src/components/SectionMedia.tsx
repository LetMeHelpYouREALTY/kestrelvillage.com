import Image from 'next/image';

type SectionMediaProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function SectionMedia({
  src,
  alt,
  className = '',
  priority = false,
}: SectionMediaProps) {
  return (
    <div className={`relative aspect-[16/10] overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
        priority={priority}
      />
    </div>
  );
}
