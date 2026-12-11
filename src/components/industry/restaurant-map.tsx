"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { restaurantZones } from "@/lib/restaurant-zones";
import styles from "@/styles/industry-experience.module.css";
export function RestaurantMap(){const [active,setActive]=useState(0);const zone=restaurantZones[active];return <section className={styles.mapSection} aria-labelledby="restaurant-map-title"><div className={styles.wrap}><div className={styles.mapHeading}><p className={styles.kicker}>EL RESTAURANTE CONECTADO / 01 — 07</p><div><h2 id="restaurant-map-title">Tu local, área por área.</h2><p>Selecciona una zona para explorar qué tecnologías pueden apoyar su operación.</p></div></div><div className={styles.mapGrid}>
 <div className={styles.plan} aria-label="Plano conceptual de restaurante"><div className={styles.planHeader}><span>PLANO CONCEPTUAL / NO ES UN LOCAL REAL</span><span>DATA / LINK</span></div><div className={styles.rooms} role="group" aria-label="Áreas del restaurante">{restaurantZones.map((item,i)=><button key={item.id} type="button" data-zone={item.id} aria-pressed={active===i} onClick={()=>setActive(i)}><span>0{i+1}</span><b>{item.name}</b><ArrowUpRight size={15} aria-hidden="true"/></button>)}</div><p className={styles.planNote}>Esquema ilustrativo · Selecciona una zona</p></div>
 <div className={styles.zoneDetail} aria-live="polite"><span className={styles.kicker}>0{active+1} / {zone.name}</span><h3>{zone.title}</h3><p>{zone.description}</p><div className={styles.zoneLinks}><span>SERVICIO PROFESIONAL</span><Link href={zone.href}>{zone.service} <ArrowUpRight size={16} aria-hidden="true"/></Link><span>ÁREA DE SOFTWARE A CONSULTAR</span><Link href="/plataforma/">{zone.product} <ArrowUpRight size={16} aria-hidden="true"/></Link></div><small>Disponibilidad y alcance del software sujetos a validación. La compatibilidad de POS se evalúa por separado.</small></div>
 </div></div></section>}
