import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n';
import duellumIcon from '../assets/apps/duellum.png';
import rosterProIcon from '../assets/apps/rosterpro.png';
import tcgTraderIcon from '../assets/apps/tcgtrader.png';

// Owner and contact registered in the app stores (used by the app privacy and support pages)
export const appOwner = {
  name: 'Álvaro Morales González',
  email: 'morales_rivas@hotmail.com',
};

export interface App {
  name: string;
  icon: ImageMetadata;
  tagline: Localized;
  description: Localized;
  status: Localized;
  platforms: string[];
  stack: string[];
  website?: string;
  appStore?: string;
  playStore?: string;
  privacy?: string;
  support?: string;
}

export const apps: App[] = [
  {
    name: 'RosterPro',
    icon: rosterProIcon,
    tagline: {
      en: 'Team manager for sports coaches',
      es: 'Gestión de equipos para entrenadores',
      de: 'Teammanager für Trainer',
    },
    description: {
      en: 'Coaches manage their teams and players, record matches live with per-player stats and turn them into a season leaderboard.',
      es: 'Los entrenadores gestionan sus equipos y jugadores, registran los partidos en directo con estadísticas por jugador y las convierten en una clasificación de temporada.',
      de: 'Trainer verwalten ihre Teams und Spieler, erfassen Spiele live mit Statistiken pro Spieler und machen daraus eine Saisonrangliste.',
    },
    status: {
      en: 'Available on the App Store and Google Play',
      es: 'Disponible en App Store y Google Play',
      de: 'Im App Store und bei Google Play erhältlich',
    },
    platforms: ['iOS', 'Android', 'Web'],
    stack: ['Flutter', 'Supabase', 'Riverpod', 'Stripe'],
    appStore: 'https://apps.apple.com/at/app/rosterpro/id6811548276',
    playStore: 'https://play.google.com/store/apps/details?id=com.almogon.teamtrack',
  },
  {
    name: 'Duellum',
    icon: duellumIcon,
    tagline: {
      en: 'Learn German or Spanish and compete with your group',
      es: 'Aprender alemán o español compitiendo en grupo',
      de: 'Deutsch oder Spanisch lernen, im Duell mit deiner Gruppe',
    },
    description: {
      en: 'Short lessons from A1 to B1 with eight exercise types, including listening and speaking, plus a weekly XP Duel in private groups of up to 10. Free, works offline and syncs when back online.',
      es: 'Lecciones cortas de A1 a B1 con ocho tipos de ejercicio, incluidos escuchar y hablar, y un Duelo semanal de XP en grupos privados de hasta 10 personas. Gratis, funciona sin conexión y se sincroniza al volver.',
      de: 'Kurze Lektionen von A1 bis B1 mit acht Übungstypen, darunter Hören und Sprechen, und ein wöchentliches XP-Duell in privaten Gruppen mit bis zu 10 Personen. Kostenlos, funktioniert offline und synchronisiert sich danach.',
    },
    status: { en: 'Available on the App Store', es: 'Disponible en App Store', de: 'Im App Store erhältlich' },
    // Add 'Android' and the Google Play link once it is published there.
    platforms: ['iOS'],
    stack: ['Flutter', 'Supabase', 'Riverpod'],
    appStore: 'https://apps.apple.com/app/id6824610655',
    privacy: '/apps/duellum/privacy/',
    support: '/apps/duellum/support/',
  },
  {
    name: 'TCG Trader',
    icon: tcgTraderIcon,
    tagline: {
      en: 'Balanced Pokémon card trades',
      es: 'Intercambios equilibrados de cartas Pokémon',
      de: 'Faire Tauschgeschäfte mit Pokémon-Karten',
    },
    description: {
      en: 'Search Pokémon cards across every set, compare their lowest Near Mint price on Cardmarket by card language and put together trades where both sides get the same value.',
      es: 'Busca cartas Pokémon de cualquier colección, compara su precio Near Mint más bajo en Cardmarket según el idioma de la carta y arma intercambios en los que ambas partes reciben el mismo valor.',
      de: 'Pokémon-Karten aus allen Sets suchen, den niedrigsten Near-Mint-Preis auf Cardmarket je nach Kartensprache vergleichen und Tauschgeschäfte zusammenstellen, bei denen beide Seiten den gleichen Wert erhalten.',
    },
    status: { en: 'Available on the web', es: 'Disponible en la web', de: 'Im Web verfügbar' },
    platforms: ['Web'],
    stack: ['React', 'TypeScript', 'Vite', 'Vercel'],
    website: '/tcg-trader/',
  },
];
