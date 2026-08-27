import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Proje" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="pt-20">
      <section className="relative h-[55vh] min-h-[360px] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 md:px-8">
          <Link
            href="/projeler"
            className="text-xs uppercase tracking-[0.2em] text-gold-soft hover:text-gold"
          >
            ← Tüm Projeler
          </Link>
          <p className="mt-4 text-xs uppercase tracking-[0.22em] text-steel">
            {project.location} · {project.status}
          </p>
          <h1 className="font-display mt-3 text-4xl text-white md:text-6xl">{project.title}</h1>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Proje Özeti</p>
            <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
              {project.description}
            </p>
            <p className="mt-6 text-sm text-steel">
              Gerçek fotoğraf ve video materyalleri yakında eklenecektir.
            </p>
          </div>
          <aside className="border border-line bg-surface p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-gold">Bilgi</p>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-steel">Konum</dt>
                <dd className="mt-1 text-foreground">{project.location}</dd>
              </div>
              <div>
                <dt className="text-steel">Durum</dt>
                <dd className="mt-1 text-foreground">{project.status}</dd>
              </div>
            </dl>
            <Link
              href="/iletisim"
              className="mt-8 inline-flex border border-gold px-5 py-3 text-xs uppercase tracking-[0.18em] text-gold transition hover:bg-gold hover:text-black"
            >
              Benzer Proje İçin Yazın
            </Link>
          </aside>
        </div>

        <div className="mx-auto mt-14 grid max-w-7xl gap-4 md:grid-cols-2">
          {project.gallery.map((src) => (
            <div key={src} className="relative aspect-[16/10] overflow-hidden border border-white/10">
              <Image src={src} alt={`${project.title} görsel`} fill className="object-cover" sizes="50vw" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
