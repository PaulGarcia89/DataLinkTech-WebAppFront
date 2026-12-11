"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Boxes, Check, ChevronDown, CircleHelp, Network, Workflow, X } from "lucide-react";

type Palette = "graphite" | "carbon" | "midnight";
type TypeSet = "editorial" | "geometric" | "system";
const palettes: { id: Palette; label: string; detail: string }[] = [
  { id: "graphite", label: "A · Graphite & Cobalt", detail: "Precisión digital" },
  { id: "carbon", label: "B · Carbon & Copper", detail: "Solidez cálida" },
  { id: "midnight", label: "C · Midnight & Steel", detail: "Ingeniería serena" },
];
const types: { id: TypeSet; label: string; detail: string }[] = [
  { id: "editorial", label: "01 · Editorial", detail: "Poppins / Montserrat" },
  { id: "geometric", label: "02 · Geométrica", detail: "Montserrat / sistema" },
  { id: "system", label: "03 · Técnica", detail: "Sistema / monoespaciada" },
];

function Label({ children }: { children: ReactNode }) { return <span className="dl-label">{children}</span>; }
function SectionHead({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return <div className="dl-section-head"><Label>{index}</Label><div><h2>{title}</h2><p>{children}</p></div></div>;
}
function Button({ children, variant = "primary", onClick, disabled = false }: { children: ReactNode; variant?: "primary" | "secondary" | "text"; onClick?: () => void; disabled?: boolean }) {
  return <button type="button" className={`dl-button dl-button--${variant}`} onClick={onClick} disabled={disabled}>{children}</button>;
}
function ServiceCard({ n, title, description, icon }: { n: string; title: string; description: string; icon: ReactNode }) {
  return <article className="dl-service"><div className="dl-service-top"><span>{n}</span>{icon}</div><h3>{title}</h3><p>{description}</p><span className="dl-inline">Alcance orientativo <ArrowRight size={17} aria-hidden="true" /></span></article>;
}
function Diagram() {
  return <figure className="dl-diagram"><figcaption><Label>DIAGRAMA / 01</Label><span>Del proceso a la información</span></figcaption><div className="dl-flow"><div><Workflow aria-hidden="true"/><strong>Operación</strong><small>Procesos y equipos</small></div><span className="dl-connector" aria-hidden="true">→</span><div><Network aria-hidden="true"/><strong>Conexión</strong><small>Datos y sistemas</small></div><span className="dl-connector" aria-hidden="true">→</span><div><Boxes aria-hidden="true"/><strong>Información</strong><small>Visibilidad operativa</small></div></div><p>Esquema conceptual de un flujo tecnológico; el alcance se define para cada proyecto.</p></figure>;
}
function ProductPreview({ selected }: { selected: number }) {
  const examples = [
    { name: "Reclutamiento", stage: "Proceso de selección", labels: ["Vacante", "Candidatura", "Entrevista"] },
    { name: "Personal", stage: "Información del equipo", labels: ["Perfil", "Documentos", "Historial"] },
    { name: "Capacitación", stage: "Recorrido de aprendizaje", labels: ["Contenido", "Asignación", "Seguimiento"] },
  ];
  const example = examples[selected];
  return <div className="dl-interface"><div className="dl-interface-bar"><span className="dl-dot"/><span>DataLink / {example.name}</span><span>Vista conceptual</span></div><div className="dl-interface-inner"><aside aria-hidden="true"><span>DL.</span><i/><i/><i/></aside><div className="dl-interface-main"><Label>VISTA CONCEPTUAL · SIN DATOS REALES</Label><h3>{example.stage}</h3><p>Una forma de organizar la información de trabajo.</p><div className="dl-stages">{example.labels.map((item, i) => <div key={item}><span>0{i + 1}</span><strong>{item}</strong><div className="dl-placeholder" aria-hidden="true"/><div className="dl-placeholder short" aria-hidden="true"/></div>)}</div></div></div></div>;
}

export function DesignLab() {
  const [palette, setPalette] = useState<Palette>("graphite");
  const [typeSet, setTypeSet] = useState<TypeSet>("system");
  const [tab, setTab] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function moveTab(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? 2 : (index + (event.key === "ArrowRight" ? 1 : 2)) % 3;
    setTab(next); tabs.current[next]?.focus();
  }
  return <div className="dl-root" data-palette={palette} data-type={typeSet}>
    <a className="dl-skip" href="#muestras">Ir al contenido</a>
    <header className="dl-top"><div className="dl-wrap dl-top-inner"><a className="dl-wordmark" href="#inicio" aria-label="DataLink Design Lab, inicio">DATALINK<span> / DESIGN LAB</span></a><Link href="/design-lab/hero/">Explorar propuestas del hero ↗</Link><a href="#controles">Comparar propuestas <ArrowDownRight size={16} aria-hidden="true"/></a></div></header>
    <main id="inicio">
      <section className="dl-intro dl-wrap"><div><Label>IDENTIDAD DIGITAL / 2026</Label><h1>La tecnología,<br/><em>con claridad.</em></h1><p>Un lenguaje visual para conectar ingeniería, software y los retos reales de cada negocio.</p><a className="dl-button dl-button--primary" href="#muestras">Explorar el sistema <ArrowDownRight size={18} aria-hidden="true"/></a></div><div className="dl-intro-note"><span>01 — 03</span><p>Tres direcciones.<br/>Una misma ambición.</p><div className="dl-mark" aria-hidden="true"><i/><i/><i/><i/></div><small>Laboratorio conceptual<br/>No es el sitio de producción</small></div></section>
      <section className="dl-controls" id="controles"><div className="dl-wrap dl-control-grid"><div><Label>01 / COLOR</Label><h2>Elige una dirección.</h2><p>Compara superficies, contraste y acciones en todo el laboratorio.</p><fieldset><legend>Propuesta cromática</legend>{palettes.map(p => <label className="dl-choice" key={p.id}><input type="radio" name="palette" value={p.id} checked={palette === p.id} onChange={() => setPalette(p.id)}/><span><strong>{p.label}</strong><small>{p.detail}</small></span></label>)}</fieldset></div><div><Label>02 / TIPOGRAFÍA</Label><h2>Elige una voz.</h2><p>Combinaciones disponibles localmente, sin solicitudes a fuentes externas.</p><fieldset><legend>Combinación tipográfica</legend>{types.map(t => <label className="dl-choice" key={t.id}><input type="radio" name="type" value={t.id} checked={typeSet === t.id} onChange={() => setTypeSet(t.id)}/><span><strong>{t.label}</strong><small>{t.detail}</small></span></label>)}</fieldset></div></div></section>
      <div id="muestras"><section className="dl-wrap dl-section"><SectionHead index="01 / FUNDAMENTOS" title="Un sistema, muchas formas de explicar.">Color, tipografía y estructura para narrar problemas distintos con una voz coherente.</SectionHead><div className="dl-swatches"><div><i className="sw-bg"/><strong>Fondo</strong><small>Base editorial</small></div><div><i className="sw-surface"/><strong>Superficie</strong><small>Contenido</small></div><div><i className="sw-dark"/><strong>Plano oscuro</strong><small>Contraste</small></div><div><i className="sw-accent"/><strong>Acción</strong><small>Énfasis funcional</small></div><div><i className="sw-border"/><strong>Divisor</strong><small>Estructura</small></div></div><div className="dl-type-sample"><div><Label>TIPOGRAFÍA / DISPLAY</Label><h3>De una necesidad<br/>a un sistema claro.</h3></div><div><Label>LECTURA / CUERPO</Label><p>Diseñamos software, infraestructura y automatización para conectar las herramientas con las personas que las utilizan.</p><span className="dl-mono">SISTEMA 01 / DATOS · CONEXIÓN · OPERACIÓN</span></div></div></section>
      <section className="dl-dark"><div className="dl-wrap dl-section"><SectionHead index="02 / LENGUAJE GRÁFICO" title="La conexión se puede explicar.">Los diagramas representan relaciones y decisiones; cada línea debe tener un propósito.</SectionHead><Diagram/></div></section>
      <section className="dl-wrap dl-section"><SectionHead index="03 / SERVICIOS" title="Capacidades que trabajan juntas.">Distintos retos requieren distintas formas de presentar la solución.</SectionHead><div className="dl-services"><ServiceCard n="01 / SOFTWARE" title="Software a medida" description="Herramientas adaptadas a los procesos y necesidades de tu empresa." icon={<Boxes size={23} aria-hidden="true"/>}/><ServiceCard n="02 / AUTOMATIZACIÓN" title="IA y automatización" description="Conecta información y tareas para apoyar el trabajo de tu equipo." icon={<Workflow size={23} aria-hidden="true"/>}/><ServiceCard n="03 / INFRAESTRUCTURA" title="Redes y conectividad" description="Una base tecnológica para mantener equipos y sistemas conectados." icon={<Network size={23} aria-hidden="true"/>}/></div></section>
      <section className="dl-product"><div className="dl-wrap dl-section dl-product-grid"><div><Label>04 / PRODUCTO DE SOFTWARE</Label><h2>Una plataforma.<br/>Varias formas de organizar el trabajo.</h2><p>Una muestra visual de cómo presentar los módulos de gestión empresarial. Las funciones y su disponibilidad requieren validación.</p><div className="dl-tabs" role="tablist" aria-label="Ejemplos de módulos">{["Reclutamiento", "Personal", "Capacitación"].map((name,i)=><button key={name} ref={el => { tabs.current[i]=el; }} role="tab" id={`tab-${i}`} aria-controls="product-panel" aria-selected={tab===i} tabIndex={tab===i?0:-1} onClick={()=>setTab(i)} onKeyDown={e=>moveTab(e,i)}>{name}</button>)}</div></div><div role="tabpanel" id="product-panel" aria-labelledby={`tab-${tab}`}><ProductPreview selected={tab}/></div></div></section>
      <section className="dl-wrap dl-section"><SectionHead index="05 / COMPONENTES" title="Diseñados para actuar con claridad.">Estados y patrones iniciales para construir experiencias coherentes y accesibles.</SectionHead><div className="dl-component-grid"><div className="dl-panel"><Label>ACCIONES</Label><h3>Botones y enlaces</h3><div className="dl-button-row"><Button onClick={()=>dialog.current?.showModal()}>Acción principal <ArrowRight size={17} aria-hidden="true"/></Button><Button variant="secondary" onClick={()=>dialog.current?.showModal()}>Acción secundaria</Button><Button variant="text" onClick={()=>dialog.current?.showModal()}>Enlace de texto <ArrowRight size={17} aria-hidden="true"/></Button><Button disabled>No disponible</Button></div><p>Los botones de muestra abren un diálogo local; no envían información.</p></div><div className="dl-panel"><Label>FORMULARIO / MUESTRA</Label><h3>Datos esenciales</h3><form onSubmit={e=>e.preventDefault()}><label>Nombre<input placeholder="Tu nombre" autoComplete="name"/></label><label>¿Qué te interesa?<select defaultValue=""><option value="" disabled>Selecciona una opción</option><option>Servicios tecnológicos</option><option>Software de gestión</option></select></label><p className="dl-helper">Ejemplo visual: este formulario no envía datos.</p></form></div><div className="dl-panel"><Label>ESTADOS Y AYUDA</Label><h3>Información en contexto</h3><span className="dl-status"><Check size={15} aria-hidden="true"/> Disponible para explorar</span><details className="dl-help"><summary><CircleHelp size={17} aria-hidden="true"/> ¿Qué es esta muestra?</summary><p>Una representación conceptual para comparar componentes, sin conexión con el SaaS.</p></details><details className="dl-accordion"><summary>¿Cómo se define el alcance? <ChevronDown size={18} aria-hidden="true"/></summary><p>El alcance se acuerda según las necesidades de cada proyecto.</p></details></div><article className="dl-panel dl-product-card"><Label>PRODUCTO / MUESTRA</Label><h3>Gestión empresarial</h3><p>Una presentación modular para explorar capacidades sujetas a validación.</p><div className="dl-media" role="img" aria-label="Contenedor conceptual para imagen o video de producto"><span>ESPACIO PARA IMAGEN O VIDEO</span><small>Contenido visual autorizado · formato 16:9</small></div><span className="dl-inline">Presentación conceptual <ArrowRight size={17} aria-hidden="true"/></span></article><article className="dl-editorial"><div className="dl-editorial-art"><Network size={52} strokeWidth={1} aria-hidden="true"/><span>DATOS / SISTEMAS / PERSONAS</span></div><div><Label>TARJETA EDITORIAL</Label><h3>Conectar antes de automatizar.</h3><p>Una mirada al recorrido entre herramientas, equipos e información.</p><span className="dl-inline">Ejemplo editorial <ArrowRight size={17} aria-hidden="true"/></span></div></article></div></section>
      <section className="dl-wrap dl-section dl-closing"><div><Label>PRÓXIMO PASO / SELECCIÓN</Label><h2>Una dirección visual<br/>se construye en conjunto.</h2><p>Elige una propuesta de color y una voz tipográfica para orientar la siguiente fase.</p></div><Button onClick={()=>dialog.current?.showModal()}>Ver nota del laboratorio <ArrowRight size={17} aria-hidden="true"/></Button></section></div>
    </main><footer className="dl-footer"><div className="dl-wrap"><strong>DATALINK / DESIGN LAB</strong><span>Exploración local · Fase 02</span></div></footer>
    <dialog ref={dialog} className="dl-dialog" aria-labelledby="dialog-title"><div><button className="dl-dialog-close" type="button" onClick={()=>dialog.current?.close()} aria-label="Cerrar"><X size={20}/></button><Label>NOTA DEL LABORATORIO</Label><h2 id="dialog-title">Una muestra, no una promesa.</h2><p>Los componentes y la interfaz SaaS son conceptuales. Las capacidades definitivas se confirmarán con el equipo de producto.</p><Button onClick={()=>dialog.current?.close()}>Entendido</Button></div></dialog>
  </div>;
}
