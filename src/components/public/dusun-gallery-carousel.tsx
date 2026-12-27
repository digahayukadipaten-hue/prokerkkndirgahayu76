import Image from "next/image";
import { Images } from "lucide-react";

type GalleryPhoto = {
  id: string;
  imagePath: string;
  altText: string;
  caption: string | null;
};

export function DusunGalleryCarousel({
  dusunName,
  photos,
  showSwipeHint = true,
}: {
  dusunName: string;
  photos: GalleryPhoto[];
  showSwipeHint?: boolean;
}) {
  if (photos.length === 0) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-border bg-sage">
          <div className="flex flex-col items-center gap-4 px-6 text-center text-secondary">
            <span className="flex size-16 items-center justify-center rounded-full border border-secondary/20 bg-surface/70">
              <Images size={28} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <p className="max-w-xs text-sm font-medium leading-6">
              Foto galeri Dusun {dusunName} akan ditambahkan setelah tersedia.
            </p>
          </div>
        </div>
        <p className="mt-3 text-center text-xs font-medium text-muted">0 foto</p>
      </div>
    );
  }

  return (
    <div>
      <div
        role="region"
        aria-label={`Galeri Dusun ${dusunName}`}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [scrollbar-width:thin]"
      >
        {photos.map((photo, index) => (
          <figure
            key={photo.id}
            className="relative aspect-[4/3] min-w-[86%] snap-start overflow-hidden rounded-xl bg-sage sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(33.333%-0.67rem)]"
          >
            <Image
              src={photo.imagePath}
              alt={photo.altText}
              fill
              sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              unoptimized
              priority={index === 0}
            />
          </figure>
        ))}
      </div>
      {showSwipeHint && <p className="mt-2 text-xs text-muted">Geser ke samping untuk melihat foto lainnya.</p>}
    </div>
  );
}
