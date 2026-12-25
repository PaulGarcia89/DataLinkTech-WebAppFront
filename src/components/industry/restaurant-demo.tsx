"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardList, MessageCircle, RotateCcw } from "lucide-react";
import { trackDemo } from "@/i18n/demo-events";
import styles from "@/styles/restaurant-demo.module.css";

type Scenario = "mesa" | "pedido";

const stories = {
  mesa: {
    customer: "Hola, ¿puedo reservar una mesa para el sábado?",
    question: "¡Hola! Claro, ¿para cuántas personas y a qué hora?",
    answer: "Para 4 personas, a las 7:00 p. m.",
    response: "Gracias. Compartiré los detalles con el equipo para revisar la disponibilidad.",
    title: "Solicitud de mesa",
    detail: "Sábado · 7:00 p. m. · 4 personas",
  },
  pedido: {
    customer: "Hola, quiero organizar un pedido semanal de almuerzos.",
    question: "¡Hola! ¿Cuántos almuerzos necesitas y para qué días?",
    answer: "12 almuerzos, de lunes a viernes.",
    response: "Perfecto. Compartiré el pedido con el equipo para que revise los detalles.",
    title: "Pedido semanal",
    detail: "12 almuerzos · lunes a viernes",
  },
};

export function RestaurantDemo() {
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [step, setStep] = useState(0);
  const story = scenario ? stories[scenario] : null;
  const nextButton = useRef<HTMLButtonElement>(null);
  const firstChoice = useRef<HTMLButtonElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);

  useEffect(() => {
    if (!interacted.current) return;
    if (step === 0) firstChoice.current?.focus();
    else if (step < 3) nextButton.current?.focus();
    else summary.current?.focus();
  }, [step]);

  function start(next: Scenario) {
    interacted.current = true;
    setScenario(next);
    setStep(1);
    trackDemo("demo_started");
  }
  function advance() {
    if (step === 2) trackDemo("demo_completed");
    setStep(step + 1);
  }
  function reset() { setScenario(null); setStep(0); }

  return <section id="demo-restaurante" className="plane plane-paper plane-grid" aria-labelledby="restaurant-demo-title">
    <span className="plane-index">DEMOSTRACIÓN</span>
    <div className={`container ${styles.wrap}`}>
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}>UNA CONVERSACIÓN, MÁS CLARIDAD</p><h2 id="restaurant-demo-title">De un mensaje a una solicitud organizada.</h2></div>
        <p>Explora cómo podría funcionar un asistente para tu restaurante, desde una consulta hasta la información que revisa el equipo.</p>
      </div>
      <p className={styles.disclaimer}>Demostración interactiva con datos ficticios. No envía mensajes, no guarda las respuestas y no crea reservas ni pedidos reales.</p>
      <div className={styles.shell}>
        <div className={styles.conversation}>
          <div className={styles.chatHeader}><span className={styles.icon}><MessageCircle size={21} aria-hidden="true" /></span><div><strong>Conversación de ejemplo</strong><small>WhatsApp · simulación</small></div></div>
          <div className={styles.chatBody}>
            {!story ? <div className={styles.welcome}><p className={styles.kicker}>ELIGE UN RECORRIDO</p><h3>¿Qué necesita el cliente?</h3><p>Prueba uno de los dos ejemplos. No tienes que escribir datos personales.</p></div> : <div className={styles.messages} aria-live="polite" aria-atomic="false">
              <div className={`${styles.bubble} ${styles.customer}`}><span>Cliente ficticio</span><p>{story.customer}</p></div>
              <div className={`${styles.bubble} ${styles.assistant}`}><span>Asistente · ejemplo</span><p>{story.question}</p></div>
              {step >= 2 && <div className={`${styles.bubble} ${styles.customer}`}><span>Cliente ficticio</span><p>{story.answer}</p></div>}
              {step >= 3 && <div className={`${styles.bubble} ${styles.assistant}`}><span>Asistente · ejemplo</span><p>{story.response}</p></div>}
            </div>}
            {!story ? <div className={styles.choices}><button ref={firstChoice} type="button" onClick={() => start("mesa")}><CalendarDays size={20} aria-hidden="true" /><span>Reserva de mesa</span><ArrowRight size={17} aria-hidden="true" /></button><button type="button" onClick={() => start("pedido")}><ClipboardList size={20} aria-hidden="true" /><span>Pedido semanal</span><ArrowRight size={17} aria-hidden="true" /></button></div> : <div className={styles.controls}>
              {step === 1 && <button ref={nextButton} type="button" onClick={advance}>Enviar respuesta de ejemplo <ArrowRight size={17} aria-hidden="true" /></button>}
              {step === 2 && <button ref={nextButton} type="button" onClick={advance}>Ver información organizada <ArrowRight size={17} aria-hidden="true" /></button>}
              <button type="button" className={styles.reset} onClick={reset}><RotateCcw size={16} aria-hidden="true" /> Probar otro recorrido</button>
            </div>}
          </div>
        </div>
        <div className={styles.business}>
          <div className={styles.businessTop}><span>VISTA DEL NEGOCIO</span><ClipboardList size={20} aria-hidden="true" /></div>
          <h3>Información lista para revisar.</h3>
          {story && step >= 3 ? <div ref={summary} tabIndex={-1} className={styles.record} aria-live="polite"><span>DATOS DE EJEMPLO</span><h4>{story.title}</h4><p>{story.detail}</p><small>Pendiente de revisión por el equipo</small></div> : <div className={styles.empty}><span>01 / SOLICITUD</span><p>Completa la conversación para ver el resumen de ejemplo.</p></div>}
          <ul className={styles.benefits}><li>Menos consultas repetitivas</li><li>Pedidos organizados</li><li>Más tiempo para atender clientes</li></ul>
          {story && step >= 3 && <Link className={styles.cta} href={{ pathname: "/contacto/", query: { service: "ia-y-automatizacion" } }} onClick={() => trackDemo("demo_cta_clicked")}>Quiero una solución para mi negocio <ArrowRight size={18} aria-hidden="true" /></Link>}
          <p className={styles.note}>La implementación y las integraciones se definen según las necesidades de cada negocio.</p>
        </div>
      </div>
    </div>
  </section>;
}
