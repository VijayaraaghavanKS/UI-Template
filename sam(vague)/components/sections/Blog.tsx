"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent } from "@/lib/content";

export function Blog({ clinic }: { clinic: ClinicContent }) {
  return (
    <section id="blog" className="bg-white/60 py-24 md:py-32">
      <Container>
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[var(--brand-primary)]">
              From the clinic
            </p>
            <h2 className="font-serif text-4xl leading-[1.05] md:text-5xl">
              Honest, short reads.
            </h2>
          </div>
          <a href="#" className="text-sm font-medium underline-offset-4 hover:underline">
            All articles →
          </a>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {clinic.blog.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <a
                href={`#blog-${post.slug}`}
                className="group block overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-soft)]"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width:768px) 30vw, 90vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-[var(--ink-muted)]">{post.minutes} min read</p>
                  <h3 className="mt-2 font-serif text-xl">
                    <span className="bg-gradient-to-r from-current to-current bg-[length:0_1px] bg-no-repeat bg-left-bottom transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                      {post.title}
                    </span>
                  </h3>
                  <p className="mt-2 text-sm text-[var(--ink-muted)]">{post.excerpt}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
