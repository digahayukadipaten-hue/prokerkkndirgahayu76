import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sprout, Users } from "lucide-react";
import { PageHeader, SectionHeading, EmptyState } from "@/components/public/page-elements";
import { DusunGardenCarousel } from "@/components/public/dusun-garden-carousel";
import { getPublishedAgricultureGallery, getPublishedDusuns, getPublishedOfficials, getPublishedPotentials } from "@/services/public-content";

const gardenPhotosByDusun: Record<string, { crop: string; file: string }[]> = {
  palumbungan: [
    { crop: "Jagung", file: "palumbungan jagung (1).png" },
    { crop: "Kacang tanah", file: "palumbungan kacang tanah (1).png" },
    { crop: "Singkong", file: "palumbungan singkong (1).png" },
    { crop: "Kacang tanah dan jagung", file: "palumbungan kacang tanah dan jagung (1).png" },
  ],
  trowek: [
    { crop: "Jagung", file: "trowek jagung (1).jpg" },
    { crop: "Jagung", file: "trowek jagung (2).jpg" },
    { crop: "Padi", file: "trowek padi (1).jpg" },
    { crop: "Padi", file: "trowek padi (2).jpg" },
  ],
  gebrong: [
    { crop: "Jagung", file: "gekbrong jagung (1).jpeg" },
    { crop: "Kapol", file: "gekbrong kapol (1).jpeg" },
    { crop: "Kopi", file: "gekbrong kopi (1).JPG" },
    { crop: "Padi", file: "gekbrong padi (1).jpeg" },
  ],
  cilongkeang: [
    { crop: "Cabai", file: "cilongkeang cabai (1).jpeg" },
    { crop: "Cabai", file: "cilongkeang cabai (2).jpeg" },
    { crop: "Cabai", file: "cilongkeang cabai (3).jpeg" },
    { crop: "Post-Cabai dipanen", file: "cilongkeang post-cabai diangkut (4).jpeg" },
  ],
  cipeusing: [
    { crop: "Jagung", file: "cipeusing jagung (1).jpeg" },
    { crop: "Jagung", file: "cipeusing jagung (2).jpeg" },
  ],
  cijotang: [
    { crop: "Cabai", file: "cijotang cabai (1).JPG" },
    { crop: "Buncis", file: "cijotang buncis (1).JPG" },
    { crop: "Kopi", file: "cijotang kopi (1).JPG" },
    { crop: "Kopi", file: "cijotang kopi (2).JPG" },
  ],
};

