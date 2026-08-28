import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllServiceItems,
  getServiceGroupByItemSlug,
  getServiceItemBySlug,
} from "@/data/services";
import { company } from "@/data/company";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllServiceItems().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getServiceItemBySlug(slug);
  if (!item) return { title: "Hizmet" };
  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getServiceItemBySlug(slug);
  if (!item) notFound();

  const group = getServiceGroupByItemSlug(slug);
  const siblings = group?.items.filter((i) => i.slug !== slug) ?? [];
  const allItems = getAllServiceItems();

  return (
    <div>
      <section className="relative h-[56vh] min-h-[400px] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/55 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 pt-28 md:px-8">
          <Link
            href="/hizmetler"
            className="text-xs uppercase tracking-[0.2em] text-gold-soft hover:text-gold"
          >
            ← Tüm Hizmetler
          </Link>
          {group && (
            <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-steel">
              {group.shortTitle}
            </p>
          )}
          <h1 className="font-display mt-3 max-w-4xl text-4xl leading-tight text-white md:text-6xl">
            {item.title}
          </h1>
          <p className="mt-5 max-w-2xl text-sm text-white/80 md:text-base">{item.summary}</p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Hizmet Detayı</p>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">{item.description}</p>

            <ul className="mt-10 space-y-4">
              {item.highlights.map((point) => (
                <li
                  key={point}
                  className="border-l border-gold/60 pl-4 text-sm uppercase tracking-[0.12em] text-foreground/90"
                >
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-12 flex flex-wrap gap-4">
              <Link
                href="/iletisim"
                className="inline-flex border border-gold bg-gold px-6 py-3 text-xs uppercase tracking-[0.18em] text-black transition hover:bg-gold-soft"
              >
                Teklif Alın
              </Link>
              <div className="flex flex-wrap gap-3">
                {company.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="inline-flex border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.18em] text-foreground transition hover:border-gold hover:text-gold"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <aside className="border border-white/10 bg-surface p-7 md:p-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Aynı Grup</p>
            <ul className="mt-5 space-y-3">
              {siblings.length > 0 ? (
                siblings.map((sib) => (
                  <li key={sib.slug}>
                    <Link
                      href={`/hizmetler/${sib.slug}`}
                      className="block border-b border-white/10 pb-3 text-sm text-foreground/85 transition hover:text-gold"
                    >
                      {sib.title} →
                    </Link>
                  </li>
                ))
              ) : (
                <li className="text-sm text-muted">Bu gruptaki diğer hizmetler yakında.</li>
              )}
            </ul>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-steel">İletişim</p>
              <p className="mt-3 font-display text-2xl text-gold-soft">{company.owner}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
                {company.ownerTitle}
              </p>
              <a href={company.emailHref} className="mt-2 block text-sm text-muted hover:text-gold">
                {company.email}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-white/10 bg-surface px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Diğer Hizmetler</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allItems
              .filter((i) => i.slug !== slug)
              .slice(0, 6)
              .map((other) => (
                <Link
                  key={other.slug}
                  href={`/hizmetler/${other.slug}`}
                  className="group overflow-hidden border border-white/10 transition hover:border-gold/35"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={other.image}
                      alt={other.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <p className="absolute inset-x-0 bottom-0 p-4 text-sm text-white">{other.title}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
