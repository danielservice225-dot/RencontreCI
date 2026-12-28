"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const photos = [
  { src: "/ajoute.webp", alt: "Un couple ivoirien partage un moment complice en terrasse" },
  { src: "/con.webp", alt: "Un couple ivoirien se promène main dans la main au bord de la lagune" },
];

const faq = [
  ["Qui peut s’inscrire ?", "Les personnes majeures, à partir de 18 ans."],
  ["Les abonnements se renouvellent-ils seuls ?", "Aucun débit automatique sans votre accord explicite."],
  ["Les inscriptions sont-elles ouvertes ?", "Pas encore. La plateforme est en cours de construction."],
];

export function FAQSection() {
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    setVisible(false);
    const frame = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, [active, reducedMotion]);

  const move = (direction: number) => {
    setActive((current) => (current + direction + photos.length) % photos.length);
  };

  return (
    <section
      id="faq"
      className="mx-auto grid max-w-5xl items-center gap-8 px-5 py-16 sm:gap-10 sm:py-20 md:grid-cols-2"
    >
      <div
        className="relative isolate overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/35 p-2 shadow-[0_24px_70px_rgba(23,20,38,0.16)] backdrop-blur-[16px]"
        role="region"
        aria-roledescription="carrousel"
        aria-label="Photos de rencontres"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-rose/20">
          {photos.map((photo, index) => (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 50vw"
              className={`object-cover transition-opacity duration-700 ease-in-out ${active === index && visible ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDuration: reducedMotion ? "0ms" : "700ms" }}
              aria-hidden={active !== index}
            />
          ))}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-prune/30 via-transparent to-transparent" />
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 sm:inset-x-4 sm:bottom-4">
            <span className="rounded-full border border-white/40 bg-prune/35 px-3 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur-[16px]">
              Rencontre CI
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Afficher la photo précédente"
                className="grid size-10 place-items-center rounded-full border border-white/60 bg-white/30 text-xl text-white shadow-lg backdrop-blur-[16px] transition-colors hover:bg-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span aria-hidden="true">‹</span>
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Afficher la photo suivante"
                className="grid size-10 place-items-center rounded-full border border-white/60 bg-white/30 text-xl text-white shadow-lg backdrop-blur-[16px] transition-colors hover:bg-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-center gap-2 px-3 pb-2 pt-3" aria-label={`Photo ${active + 1} sur ${photos.length}`}>
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Afficher la photo ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all ${active === index ? "w-7 bg-bordeaux" : "w-1.5 bg-bordeaux/30"}`}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-3xl">Questions fréquentes</h2>
        <div className="mt-6">
          {faq.map(([question, answer]) => (
            <details key={question} className="border-b border-bordeaux/10 py-3">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="pt-2">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
