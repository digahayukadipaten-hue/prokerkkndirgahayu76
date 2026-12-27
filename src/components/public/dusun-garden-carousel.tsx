export function DusunGardenCarousel({ dusuns }: { dusuns: { slug: string; name: string }[] }) {
  return (
    <div>
      <div
        role="region"
        aria-label="Tempat foto kebun setiap dusun"
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [scrollbar-width:thin]"
      >
        {dusuns.map((dusun) => (
          <div
            key={dusun.slug}
            className="flex aspect-[4/3] min-w-[86%] snap-start items-center justify-center rounded-xl border border-dashed border-[#b8c9b9] bg-[#e8ede4] px-5 text-center sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(33.333%-0.67rem)]"
          >
            <p className="text-sm font-medium text-[#54775b]">Foto kebun {dusun.name} akan ditambahkan di sini</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-[#718076]">Geser ke samping untuk melihat dokumentasi lainnya.</p>
    </div>
  );
}
