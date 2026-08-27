import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projeler",
  description: "Manolya Apartmanı, Bahçelievler Apartmanı ve Güngören Apartmanı.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Projeler"
            title="Tamamlanan güncel yapılar"
            description="Tamamlanan konut projelerimizi inceleyebilirsiniz. Manolya, Bahçelievler ve Güngören apartmanları için fotoğraf ve drone videosu yayında."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projeler/${project.slug}`}
                className="group overflow-hidden border border-white/10 bg-surface transition hover:border-gold/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.2em] text-gold-soft">
                    {project.status}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-steel">
                    {project.location}
                  </p>
                  <h2 className="font-display mt-2 text-2xl text-foreground group-hover:text-gold-soft">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
                  <span className="mt-5 inline-flex text-xs uppercase tracking-[0.18em] text-gold">
                    Detaylı İncele →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
