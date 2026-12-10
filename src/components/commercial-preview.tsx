import Link from "next/link";
import {
  ArrowUpRight,
  MessageCircle,
  Headphones,
  CalendarCheck,
  ClipboardList,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
export function CommercialPreview() {
  const steps = [
    { label: "Consulta", icon: MessageCircle },
    { label: "Asistente", icon: Headphones },
    { label: "Evaluación o cita", icon: CalendarCheck },
    { label: "Seguimiento comercial", icon: ClipboardList },
  ];
  return (
    <Reveal variant="fade-up">
      <section className="commercial-preview plane">
        <div className="container">
          <p className="eyebrow">DE LA CONSULTA AL SEGUIMIENTO</p>
          <div className="commercial-preview-grid">
            <Reveal variant="fade-left" delay={100}>
              <div>
                <h2>De la primera consulta al seguimiento.</h2>
                <p>
                  Explora un ejemplo de asistente y un panel comercial conectado con
                  el siguiente paso de cada consulta.
                </p>
                <Link
                  className="btn btn-signal"
                  href="/ia-y-automatizacion/#commercial-demo"
                >
                  Ver demostraciones interactivas
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            <Reveal variant="fade-right" delay={200}>
              <div>
                <ol className="reveal-group commercial-flow">
                  {steps.map(({ label, icon: Icon }, i) => (
                    <Reveal key={label} variant="fade-up" delay={i * 80}>
                      <li>
                        <span className="commercial-step-icon">
                          <Icon size={22} aria-hidden="true" />
                        </span>
                        <span className="commercial-step-label">
                          <small>0{i + 1}</small>
                          {label}
                        </span>
                        {i < 3 && <ArrowRight size={16} aria-hidden="true" />}
                      </li>
                    </Reveal>
                  ))}
                </ol>
                <p className="commercial-disclaimer">Ejemplo ilustrativo</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
