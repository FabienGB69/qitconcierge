import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

type MontelimarCalloutProps = {
  context: "blog" | "pricing" | "method";
};

const MontelimarCallout = ({ context }: MontelimarCalloutProps) => {
  const { isFR } = useLanguage();

  const content = isFR
    ? {
        blog: {
          title: "Un logement à louer à Montélimar ?",
          description:
            "Retrouvez notre accompagnement pour les locations courte durée à Montélimar : annonces, tarification dynamique, accueil des voyageurs et coordination sur place.",
          link: "Découvrir la conciergerie Airbnb à Montélimar",
        },
        pricing: {
          title: "Le même tarif transparent à Montélimar",
          description:
            "À Montélimar, notre commission est de 25 % TTC sur les revenus locatifs générés, sans abonnement. Découvrez aussi les spécificités du marché local et les services inclus.",
          link: "Voir les services de conciergerie à Montélimar",
        },
        method: {
          title: "Une méthode adaptée au marché de Montélimar",
          description:
            "Entre déplacements professionnels en semaine et séjours loisirs, Montélimar demande un réglage précis des prix et du calendrier. Notre méthode s'appuie sur PriceLabs et une coordination locale.",
          link: "Découvrir notre accompagnement à Montélimar",
        },
      }
    : {
        blog: {
          title: "Renting out a property in Montélimar?",
          description:
            "Explore our support for short-term rentals in Montélimar: listings, dynamic pricing, guest welcome and local coordination.",
          link: "Explore our Airbnb concierge service in Montélimar",
        },
        pricing: {
          title: "The same transparent pricing in Montélimar",
          description:
            "In Montélimar, our commission is 25% incl. tax on rental revenue generated, with no subscription. Learn more about the local market and included services.",
          link: "View our concierge services in Montélimar",
        },
        method: {
          title: "A method tailored to the Montélimar market",
          description:
            "Weekday business trips and leisure stays call for precise price and calendar settings in Montélimar. Our method combines PriceLabs with local coordination.",
          link: "Discover our local support in Montélimar",
        },
      };

  const copy = content[context];
  const headingId = `montelimar-${context}-title`;

  return (
    <aside
      aria-labelledby={headingId}
      className="rounded-2xl border border-border bg-qit-beige/40 p-6 md:p-8"
    >
      <div className="flex items-start gap-4">
        <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-qit-coral/10 text-qit-coral">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 id={headingId} className="font-serif text-2xl md:text-3xl text-qit-purple leading-tight mb-3">
            {copy.title}
          </h2>
          <p className="text-sm md:text-base text-qit-purple/70 leading-relaxed mb-5 max-w-3xl">
            {copy.description}
          </p>
          <Link
            to="/conciergerie-airbnb-montelimar"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-qit-coral-deep hover:text-qit-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qit-coral focus-visible:ring-offset-2 rounded-sm"
          >
            {copy.link}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default MontelimarCallout;
