import Image from "next/image";
import { Hero } from "@/components/hero";
import { Essence } from "@/components/essence";
import { Process } from "@/components/process";
import { AboutSuzellen } from "@/components/about-suzellen";
import { MotionDirector } from "@/components/motion-director";
import { ValuesMarquee } from "@/components/values-marquee";
import { Header } from "@/components/site-interactions";
import { FAQSection } from "@/components/faq-section";
import { ArrowUpRight, InstagramIcon, LeafIcon, Monogram } from "@/components/icons";
import { site, bookingLink } from "@/lib/site";

const consultationLinks = [
  {
    label: "Recife · PE",
    title: "Presencial",
    text: "Atendimento em Recife. Chame no WhatsApp e combine o melhor horário e os detalhes para você.",
    cta: "Agendar em Recife",
    href: bookingLink("presencial"),
    Icon: ArrowUpRight,
  },
  {
    label: "De onde você estiver",
    title: "Online",
    text: "Atendimento online, com a mesma estratégia e individualidade. Tire suas dúvidas e receba informações pelo WhatsApp.",
    cta: "Agendar online",
    href: bookingLink("online"),
    Icon: ArrowUpRight,
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Essence />
        <ValuesMarquee />
        <Process />
        <AboutSuzellen />

        <section className="journey-section" id="primeiro-passo" tabIndex={-1} aria-labelledby="journey-heading">
          <div className="section-shell">
            <div className="section-kicker" data-reveal><span>04 / CONSULTA</span></div>
            <div className="journey-heading">
              <h2 id="journey-heading" data-reveal>Agende sua <em>consulta</em></h2>
              <p data-reveal>Estratégia e individualidade, em Recife e online.</p>
            </div>
            <div className="journey-grid">
              {consultationLinks.map(({ label, title, text, cta, href, Icon }) => (
                <article key={label} data-reveal>
                  <div className="location-top"><span>{label}</span><Icon /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
                    {cta}<ArrowUpRight />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-pause" aria-labelledby="pause-heading">
          <div className="pause-photo">
            <Image src="/images/suzellen-editorial.jpg" alt="Suzellen de conjunto roxo em academia, em ensaio fotográfico" fill sizes="(max-width: 700px) 100vw, 52vw" />
          </div>
          <div className="pause-shade" aria-hidden="true" />
          <div className="pause-copy" data-reveal>
            <LeafIcon />
            <h2 id="pause-heading">Nutrição e movimento,<br /><em>na mesma estratégia.</em></h2>
          </div>
        </section>

        <FAQSection />

        <section className="contact-section" id="contato" tabIndex={-1} aria-labelledby="contact-heading">
          <div className="contact-orbits" aria-hidden="true"><span /><span /><span /></div>
          <div className="section-shell contact-inner" data-reveal>
            <span className="eyebrow">SUZELLEN · NUTRICIONISTA · RECIFE & ONLINE</span>
            <h2 id="contact-heading">Vamos<br /><em>conversar?</em></h2>
            <p>Conte o seu momento e receba informações sobre os atendimentos em Recife e online.</p>
            <a className="button button-light" href={bookingLink()} target="_blank" rel="noopener noreferrer">
              Agendar consulta <span className="button-icon"><ArrowUpRight /></span>
            </a>
            <a className="contact-number" href={site.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> {site.instagramHandle}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="footer-main">
          <a className="brand" href="#inicio">
            <Monogram />
            <span><strong>{site.name}</strong>{" "}<small>{site.profession}</small></span>
          </a>
          <a className="footer-instagram" href={site.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {site.instagramHandle} <ArrowUpRight />
          </a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">SUZELLEN</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#inicio">VOLTAR AO TOPO ↑</a>
        </div>
      </footer>

      <a className="floating-cta" href={bookingLink()} target="_blank" rel="noopener noreferrer" aria-label="Agendar consulta com Suzellen pelo WhatsApp">
        <ArrowUpRight /><span>Vamos conversar</span>
      </a>
      <MotionDirector />
    </>
  );
}
