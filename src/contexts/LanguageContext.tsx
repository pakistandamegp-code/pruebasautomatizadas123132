import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

interface Translations {
  [key: string]: {
    es: string;
    en: string;
  };
}

const translations: Translations = {
  // Header
  home: { es: 'Inicio', en: 'Home' },
  services: { es: 'Servicios de Instagram', en: 'Instagram Services' },
  giveaways: { es: 'Contenido Privado', en: 'Private Content' },
  community: { es: 'Comunidad', en: 'Community' },
  
  // New Year Message
  newYearTitle: { es: 'Feliz Año Nuevo 2026', en: 'Happy New Year 2026' },
  newYearMessage: { es: 'Les deseamos un próspero año nuevo lleno de éxitos', en: 'We wish you a prosperous new year full of success' },
  
  // Hero
  heroTitle: { es: 'Servicios Digitales Premium', en: 'Premium Digital Services' },
  heroSubtitle: { es: 'Crece en Instagram de forma segura con garantía de por vida', en: 'Grow on Instagram safely with lifetime guarantee' },
  lifetimeGuarantee: { es: 'Garantía de Por Vida', en: 'Lifetime Guarantee' },
  viewServices: { es: 'Ver Servicios', en: 'View Services' },
  joinCommunity: { es: 'Comunidad', en: 'Community' },
  
  // Services Page
  servicesTitle: { es: 'Nuestros Servicios', en: 'Our Services' },
  servicesSubtitle: { es: 'Elige el servicio que necesitas', en: 'Choose the service you need' },
  viewPrices: { es: 'Ver precios', en: 'View prices' },
  
  // Service Types
  followers: { es: 'Seguidores', en: 'Followers' },
  followersDesc: { es: 'Aumenta tus seguidores de forma segura y estable', en: 'Grow your followers safely and steadily' },
  likes: { es: 'Likes', en: 'Likes' },
  likesDesc: { es: 'Incrementa la popularidad de tus publicaciones', en: 'Boost the popularity of your posts' },
  comments: { es: 'Comentarios', en: 'Comments' },
  commentsDesc: { es: 'Impulsa la interacción en tus posts', en: 'Boost interaction on your posts' },
  reposts: { es: 'Reposts', en: 'Reposts' },
  repostsDesc: { es: 'Aumenta la visibilidad con reposts', en: 'Increase visibility with reposts' },
  shares: { es: 'Shares', en: 'Shares' },
  sharesDesc: { es: 'Comparte tus publicaciones a más audiencia', en: 'Share your posts to more audience' },
  storyViews: { es: 'Vistas Story', en: 'Story Views' },
  storyViewsDesc: { es: 'Aumenta las vistas de tus historias', en: 'Increase your story views' },
  storyLikes: { es: 'Likes Historias', en: 'Story Likes' },
  storyLikesDesc: { es: 'Aumenta la interacción en tus historias', en: 'Boost interaction on your stories' },
  reelViews: { es: 'Vistas Reels', en: 'Reel Views' },
  reelViewsDesc: { es: 'Aumenta la visibilidad de tus reels', en: 'Increase your reels visibility' },
  saves: { es: 'Guardados', en: 'Saves' },
  savesDesc: { es: 'Aumenta los guardados en tus publicaciones', en: 'Increase saves on your posts' },
  liveViews: { es: 'Vistas en Vivo', en: 'Live Views' },
  liveViewsDesc: { es: 'Espectadores para tus transmisiones en vivo', en: 'Viewers for your live streams' },
  
  // Pricing
  bestSeller: { es: 'TOP', en: 'TOP' },
  popular: { es: 'POPULAR', en: 'POPULAR' },
  premium: { es: 'PREMIUM', en: 'PREMIUM' },
  
  // Payment
  payWithBinance: { es: 'Pagar con Binance', en: 'Pay with Binance' },
  
  // Testimonials
  testimonialsTitle: { es: 'Clientes Satisfechos', en: 'Happy Customers' },
  
  // Community Page
  communityTitle: { es: 'Nuestra Comunidad', en: 'Our Community' },
  communitySubtitle: { es: 'Únete a nuestros canales de Telegram', en: 'Join our Telegram channels' },
  linksUpdated: { es: 'Links siempre actualizados si borran los grupos', en: 'Links always updated if groups are deleted' },
  mainChannel: { es: 'Canal Principal', en: 'Main Channel' },
  freeAccounts: { es: 'Cuentas Gratis', en: 'Free Accounts' },
  offersAndBins: { es: 'Ofertas exclusivas y bins', en: 'Exclusive offers and bins' },
  freeContent: { es: 'Contenido premium gratis', en: 'Free premium content' },
  join: { es: 'Unirse', en: 'Join' },
  
  // Footer
  footerText: { es: 'Cuentas Free', en: 'Cuentas Free' },
  allRights: { es: 'Todos los derechos reservados', en: 'All rights reserved' },
  
  // Settings
  settings: { es: 'Configuración', en: 'Settings' },
  darkMode: { es: 'Modo oscuro', en: 'Dark mode' },
  language: { es: 'Idioma', en: 'Language' },
  spanish: { es: 'Español', en: 'Spanish' },
  english: { es: 'Inglés', en: 'English' },
  showFloatingButton: { es: 'Botón flotante', en: 'Floating button' },
  appearance: { es: 'Apariencia', en: 'Appearance' },
  
  // Last update
  lastUpdated: { es: 'Última actualización', en: 'Last updated' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('es');
  
  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
