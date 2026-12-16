"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { enabledPlatformModules } from "@/lib/platform-enabled";
import styles from "@/styles/platform-configurator.module.css";

export function PlatformConfigurator() {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (option: string) => setSelected(current => current.includes(option) ? current.filter(item => item !== option) : [...current, option]);
  const indexes = enabledPlatformModules.flatMap((item, index) => selected.includes(item) ? [index] : []);

  return <section className={styles.section} id="propuesta" aria-labelledby="proposal-heading">
    <div className={styles.layout}>
      <div className={styles.intro}><p className={styles.eyebrow}>TU PROPUESTA</p><h2 id="proposal-heading">Elige las áreas que quieres conocer.</h2><p>Selecciona las necesidades de tu empresa y solicita una demostración del software. Revisaremos contigo las opciones y su disponibilidad.</p></div>
      <div className={styles.panel}>
        <fieldset className={styles.options}><legend>Áreas de interés</legend>{enabledPlatformModules.map(option => <label key={option} className={styles.option}><input type="checkbox" checked={selected.includes(option)} onChange={() => toggle(option)} /><span>{option}</span></label>)}</fieldset>
        <div className={styles.action}><p aria-live="polite">{selected.length === 0 ? "Selecciona al menos un área para preparar tu solicitud." : "Tu selección se incluirá en el mensaje."}</p>{selected.length > 0 ? <Link href={{pathname:"/contacto/",query:{service:"demo-saas",modules:indexes.join(",")}}}>Solicitar demostración y propuesta <ArrowUpRight size={17} aria-hidden="true" /></Link> : <button type="button" disabled>Solicitar demostración y propuesta <ArrowUpRight size={17} aria-hidden="true" /></button>}<small>Continuarás al formulario de contacto con tu selección.</small></div>
      </div>
    </div>
  </section>;
}
