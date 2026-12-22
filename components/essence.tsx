import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Estratégia e individualidade", detail: "Seu objetivo é individual, e sua alimentação também precisa ser: estratégia pensada para a sua realidade, sem dieta pronta.", Icon: LeafIcon },
  { title: "Antropometria", detail: "Avaliação antropométrica como parte do acompanhamento, para entender o seu momento com critério.", Icon: MotionIcon },
  { title: "Sem extremismo", detail: "Liberdade nas escolhas do dia a dia, sem restrição ou extremismo: história, cultura, rotina e afeto fazem parte do cuidado.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Estratégia,<br /><em>sem extremismo.</em></h2>
          <p className={styles.note} data-reveal>Com a Suzellen, o cuidado parte de quem você é: não existe cuidado de verdade ignorando tudo aquilo que faz parte da sua história.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
