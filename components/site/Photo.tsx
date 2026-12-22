import Image from 'next/image'
import { photos, type Photo as PhotoData, type PhotoName } from '@/lib/photos'

/** Slot labels are for us while we collect photos. The live site never shows them. */
const showLabels = process.env.VERCEL_ENV !== 'production'

/**
 * A cropped photograph. The caller sets the shape with `className`, so a photo
 * can be swapped without anything on the page moving.
 */
export default function Photo({
  name,
  className = '',
  sizes,
  priority = false,
  label = 'top-4 left-4 md:top-6 md:left-6',
}: {
  name: PhotoName
  className?: string
  sizes: string
  priority?: boolean
  label?: string
}) {
  const photo: PhotoData = photos[name]
  return (
    <div className={`relative overflow-hidden bg-bone-lo ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover [object-position:var(--phone)] md:[object-position:var(--desktop)]"
        style={{ '--phone': photo.focus.phone, '--desktop': photo.focus.desktop } as React.CSSProperties}
      />
      {photo.needs && showLabels && (
        <p className={`absolute max-w-60 rounded bg-bone px-3 py-2 text-sm leading-snug text-ink ${label}`}>
          <span className="block font-semibold">Photo {photo.needs.number} goes here</span>
          {photo.needs.shot}. {photo.needs.frame}.
        </p>
      )}
    </div>
  )
}