export const metadata: Metadata = { title: "Potensi Desa", description: "Informasi pertanian dan potensi kelompok tani Desa Dirgahayu." };
export default async function PertanianPage() {
  const [potentials, dusuns, officials, gallery] = await Promise.all([
    getPublishedPotentials(),
    getPublishedDusuns(),
    getPublishedOfficials(),
    getPublishedAgricultureGallery(),
  ]);
  const groupLeaders = officials.filter((official) => official.positionTitle === "Ketua Kelompok Tani" && official.dusun);
  return (
    <>
      <PageHeader title="Potensi Desa Dirgahayu" description="Informasi tentang kegiatan pertanian, kelompok tani, dan komoditas Desa Dirgahayu." breadcrumbs={[{ label: "Potensi Desa" }]} />
      <div className="container-page py-12 sm:py-16">
        <section className="mb-16">
          <SectionHeading eyebrow="Kelompok tani" title="Penggerak pertanian dusun" description="Ketua kelompok tani untuk setiap dusun." />
          {groupLeaders.length ? <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{groupLeaders.map((official) => <li key={official.id} className="rounded-2xl border border-border bg-surface p-5 sm:p-6"><span className="flex size-11 items-center justify-center rounded-xl bg-sage text-primary"><Users size={20} aria-hidden="true" /></span><p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-secondary">{official.dusun?.name}</p><h3 className="font-heading mt-1 text-lg font-semibold text-ink">{official.fullName}</h3><p className="mt-1 text-sm text-muted">Ketua Kelompok Tani</p></li>)}</ul> : <EmptyState title="Informasi kelompok tani belum tersedia" description="Data kelompok dan pengurus akan ditambahkan setelah dikonfirmasi." />}
        </section>

        <section className="mb-16">
          <SectionHeading eyebrow="Hasil bumi" title="Hasil tani unggulan per dusun" description="Komoditas yang sudah diinformasikan untuk tiap wilayah. Data dusun lain bisa ditambahkan saat tersedia." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{dusuns.map((dusun, index) => <Link key={dusun.slug} href={`#kebun-${dusun.slug}`} className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-[#9bb59f] hover:bg-[#f7f8f4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-6"><div className="flex items-center justify-between gap-4"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-sage text-primary"><Sprout size={19} aria-hidden="true" /></span><h3 className="font-heading text-base font-semibold text-ink">{dusun.name}</h3></div><span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#dce5dc] text-[#728174] transition-transform group-hover:translate-x-1"><ArrowUpRight size={18} aria-hidden="true" /></span></div>{dusun.featuredCrops.length ? <div className="mt-4 flex flex-wrap gap-2">{dusun.featuredCrops.map((crop) => <span key={crop} className="rounded-full bg-sage px-3 py-1.5 text-xs font-medium text-primary">{crop}</span>)}</div> : <p className="mt-4 text-sm text-muted">Hasil tani unggulan akan ditambahkan setelah informasinya tersedia.</p>}<p className="mt-5 border-t border-[#e7eee6] pt-3 text-xs font-medium text-secondary">Klik untuk melihat galeri kebun dusun ini <span aria-hidden="true">↗</span></p><span className="sr-only">Buka galeri kebun {dusun.name}, bagian {index + 1}</span></Link>)}</div>
          {potentials.length > 0 && <p className="mt-5 text-sm text-muted">Potensi hasil bumi desa: {potentials.map((item) => item.title).join(", ")}.</p>}
        </section>

        <section className="mb-16">
          <SectionHeading eyebrow="Dokumentasi" title="Galeri pertanian dan kelompok tani" description="Dokumentasi Kelompok KKN 76 dengan ketua kelompok tani." />
          {gallery.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{gallery.map((photo) => <figure key={photo.id} tabIndex={0} className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#dce5d8] outline-none focus-visible:ring-4 focus-visible:ring-accent"><Image src={photo.imagePath} alt={photo.altText} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#10291e]/90 via-[#10291e]/15 to-transparent opacity-75 transition-opacity group-hover:opacity-100 group-focus:opacity-100" /><figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-white opacity-90 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100"><span className="mb-2 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">Dusun {photo.dusun}</span><p className="text-sm font-semibold leading-6">{photo.caption}</p></figcaption></figure>)}</div> : <EmptyState title="Foto potensi desa belum ditambahkan" description="Galeri siap menampilkan foto pertanian dan kegiatan kelompok tani setelah dokumentasinya tersedia." icon="question" />}
        </section>

        <section className="mb-16">
          <SectionHeading eyebrow="Dokumentasi kebun" title="Kebun di setiap dusun" description="Ruang dokumentasi untuk memperkenalkan kebun dan hasil pertanian dari setiap dusun." />
          <div className="space-y-10">
            {dusuns.map((dusun) => (
              <section key={dusun.slug} id={`kebun-${dusun.slug}`} className="scroll-mt-24">
                <h3 className="font-heading mb-4 text-xl font-semibold text-[#183d2c]">Kebun {dusun.name}</h3>
                <DusunGardenCarousel
                  dusunName={dusun.name.replace(/^Dusun\s+/i, "")}
                  photos={(gardenPhotosByDusun[dusun.slug] ?? []).map((photo, photoIndex) => ({
                    id: `${dusun.slug}-garden-${photoIndex + 1}`,
                    imagePath: `/images/kebun/${encodeURIComponent(photo.file)}`,
                    altText: `Tanaman ${photo.crop} di kebun ${dusun.name}`,
                    crop: photo.crop,
                    showCropPrefix: photo.file !== "cilongkeang post-cabai diangkut (4).jpeg",
                  }))}
                />
              </section>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}
