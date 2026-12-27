import Image from "next/image";

type GardenPhoto = { id: string; imagePath: string; altText: string; crop: string; showCropPrefix?: boolean };

export function DusunGardenCarousel({
  dusunName,
  photos,
}: {
  dusunName: string;
  photos: GardenPhoto[];
}) {
  if (photos.length === 0) {
    return (
      <div className="flex aspect-[4/3] min-w-[86%] items-center justify-center rounded-xl border border-dashed border-[#b8c9b9] bg-[#e8ede4] px-5 text-center sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(33.333%-0.67rem)]">
        <p className="text-sm font-medium text-[#54775b]">Foto kebun Dusun {dusunName} akan ditambahkan di sini.</p>
      </div>
    );
  }

  return (
    <div>
      <div
        role="region"
        aria-label={`Galeri kebun Dusun ${dusunName}`}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [scrollbar-width:thin]"
      >
        {photos.map((photo) => (
          <figure
            key={photo.id}
            className="min-w-[86%] snap-start overflow-hidden rounded-xl border border-[#dce5dc] bg-white sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(33.333%-0.67rem)]"
          >
            <div className="relative aspect-[4/3] bg-sage">
              <Image
                src={photo.imagePath}
                alt={photo.altText}
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
                unoptimized
              />
            </div>
            <figcaption className="px-4 py-3 text-sm font-semibold text-[#204b34]">
              {photo.showCropPrefix === false ? photo.crop : `Tanaman: ${photo.crop}`}
            </figcaption>
          </figure>
        ))}
      </div>
      {photos.length > 2 && (
        <p className="mt-2 text-xs text-muted">Geser ke samping untuk melihat foto kebun Dusun {dusunName} lainnya.</p>
      )}
    </div>
  );
}
