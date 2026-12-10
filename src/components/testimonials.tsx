import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";

export function TestimonialsStrip() {
  return (
    <section className="testimonials-strip plane plane-paper" aria-labelledby="testimonials-title">
      <div className="container">
        <p className="eyebrow">CASOS REALES</p>
        <h2 id="testimonials-title">Resultados que hablan por sí solos.</h2>
        <div className="testimonials-grid">
          {services
            .filter((s) => s.testimonial)
            .map((s) => (
              <article key={s.slug} className="testimonial-card">
                <blockquote>
                  <p>&ldquo;{s.testimonial!.quote}&rdquo;</p>
                  <footer>
                    <cite>{s.testimonial!.author}</cite>
                    <span className="testimonial-metric">{s.testimonial!.metric}</span>
                  </footer>
                </blockquote>
                <Link href={`/${s.slug}/`} className="testimonial-link">
                  Ver caso completo: {s.name}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}