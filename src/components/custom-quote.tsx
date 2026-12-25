import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CustomQuote({ service }: { service?: string }) {
  return <section className="plane plane-paper plane-tight" aria-labelledby="custom-quote-title">
    <div className="container-narrow">
      <p className="eyebrow">TU PROYECTO</p>
      <h2 id="custom-quote-title">Cotización personalizada</h2>
      <p>El alcance se define según las necesidades de tu negocio. Comenzamos con una evaluación tecnológica gratuita de 30 minutos.</p>
      <Link className="btn btn-primary" href={{ pathname: "/contacto/", ...(service ? { query: { service } } : {}) }}>Solicitar evaluación tecnológica gratuita <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </div>
  </section>;
}
