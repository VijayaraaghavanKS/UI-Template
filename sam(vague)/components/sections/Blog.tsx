"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/Reveal";
import type { ClinicContent } from "@/lib/content";

export function Blog({ clinic }: { clinic: ClinicContent }) {
  return (
    <section id="blog" className="py-24 md:py-32">
      <Container>
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">11 / From the clinic</p>
            <h2 className="display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] tracking-tight">
              Short reads,
              <br />
              <span className="display-italic text-[var(--signal)]">
                written by dentists.
              </span>
            </h2>
          </div>
          <div className="flex items-end justify-between lg:max-w-md">
            <p className="text-[1.02rem] leading-relaxed text-[var(--ink-2)]">
              No SEO listicles. Each post is written by a dentist who treats the topic weekly, edited for length, signed by the author.
            </p>
            <a
              href="#"
              className="mono inline-flex flex-none items-center gap-1.5 text-[0.78rem] uppercase tracking-[0.12em] text-[var(--ink)] hover:text-[var(--signal)]"
            >
              All articles <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>

        <div className="grid gap-0 border-t border-l border-[var(--line)] md:grid-cols-3">
          {clinic.blog.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <a
                href={`#blog-${post.slug}`}
                className="group flex h-full flex-col border-r border-b border-[var(--line)] bg-[var(--paper-tile)] transition-colors hover:bg-[var(--canvas)]"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width:768px) 30vw, 90vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between">
                    <p className="mono text-[0.7rem] uppercase tracking-[0.14em] text-[var(--ink-mute)]">
                      {String(i + 1).padStart(2, "0")} · {post.minutes} min read
                    </p>
                    <ArrowUpRight
                      size={14}
                      className="text-[var(--ink-mute)] transition-all duration-200 group-hover:text-[var(--ink)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                  <h3 className="display mt-4 text-[1.4rem] leading-[1.1] tracking-tight">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-[var(--ink-mute)]">
                    {post.excerpt}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
