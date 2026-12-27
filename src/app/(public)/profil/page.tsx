import type { Metadata } from "next";
import { PageHeader, LinkCard, SectionHeading } from "@/components/public/page-elements";
import { getPublishedVillageProfile } from "@/services/public-content";

export const metadata: Metadata = {
  title: "Profil Desa",
  description: "Profil Desa Dirgahayu, Kecamatan Kadipaten, Kabupaten Tasikmalaya.",
};

const kaur = [
  { position: "Kaur Keuangan", name: "Rini Suryani" },
  { position: "Kaur Perencanaan", name: "Ida Siti So'idah" },
  { position: "Kaur TU dan Umum", name: "Ina Yasni Lestari" },
];

const kasi = [
  { position: "Kasi Pemerintahan", name: "Dany Somantika" },
  { position: "Kasi Kesejahteraan", name: "Sandhy Budhy Utama" },
  { position: "Kasi Pelayanan", name: "Jajang Taryana" },
];

const kadus = [
  { position: "Kadus Palumbungan", name: "Hendi" },
  { position: "Kadus Trowek", name: "Deni" },
  { position: "Kadus Gekbrong", name: "Ai Nining" },
  { position: "Kadus Cijotang", name: "Annisa Rahayu" },
  { position: "Kadus Cipeusing", name: "Risma" },
  { position: "Kadus Cilongkeang", name: "Yaya Rohana" },
];

export default async function ProfilPage() {
  const profile = await getPublishedVillageProfile();

  const sections = [
    {
      title: "Sejarah Desa",
      eyebrow: "Sejarah",
      description: profile?.history
        ? "Baca sejarah dan asal-usul Desa Dirgahayu."
        : "Sejarah dan asal-usul nama desa belum tersedia untuk ditampilkan.",
      href: "/profil/sejarah",
    },
    {
      title: "Visi & Misi",
      eyebrow: "Arah pembangunan",
      description:
        profile?.vision || profile?.mission.length
          ? "Lihat visi dan misi Pemerintah Desa Dirgahayu."
          : "Visi dan misi akan ditampilkan setelah tersedia dari dokumen resmi.",
      href: "/profil/visi-misi",
    },
    {
      title: "Geografis",
      eyebrow: "Wilayah",
      description:
        profile?.areaHectares || profile?.officeAddress
          ? "Informasi kondisi dan luas wilayah Desa Dirgahayu."
          : "Data geografis belum tersedia untuk ditampilkan.",
      href: "/profil/geografis",
    },
    {
      title: "Demografi",
      eyebrow: "Masyarakat",
      description:
        profile?.populationTotal || profile?.householdsTotal
          ? "Lihat ringkasan demografi desa yang telah dipublikasikan."
          : "Data demografi agregat belum tersedia untuk ditampilkan.",
      href: "/profil/demografi",
    },
  ];

  return (
    <>
      <PageHeader
        title="Profil Desa Dirgahayu"
        description="Informasi tentang sejarah, arah pembangunan, kondisi wilayah, dan masyarakat desa."
        breadcrumbs={[{ label: "Profil Desa" }]}
      />
      <div className="container-page py-12 sm:py-16">
        <SectionHeading
          eyebrow="Mengenal desa"
          title="Informasi profil"
          description="Pilih bagian profil yang ingin Anda ketahui."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {sections.map((section) => (
            <LinkCard key={section.href} {...section} />
          ))}
        </div>

        <section className="mt-16 border-t border-border pt-12">
          <SectionHeading
            eyebrow="Pemerintahan desa"
            title="Aparatur Desa Dirgahayu"
            description="Kenali aparatur yang melayani masyarakat dan menjalankan pemerintahan desa."
          />
          <div className="flex flex-col items-center">
            <article className="w-full max-w-sm overflow-hidden rounded-2xl border border-[#dce5dc] bg-white shadow-[0_14px_36px_rgba(21,63,45,0.09)] sm:flex sm:max-w-xl sm:items-center">
              <div className="relative aspect-[4/3] w-full bg-[#edf2eb] sm:aspect-square sm:w-44 sm:shrink-0">
                <img src="/images/pejabat/asep-budi-wahyudin.jpeg" alt="Asep Budi Wahyudin, Kepala Desa Dirgahayu" className="size-full object-cover object-top" />
              </div>
              <div className="p-5 text-center sm:flex-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-secondary">Kepala Desa</p>
                <h3 className="font-heading mt-1.5 text-xl font-semibold text-[#153f2d]">Asep Budi Wahyudin</h3>
              </div>
            </article>

            <div className="h-8 w-px bg-[#b8c9b9]" aria-hidden="true" />
            <article className="w-full max-w-md rounded-xl border border-[#cbd9cc] bg-[#e8ede4] px-5 py-4 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-secondary">Sekretaris Desa</p>
              <h3 className="font-heading mt-1 text-lg font-semibold text-[#153f2d]">Dewi Rosmawati</h3>
            </article>

            <div className="h-8 w-px bg-[#b8c9b9]" aria-hidden="true" />
            <div className="grid w-full gap-8 lg:grid-cols-2">
              {[{ title: "Kepala Urusan", people: kaur }, { title: "Kepala Seksi", people: kasi }].map((group) => (
                <section key={group.title} className="rounded-2xl border border-[#dce5dc] bg-[#f7f8f4] p-4 sm:p-5">
                  <h3 className="mb-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-secondary">{group.title}</h3>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {group.people.map((person) => (
                      <article key={person.position} className="rounded-xl border border-[#dce5dc] bg-white px-3 py-4 text-center">
                        <p className="text-[10px] font-bold uppercase leading-4 tracking-[0.08em] text-secondary">{person.position}</p>
                        <p className="font-heading mt-2 text-sm font-semibold leading-5 text-[#153f2d]">{person.name}</p>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="h-8 w-px bg-[#b8c9b9]" aria-hidden="true" />
            <section className="w-full rounded-2xl border border-[#dce5dc] bg-[#f7f8f4] p-4 sm:p-5">
              <h3 className="mb-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-secondary">Kepala Dusun</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {kadus.map((person) => (
                  <article key={person.position} className="rounded-xl border border-[#dce5dc] bg-white px-4 py-4 text-center">
                    <p className="text-[10px] font-bold uppercase leading-4 tracking-[0.08em] text-secondary">{person.position}</p>
                    <p className="font-heading mt-2 text-sm font-semibold leading-5 text-[#153f2d]">{person.name}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </>
  );
}
