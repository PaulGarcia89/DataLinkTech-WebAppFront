import styles from "@/styles/service-art.module.css";

type Props={theme:string;scenario:number;step:number};
export function ServiceArt({theme,scenario,step}:Props){
 if(theme==="software"||theme==="web") return <div className={styles.interfaceStage} aria-hidden="true"><div className={`${styles.window} ${theme==="web"&&scenario===1?styles.tablet:""} ${(theme==="web"&&scenario===2)||(theme==="software"&&scenario===1)?styles.phone:""}`}><div className={styles.bar}><i/><i/><i/></div><div className={styles.interfaceBody}><div className={styles.sidebar}><i/><i/><i/></div><div className={styles.interfaceContent}><span/><b/><div><i/><i/><i/></div><small/><small/></div></div></div><div className={styles.deviceShadow}/></div>;
 if(theme==="automation") return <div className={styles.automation} aria-hidden="true">{Array.from({length:5},(_,i)=><div key={i} className={i===step?styles.active:""}><span>0{i+1}</span><i/>{i<4&&<b>→</b>}</div>)}</div>;
 if(theme==="network") return <div className={styles.network} aria-hidden="true"><div className={styles.root}>WAN</div><div className={styles.trunk}/><div className={styles.switch}>NETWORK</div><div className={styles.branches}><i/><i/><i/></div><div className={styles.terminals}><span>SERVER</span><span>Wi-Fi</span><span>LAN</span></div></div>;
 if(theme==="security") return <div className={styles.floorplan} aria-hidden="true"><div className={styles.roomA}>01</div><div className={styles.roomB}>02</div><div className={styles.roomC}>03</div><span className={styles.sensorA}>◉</span><span className={styles.sensorB}>◉</span><span className={styles.access}>↗</span></div>;
 if(theme==="support") return <div className={styles.support} aria-hidden="true">{Array.from({length:5},(_,i)=><div key={i} className={step===i?styles.active:""}><span>0{i+1}</span><i/>{i<4&&<b>—</b>}</div>)}</div>;
 if(theme==="marketing") return <div className={styles.funnel} aria-hidden="true"><div>01</div><div>02</div><div>03</div><div>04</div><div>05</div></div>;
 if(theme==="vision") return <div className={styles.vision} aria-hidden="true"><div className={styles.visionFrame}><i/><i/><i/><div className={styles.detection}/><span>VISUAL / 01</span></div><div className={styles.visionTrack}><i/><i/><i/><i/></div></div>;
 return null;
}
