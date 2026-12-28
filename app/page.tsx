import Image from "next/image";
import { Button } from "@/components/Button";
import { FAQSection } from "@/components/FAQSection";

const atouts = [
  {
    number: "01",
    title: "Des profils contrôlés",
    description:
      "La vérification du téléphone et des photos est prévue. Chaque badge indiquera le contrôle réellement effectué.",
  },
  {
    number: "02",
    title: "Votre discrétion",
    description:
      "Votre position exacte restera privée. Vous pourrez masquer votre profil ou bloquer un membre.",
  },
  {
    number: "03",
    title: "La sécurité gratuite",
    description:
      "Bloquer, signaler et supprimer son compte ne sera jamais payant.",
  },
];

const passes = [
  { name: "Pass 24 heures", price: "500 FCFA", detail: "Pour découvrir l'expérience" },
  { name: "Pass 7 jours", price: "2 000 FCFA", detail: "Pour prendre le temps" },
  { name: "Pass 30 jours", price: "5 000 FCFA", detail: "Pour avancer à votre rythme" },
];

const footerLinks = [
  ["/about", "À propos"],
  ["/how-it-works", "Fonctionnement"],
  ["/safety", "Sécurité"],
  ["/contact", "Contact"],
  ["/terms", "Conditions"],
  ["/privacy", "Confidentialité"],
];

export default function Home() {
  return (
    <>
      <header className="home-header">
        <nav className="home-nav" aria-label="Navigation principale">
          <a href="/" aria-label="Rencontre CI — accueil" className="home-brand">
            <Image
              src="/icon-192.png"
              alt=""
              width={44}
              height={44}
              priority
              className="home-brand-mark"
            />
            <span>RENCONTRE <b>CI</b></span>
          </a>

          <div className="home-nav-links">
            <a href="#confiance">Notre engagement</a>
            <a href="#tarifs">Tarifs</a>
            <a href="#faq">FAQ</a>
          </div>

          <a href="/login" className="home-nav-login">Se connecter</a>
        </nav>

        <div className="home-hero">
          <div className="home-hero-copy">
            <p className="home-eyebrow"><span /> RENCONTRES SÉRIEUSES EN CÔTE D’IVOIRE</p>
            <h1>Et si la prochaine belle histoire commençait <em>ici&nbsp;?</em></h1>
            <p className="home-hero-lead">
              Un espace de rencontre pensé pour celles et ceux qui souhaitent faire connaissance
              avec sincérité, respect et discrétion.
            </p>
            <div className="home-hero-actions">
              <Button href="/register" variant="gold">Créer mon compte</Button>
              <a href="#confiance" className="home-text-link">Découvrir notre engagement <span aria-hidden="true">↗</span></a>
            </div>
            <p className="home-hero-note">Une plateforme réservée aux personnes majeures (18 ans et plus).</p>
          </div>

          <div className="home-hero-visual">
            <div className="home-image-frame">
              <Image
                src="/con.png"
                alt="Deux personnes partageant un moment complice"
                width={1344}
                height={756}
                priority
                sizes="(max-width: 800px) 100vw, 48vw"
                className="home-hero-image"
              />
            </div>
            <div className="home-image-caption">
              <span className="home-caption-mark" aria-hidden="true">R</span>
              <span><strong>Rencontre CI</strong><small>La rencontre, avec intention.</small></span>
            </div>
            <span className="home-visual-orbit home-visual-orbit-one" aria-hidden="true" />
            <span className="home-visual-orbit home-visual-orbit-two" aria-hidden="true" />
          </div>
        </div>
        <div className="home-header-bottom" aria-hidden="true" />
      </header>

      <main>
        <section id="confiance" className="home-trust-section">
          <div className="home-section-heading">
            <p className="home-kicker">NOS PRINCIPES</p>
            <h2>Une rencontre commence par la confiance.</h2>
            <p>Les bases d’une expérience respectueuse, claire et attentive à votre tranquillité.</p>
          </div>
          <div className="home-trust-grid">
            {atouts.map((item) => (
              <article className="home-trust-card" key={item.number}>
                <span className="home-card-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="tarifs" className="home-pricing-section">
          <div className="home-pricing-inner">
            <div className="home-section-heading home-pricing-heading">
              <p className="home-kicker">DES TARIFS LISIBLES</p>
              <h2>Choisissez votre rythme.</h2>
              <p>Les formules envisagées pour accéder aux options premium de Rencontre CI.</p>
            </div>
            <div className="home-pricing-grid">
              {passes.map((pass, index) => (
                <article className={`home-price-card ${index === 1 ? "home-price-card-featured" : ""}`} key={pass.name}>
                  <p className="home-price-period">{pass.name}</p>
                  <p className="home-price-value">{pass.price}</p>
                  <p className="home-price-detail">{pass.detail}</p>
                  <span className="home-price-status">Formule prévue</span>
                </article>
              ))}
            </div>
            <p className="home-pricing-footnote">Les tarifs seront confirmés avant l’ouverture des abonnements. Aucun renouvellement automatique sans accord explicite.</p>
          </div>
        </section>

        <FAQSection />
      </main>

      <footer className="home-footer">
        <div className="home-footer-inner">
          <a href="/" className="home-footer-brand">RENCONTRE <b>CI</b></a>
          <p>Des rencontres authentiques, en toute confiance.</p>
          <nav aria-label="Liens de pied de page" className="home-footer-links">
            {footerLinks.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            <a href="/login">Se connecter</a>
          </nav>
          <div className="home-footer-bottom">
            <span>© {new Date().getFullYear()} Rencontre CI</span>
            <span>Côte d’Ivoire · Réservé aux 18 ans et plus</span>
          </div>
        </div>
      </footer>
    </>
  );
}
