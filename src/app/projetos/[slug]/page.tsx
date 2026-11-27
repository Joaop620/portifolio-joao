import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, projects, testimonials } from "@/data/profile";
import { BASE, SITE } from "@/lib";
import { Footer } from "@/components/Sections";

const cases = projects.filter((p) => p.case);
const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function generateStaticParams() {
  return cases.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = cases.find((x) => x.slug === slug);
  if (!p?.case) return {};
  const title = `${p.title}, um projeto de ${profile.short}`;
  return {
    title,
    description: p.case.lead,
    alternates: { canonical: `/projetos/${p.slug}/` },
    openGraph: {
      title,
      description: p.case.lead,
      type: "article",
      locale: "pt_BR",
      url: `${SITE}/projetos/${p.slug}/`,
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = cases.findIndex((x) => x.slug === slug);
  const p = cases[i];
  if (!p?.case) notFound();
  const c = p.case;
  const next = cases[(i + 1) % cases.length];
  const quote = testimonials.find((t) => t.project === p.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: c.lead,
    dateCreated: p.year,
    url: p.live ?? p.repo,
    image: p.image ? `${SITE}${p.image}` : undefined,
    creator: { "@type": "Person", name: profile.name, url: SITE },
    keywords: p.stack.join(", "),
    ...(quote && { review: { "@type": "Review", reviewBody: quote.quote, author: { "@type": "Organization", name: quote.author } } }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:px-8">
          <Link href="/" className="text-sm font-medium tracking-tight">
            {profile.short}
          </Link>
          <Link href="/#projetos" className="text-sm text-muted transition-colors hover:text-fg">
            Todos os projetos
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 pt-28 pb-24 sm:px-8 md:pt-36">
        <p className="text-sm text-muted">
          {p.type}, {p.year}
        </p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.6rem,7vw,6rem)] leading-[0.92] font-medium tracking-[-0.045em]">{p.title}</h1>
        <p className="mt-8 max-w-2xl text-xl leading-snug text-muted sm:text-2xl">{c.lead}</p>

        <dl className="mt-12 grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-3">
          {p.live && (
            <div>
              <dt className="text-dim">Site</dt>
              <dd className="mt-1">
                <a href={p.live} target="_blank" rel="noreferrer" className="underline decoration-signal underline-offset-4 hover:text-signal">
                  {host(p.live)}
                </a>
              </dd>
            </div>
          )}
          <div>
            <dt className="text-dim">Tecnologias</dt>
            <dd className="mt-1">{p.stack.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-dim">Código</dt>
            <dd className="mt-1">
              <a href={p.repo} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-4 hover:decoration-fg">
                {host(p.repo)}
              </a>
            </dd>
          </div>
        </dl>

        <div className="mt-20 grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="lg:order-1">
            <section>
              <h2 className="text-2xl font-medium tracking-[-0.02em]">Contexto</h2>
              <p className="mt-5 leading-relaxed text-muted">{c.context}</p>
            </section>

            <section className="mt-16">
              <h2 className="text-2xl font-medium tracking-[-0.02em]">O que eu fiz</h2>
              <ol className="mt-6">
                {c.did.map((d, n) => (
                  <li key={n} className="grid grid-cols-[2rem_1fr] gap-2 border-t border-line py-5 leading-relaxed">
                    <span className="font-mono text-sm text-dim">{String(n + 1).padStart(2, "0")}</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-16">
              <h2 className="text-2xl font-medium tracking-[-0.02em]">Resultado</h2>
              <ul className="mt-5 space-y-3 leading-relaxed text-muted">
                {c.outcome.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </section>

            {quote && (
              <figure className="mt-16 border-t border-line pt-10">
                <blockquote className="text-2xl leading-snug tracking-[-0.015em]">
                  <span className="text-signal">“</span>
                  {quote.quote}
                  <span className="text-signal">”</span>
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="text-fg">{quote.author}</span>
                  <span className="text-muted">, {quote.role}</span>
                </figcaption>
              </figure>
            )}
          </div>
          <div className="lg:order-2">
            <div className="lg:sticky lg:top-24">
              {p.image && (
                <figure>
                  <div data-lenis-prevent className="max-h-[75vh] overflow-y-auto border border-line lg:max-h-[calc(100dvh-9rem)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${BASE}${p.image}`} alt={`Página do site ${p.title}`} className="block w-full" loading="eager" />
                  </div>
                  <figcaption className="mt-3 text-sm text-dim">
                    Página inicial{p.live ? ` de ${host(p.live)}` : ""}. Role dentro da imagem para ver mais.
                  </figcaption>
                </figure>
              )}
            </div>
          </div>

        </div>

        <div className="mt-28 grid gap-6 border-t border-line pt-10 sm:grid-cols-2 sm:items-end">
          <div>
            <p className="text-sm text-dim">Próximo projeto</p>
            <Link href={`/projetos/${next.slug}/`} className="mt-2 inline-block text-3xl font-medium tracking-[-0.03em] transition-colors hover:text-signal sm:text-4xl">
              {next.title} →
            </Link>
          </div>
          <Link href="/#contato" className="w-fit bg-fg px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-signal sm:justify-self-end">
            Quero um projeto assim
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
