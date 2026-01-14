import { GiChessKnight } from "react-icons/gi";
import { useState } from "react";
import {
  Gift,
  ExternalLink,
  Sparkles,
  CreditCard,
  AlertTriangle,
  Eye,
  Lock,
  Copy,
  Check,
  Tv,
  Crown,
  Globe,
  Play,
  ChevronRight,
  Server,
  GraduationCap,
  Phone,
  Youtube,
  Music,
  Shield,
  Star
} from "lucide-react";

import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { useLanguage } from "../contexts/LanguageContext";
import { toast } from "../hooks/use-toast";


interface InfoItem {
  label: string;
  value: string;
  copyable?: boolean;
}

interface GiveawayItem {
  id: string;
  title: string;
  description: string;
  content: string;
  date: string;
  type: 'offer' | 'bin' | 'tutorial';
  icon:
  | 'canva'
  | 'adobe'
  | 'fubo'
  | 'bin'
  | 'gift'
  | 'disney'
  | 'proxy'
  | 'edu'
  | 'netflix'
  | 'telegram'
  | 'youtube'
  | 'music'
  | 'chess'
  | 'security'
  | 'star'
  | 'play'
  | 'crown'

  color: string;
  badge?: string;
  steps?: string[];
  info?: InfoItem[];
  link?: string;
  sites?: { name: string; url: string }[];
  warning?: string;
  images?: string[];
}

const giveaways: GiveawayItem[] = [
  {
  id: '19',
  title: 'Chess.com Membresías a tu Cuenta',
  description: 'Elige tu plan y paga con Binance',
  content: 'Selecciona el plan de Chess.com que deseas. Todos los pagos se realizan mediante Binance. Después de elegir el plan, serás redirigido a Telegram para completar la compra.',
  date: '2026-01-12',
  type: 'offer',
  icon: 'chess',
  color: 'from-emerald-600 to-green-900',
  badge: 'VENTA',

  info: [
    { label: 'Pago', value: 'Binance (USDT)' },
    { label: 'Oro🪙', value: '1 USDT / 2 meses' },
    { label: 'Platino♛', value: '2 USDT / 2 meses' },
    { label: 'Diamante💎', value: '3 USDT / 2 meses' }
  ]
},
 {
  id: '18',
  title: 'Reality Kings Premium SEPA Bypass',
  description: 'Método de omisión de pagos SEPA para membresía gratuita de 12 meses',
  content: 'Este método aprovecha los retrasos en la verificación de transferencias SEPA utilizando una VPN alemana y datos IBAN generados. La membresía se activa inmediatamente pero el pago falla posteriormente cuando se intenta procesar la transferencia bancaria con datos falsos.',
  date: '2026-01-11',
  type: 'tutorial',
  icon: 'bin',
  color: 'from-amber-700 to-orange-900',
  badge: 'REALITY KINGS',

  info: [
    { label: 'Ahorro', value: '$240 USD/año' },
    { label: 'Requisitos', value: 'VPN Alemania + Generador IBAN' },
    { label: 'Región / IP', value: 'Alemania 🇩🇪' },
    { label: 'Generador IBAN', value: 'http://fakelt.receivefreesms.co.uk/', copyable: true },
    { label: 'Dirección', value: 'Marketstrasse 8, Schotten 63679', copyable: true },
    { label: 'Teléfono', value: '06044xxxx', copyable: true }
  ],

  sites: [
    {
      name: 'Reality Kings',
      url: 'http://realitykings.com'
    }
  ],

  images: [],

  steps: [
    'Conecta VPN a Alemania',
    'Visita Reality Kings y haz clic en "Entrar"',
    'Elige el plan de membresía de 12 meses',
    'Selecciona el método de pago SEPA (transferencia bancaria)',
    'Haz clic en "INICIAR MEMBRESÍA"',
    'Usa la dirección alemana falsa proporcionada',
    'Obtén un IBAN falso del generador recomendado',
    'Pega el IBAN y completa el formulario de pago',
    'Envía el formulario - la membresía se activa inmediatamente'
  ],

  warning: 'Este método funciona aprovechando las demoras en la verificación SEPA. Puede dejar de funcionar si Reality Kings implementa verificación instantánea o endurece sus controles de validación bancaria. Usar información falsa puede violar los términos de servicio.'
},

  {
  id: '17',
  title: 'Bin Canva Pro Free Trial',
  description: 'Acceso a prueba gratuita de Canva Pro con VPN de Bolivia',
  content: 'Este método utiliza un BIN específico y una VPN de Bolivia para registrarse en la prueba gratuita de Canva Pro. Se requiere generar tarjetas virtuales con el BIN proporcionado hasta que una sea aceptada. Mantén la VPN activa durante el registro.',
  date: '2026-01-11',
  type: 'tutorial',
  icon: 'canva',
  color: 'from-blue-600 to-purple-800',
  badge: 'CANVA',

  info: [
    { label: 'BIN', value: '411841000798xxxx', copyable: true },
    {
      label: 'Requisitos',
      value: 'VPN Bolivia + Generador CC',
      copyable: false
    },
    { label: 'Región / IP', value: 'Bolivia 🇧🇴' },
    {
      label: 'Generador recomendado',
      value: 'https://uncoder.eu.org/cc-gen/',
      copyable: true,
    }
  ],

  sites: [
    {
      name: 'Canva Pro',
      url: 'https://www.canva.com/pricing/'
    },
    {
      name: 'Nord VPN (recomendado)',
      url: 'https://nordvpn.com/'
    }
  ],

  images: [],

  steps: [
    'Conéctate a una VPN de Bolivia (gratuita o NordVPN)',
    'Genera una tarjeta virtual usando el BIN proporcionado',
    'Ve al registro de Canva Pro e ingresa los datos de la tarjeta',
    'Si falla, genera una nueva tarjeta y repite el proceso',
    'Espera 5-6 intentos antes de que uno funcione',
    'Mantén la VPN activa durante el registro, luego puedes desactivarla'
  ],

  warning: 'Este método puede requerir múltiples intentos con diferentes tarjetas generadas. Usa cuentas de Gmail nuevas o no usadas anteriormente en Canva para mejores resultados. La disponibilidad puede cambiar sin previo aviso.'
},
  {
  id: '16',
  title: 'Bin YouTube Premium Individual Plan',
  description: 'Plan individual de YouTube Premium con YouTube Music incluido',
  content: 'YouTube Premium elimina anuncios, permite reproducción en segundo plano e incluye acceso completo a YouTube Music. El plan Individual puede contratarse desde la app o el sitio oficial. La disponibilidad, pruebas y precios dependen de la región y la elegibilidad de la cuenta.',
  date: '2026-01-11',
  type: 'offer',
  icon: 'youtube',
  color: 'from-red-600 to-rose-900',
  badge: 'YOUTUBE',

  info: [
    { label: 'BIN', value: '559888039275xxxx', copyable: true },
    {
  label: 'Expiración',
  value: '05/2030',
  copyable: true
},
    { label: 'Región / IP', value: 'Bangladesh 🇧🇩' },
    {
  label: 'Dirección',
  value: 'Mirpur 14, Dhaka 1216',
  copyable: true
}
  ],

  sites: [
    {
      name: 'YouTube Premium',
      url: 'https://www.youtube.com/premium'
    },
    {
      name: 'YouTube Music',
      url: 'https://music.youtube.com'
    }
  ],

  images: [],

  warning: 'La disponibilidad del plan, precios y pruebas gratuitas varían según la región, la IP y la elegibilidad de la cuenta. Verifica siempre la información en los enlaces oficiales.'
},
  {
  id: '15',
  title: 'Chess.com Membership',
  description: 'Membresía premium de Chess.com con funciones avanzadas',
  content: 'Las membresías de Chess.com desbloquean lecciones avanzadas, puzzles ilimitados, análisis de partidas y funciones premium para mejorar tus habilidades de ajedrez. Los planes y pruebas varían según la región y la elegibilidad de la cuenta.',
  date: '2026-01-11',
  type: 'offer',
  icon: 'bin',
  color: 'from-green-700 to-emerald-900',
  badge: 'CHESS',

  info: [
    { label: 'Plataforma', value: 'Chess.com' },
    { label: 'BIN', value: '559888039275xxxx', copyable: true },
    { label: 'Expiración', value: '05/2028' },
    { label: 'Región', value: 'United States 🇺🇸' },
    {
    label: 'Dirección',
    value: '47 W 13th St, New York, NY 10011',
    copyable: true
    },
  ],

  sites: [
    {
      name: 'Official Membership Page',
      url: 'https://www.chess.com/membership'
    }
  ],

  images: [],

  warning: 'La disponibilidad de planes, precios y pruebas puede variar según la región y el tipo de cuenta. Verifica siempre la información directamente en el sitio oficial.'
},
  {
  id: '14',
  title: 'Alternativas de IA cuando se niegan',
  description: 'Herramientas de IA con menos censura y más libertad',
  content: 'Cuando ChatGPT se niega o responde con límites, estas alternativas suelen dar respuestas más directas. No son mágicas, pero en muchos casos funcionan mejor para investigar, analizar o explorar temas que otros modelos evitan.',
  date: '2026-01-11',
  type: 'offer',
  icon: 'gift',
  color: 'from-emerald-600 to-teal-900',
  badge: 'IA HACK',
  sites: [
    {
      name: 'Grok.com — IA con más libertad',
      url: 'https://grok.com'
    },
    {
      name: 'Uncensored.com — Respuestas directas (usar con criterio)',
      url: 'https://uncensored.com'
    },
    {
      name: 'Clev.ai — Límites diarios amplios',
      url: 'https://clev.ai'
    },
    {
      name: 'Chat.Hackai.com — Popular sin censura fuerte',
      url: 'https://chat.hackai.com'
    },
    {
      name: 'Felo.ai — Buscador IA con censura suave',
      url: 'https://felo.ai'
    },
    {
      name: 'Z-Library (oficial) — Biblioteca digital',
      url: 'https://z-lib.id'
    },
    {
      name: 'Z-Library Mirror — Alternativa',
      url: 'https://z-library.se'
    }
  ],
  images: [
    'https://i.ibb.co/W4VSwcXw/image-3.png',
    'https://i.ibb.co/b5PY379m/759c7887a78981484254c5b86c1c9aef50c6c1cc-2-284x500.png'
  ],
  warning: 'Estas herramientas no son oficiales ni garantizadas. Usa criterio propio, evita datos personales y verifica la información importante.'
},
  {
  id: '13',
  title: 'Sitios de streaming que no te muestran',
  description: 'Tus suscripciones de streaming no quieren que encuentres',
  content: 'El mapa de infraestructura de streaming que nadie comparte. Plataformas probadas, estables y funcionales para ver películas, series y anime sin depender de una sola web.',
  date: '2026-01-11',
  type: 'offer',
  icon: 'play',
  color: 'from-fuchsia-600 to-purple-900',
  badge: 'Nivel ELITE',
  sites: [
    { name: 'cineby.gd — Streaming general (familia VeloraTV, muy estable)', url: 'https://cineby.gd' },
    { name: 'xprime.tv — Streaming élite, rápido y consistente', url: 'https://xprime.tv' },
    { name: '456movie.net — Alternativa VeloraTV con buen catálogo', url: 'https://456movie.net' },
    { name: 'pstream.mov — Ideal si buscas poca publicidad', url: 'https://pstream.mov' },
    { name: 'flixer.sh — Interfaz limpia y moderna', url: 'https://flixer.sh' },
    { name: 'hexa.su — Servidores rápidos, buen rendimiento', url: 'https://hexa.su' },
    { name: 'filmex.to — Plataforma confiable y estable', url: 'https://filmex.to' },
    { name: 'cinezo.net — Buena experiencia de usuario', url: 'https://cinezo.net' },
    { name: 'vidbox.cc — Opción sólida como respaldo', url: 'https://vidbox.cc' },
    { name: 'sauce.arlen.uci — Obras y contenido específico', url: 'https://sauce.arlen.uci' },
    { name: 'relojdehaya.com — Alternativa cuando otras caen', url: 'https://relojdehaya.com' },
    { name: 'cinemaos.live — Limpio y rápido', url: 'https://cinemaos.live' },
    { name: 'tv.vynx.cc — FlyX, streams directos', url: 'https://tv.vynx.cc' },
    { name: 'popr.ink — Poprink, acceso rápido a contenido', url: 'https://popr.ink' },
    { name: 'rivestream.org — Hender, streaming estable', url: 'https://rivestream.org' },
    { name: 'éter.mamá — Éter, alternativa funcional', url: 'https://éter.mamá' },
    { name: 'reloj.spencerdevs.xyz — SpenFlix, catálogo variado', url: 'https://reloj.spencerdevs.xyz' },

    // Familia VeloraTV (mismo backend)
    { name: 'veloratv.ru — VeloraTV (backend compartido)', url: 'https://veloratv.ru' },
    { name: 'flickystream.ru — VeloraTV (otra cara del mismo sistema)', url: 'https://flickystream.ru' },
    { name: 'cinegram.net — VeloraTV (backup)', url: 'https://cinegram.net' },

    // Anime
    { name: 'hianime.to — Anime en máxima calidad', url: 'https://hianime.to' },
    { name: 'animekai.to — Anime con interfaz limpia', url: 'https://animekai.to' },
    { name: 'miruro.com — Anime con diseño moderno', url: 'https://miruro.com' },
    { name: 'kaa.to — KickAssAnime, confiable', url: 'https://kaa.to' }
  ],
  warning: 'Los dominios pueden rotar o caer. Si uno falla, prueba otro de la misma familia. Son 100% seguro nada de virus ni malware.',
},
  {
  id: '12',
  title: 'NordVPN Cuenta',
  description: 'Cuenta NordVPN gratuita lista para usar',
  content: 'Cuenta de NordVPN entregada como regalo. Inicia sesión con los datos proporcionados y disfruta de VPN premium.',
  date: '2026-01-11',
  type: 'offer',
  icon: 'gift',
  color: 'from-indigo-500 to-purple-600',
  badge: 'REGALO',
  info: [
    { label: 'Correo electrónico', value: 'fordrummania@gmail.com', copyable: true },
    { label: 'Contraseña', value: 'Aorjwls123!', copyable: true }
  ],
},
  {
  id: '11',
  title: 'PromptPro 1 mes Premium GRATIS',
  description: 'Acceso gratuito a PromptPro Premium por 1 mes',
  content: 'Obtén 1 mes de PromptPro Premium totalmente GRATIS. Acceso instantáneo a ingeniería de prompts profesional optimizada para GPT-4, Claude 3, Gemini, MidJourney y DALL-E 3.',
  date: '2026-01-11',
  type: 'offer',
  icon: 'bin',
  color: 'from-yellow-400 to-amber-500',
  badge: 'New',
  steps: [
    'Ve a https://promptpro.in',
    'Haz clic en Iniciar sesión / Comenzar',
    'Recibe 100 monedas como bono de registro',
    'Ve a la sección Precios',
    'Selecciona el Plan Mensual',
    'Aplica el código de cupón → DA62 para que quede en $0 (GRATIS)'
  ],
  info: [
    { label: 'Duración', value: '1 mes Premium' },
    { label: 'Precio', value: '$0 USD (Gratis)' },
    { label: 'Cupón', value: 'DA62', copyable: true },
    { label: 'Plataformas', value: 'GPT-4, Claude 3, Gemini, MidJourney, DALL·E 3' }
  ],
  link: 'https://promptpro.in',
  warning: 'El cupón puede expirar o ser desactivado sin previo aviso. Se recomienda canjearlo lo antes posible.'
},
  {
    id: '10',
    title: 'Números Telegram Brasil $2 USD',
    description: 'Números de teléfono de Brasil para activar Telegram sin caídas',
    content: 'Números de teléfono de Brasil para activar cuentas de Telegram. Garantía total: si el código no llega, se cambia el número. Si no funciona, se devuelve el dinero.',
    date: '2026-01-07',
    type: 'offer',
    icon: 'telegram',
    color: 'from-sky-500 to-blue-600',
    badge: 'NUEVO',
    info: [
      { label: 'País', value: 'Brasil 🇧🇷' },
      { label: 'Precio', value: '$2 USD' },
      { label: 'Pago', value: 'Binance' },
      { label: 'Garantía', value: '100% o reembolso' }
    ],
    link: 'https://t.me/Rosalia171876?text=Hola%20quiero%20comprar%20un%20n%C3%BAmero%20de%20Brasil%20para%20Telegram',
    warning: 'Sin caídas. Si el código no llega se cambia el número. Si no funciona se devuelve el dinero.'
  },
  {
    id: '9',
    title: 'Perfil Disney+ Standard $2.99/mes',
    description: 'Un cupo en perfil Disney+ Standard por solo $2.99 mensual',
    content: 'Accede a un perfil exclusivo en una cuenta Disney+ Standard. Disfruta de todo el contenido de Disney, Marvel, Star Wars, Pixar y más. Pago mensual vía Binance.',
    date: '2026-01-07',
    type: 'offer',
    icon: 'disney',
    color: 'from-blue-600 to-indigo-700',
    badge: 'VENTA',
    info: [
      { label: 'Plan', value: 'Disney+ Standard' },
      { label: 'Precio', value: '$2.99 USD/mes' },
      { label: 'Pago', value: 'Binance' },
      { label: 'Activación', value: 'Código de activación' }
    ],
    link: 'https://t.me/Rosalia171876?text=Hola%20quiero%20comprar%20el%20perfil%20de%20Disney%2B',
    warning: 'No se entrega la cuenta completa. Se activa con código de activación en cualquier dispositivo.'
  },
  {
    id: '8',
    title: 'Perfil Netflix 4K $4.99/mes',
    description: 'Un cupo en perfil Netflix plan Premium 4K por solo $4.99 mensual',
    content: 'Accede a un perfil exclusivo en una cuenta Netflix Premium 4K. No se comparte la cuenta, se activa con código de activación en tu dispositivo. Pago mensual vía Binance.',
    date: '2026-01-06',
    type: 'offer',
    icon: 'netflix',
    color: 'from-red-600 to-red-800',
    badge: 'VENTA',
    info: [
      { label: 'Plan', value: 'Netflix Premium 4K' },
      { label: 'Precio', value: '$4.99 USD/mes' },
      { label: 'Pago', value: 'Binance' },
      { label: 'Activación', value: 'Código de activación' }
    ],
    link: 'https://t.me/Rosalia171876?text=Hola%20quiero%20comprar%20el%20perfil%20de%20Netflix',
    warning: 'No se entrega la cuenta completa. Se activa con código de activación en cualquier dispositivo.'
  },
  {
    id: '7',
    title: 'Correo .edu Maricopa Beneficios Estudiantiles Gratis',
    description: 'Obtén un correo .edu real con beneficios de estudiante sin asistir a clases',
    content: 'Método para obtener un correo electrónico .edu de Maricopa Community College. Accede a descuentos de estudiante en GitHub, Microsoft, Apple, Amazon Prime y más.',
    date: '2026-01-06',
    type: 'offer',
    icon: 'edu',
    color: 'from-emerald-500 to-teal-600',
    badge: 'MÉTODO',
    steps: [
      'Ve a la página de registro → admissions.maricopa.edu/Wizard/WizardStep1.aspx',
      '"¿Tienes una Maricopa?" → Selecciona NO',
      'Información personal: Nombre aleatorio, tu correo real (para recuperación)',
      'Busca en Google un número de teléfono de EE. UU. y elimina los guiones',
      'Fecha de nacimiento anterior a 2007 (ej: 01/01/2006)',
      'SSN → dejar en blanco (es opcional)',
      'Desplázate y establece una contraseña + pregunta de seguridad',
      'Dirección: Busca "generador de direcciones aleatorias de EE. UU." y copia',
      'Educación previa: "Sin diploma de secundaria ni GED"',
      'Elige cualquier universidad + "Tomar una clase (no para obtener un título)"',
      'Acuerdos: Primera casilla ✓, FERPA → Yes + PIN aleatorio de 4 dígitos',
      'Emisiones de vehículos → "No estaciono en el campus"',
      'Guarda tu correo de estudiante, MEID y contraseña',
      'Espera 6-24 horas y ve a google.maricopa.edu para acceder a Gmail',
      'Configura Duo Security (2FA) y ¡listo!'
    ],
    info: [
      { label: 'Link Registro', value: 'admissions.maricopa.edu', copyable: true },
      { label: 'Link Gmail', value: 'google.maricopa.edu', copyable: true },
      { label: 'Tiempo espera', value: '6-24 horas' },
      { label: 'Beneficios', value: 'GitHub, Microsoft, Apple, Amazon...' }
    ],
    sites: [
      { name: 'Página de Registro', url: 'https://admissions.maricopa.edu/Wizard/WizardStep1.aspx' },
      { name: 'Acceso Gmail', url: 'https://google.maricopa.edu/' }
    ],
    warning: 'El correo puede tardar hasta 24 horas en activarse. Guarda bien tus credenciales (MEID, correo y contraseña).'
  },
  {
    id: '6',
    title: 'Proxies SOCKS Premium 7 días VIP GRATIS',
    description: 'Obtenga más de 1000 proxies SOCKS de prueba premium gratis',
    content: 'Acceso VIP completo a ProxiesHub durante 7 días. Sin renovación automática, sin cargos sorpresa. Después de 7 días simplemente termina.',
    date: '2026-01-03',
    type: 'offer',
    icon: 'proxy',
    color: 'from-cyan-500 to-blue-600',
    badge: 'NUEVO',
    steps: [
      'Ve a → https://proxieshub.lovable.app/',
      'Crea una cuenta (o inicia sesión si ya tienes una)',
      'Ve a la página de Precios',
      'Ingresa este código de cupón → VIP-WVY22CU6',
      '¡Boom! 7 días de VIP desbloqueados. 🚀'
    ],
    info: [
      { label: 'Cupón', value: 'VIP-WVY22CU6', copyable: true },
      { label: 'Duración', value: '7 días VIP completo' },
      { label: 'Límite', value: 'Ilimitado (por ahora)' },
      { label: '¿Renovación?', value: 'No, sin cargos' }
    ],
    link: 'https://proxieshub.lovable.app/',
    warning: 'Caducidad: Eventualmente. No lo dejes pasar. El cupón puede cambiar sin previo aviso.'
  },
  {
    id: '5',
    title: 'Bin Disney+ 1 Mes',
    description: 'Acceso completo a Disney+ Premium por 1 mes',
    content: 'Disfruta de todo el contenido de Disney, Marvel, Star Wars, Pixar y National Geographic con acceso premium completo.',
    date: '2026-01-03',
    type: 'bin',
    icon: 'disney',
    color: 'from-blue-600 to-indigo-700',
    badge: 'NUEVO',
    steps: [
      'Enciende tu VPN → Conéctate a México',
      'Ve al enlace oficial de Disney+ (abajo)',
      'Regístrate para una nueva cuenta',
      'Genera una tarjeta usando cualquiera de los BINs',
      'Usa fecha 01/2030',
      'Completa el registro y disfruta'
    ],
    info: [
      { label: 'BIN 1', value: '5579100434xxxx', copyable: true },
      { label: 'BIN 2', value: '5579100448xxxx', copyable: true },
      { label: 'BIN 3', value: '55791004xxxx', copyable: true },
      { label: 'Fecha', value: '01/2030', copyable: true },
      { label: 'Región', value: 'México 🇲🇽' }
    ],
    link: 'https://www.disneyplus.com'
  },
  {
    id: '1',
    title: 'Adobe Creative Cloud 4 meses GRATIS',
    description: 'Acceso a Photoshop, Illustrator, Premiere Pro y 20+ apps',
    content: 'Accede a 20+ apps de Adobe incluyendo Photoshop, Illustrator, Premiere Pro y más. Incluye IA generativa ilimitada y 100GB de almacenamiento.',
    date: '2026-01-03',
    type: 'offer',
    icon: 'adobe',
    color: 'from-red-500 to-orange-500',
    badge: 'NUEVO',
    steps: [
      'Crea un nuevo Gmail (no uses el principal, obviamente)',
      'Conectar VPN a EE. UU.',
      'Ve al enlace de la oferta (abajo)'
    ],
    info: [
      { label: 'BIN 1', value: '42668418040358xxx|06|2030', copyable: true },
      { label: 'BIN 2', value: '42668418040xxxxx|06|2030', copyable: true },
      { label: 'Código Postal', value: 'W1B 5AH', copyable: true },
      { label: 'IP', value: 'Reino Unido 🇬🇧' },
      { label: 'País/Región', value: 'Estados Unidos 🇺🇸' }
    ],
    link: 'https://www.hotukdeals.com/deals/adobe-creative-cloud-pro-4-months-free-20-apps-unlimited-generative-ai-100gb-storage-4756454'
  },
  {
    id: '2',
    title: 'Fubo TV Pro Free tril',
    description: 'NFL, NBA, MLB, NHL, fútbol europeo y más',
    content: 'Acceso completo a Fubo TV Pro con todos los canales deportivos. NFL, NBA, MLB, NHL, fútbol europeo y mucho más.',
    date: '2026-01-03',
    type: 'offer',
    icon: 'fubo',
    color: 'from-orange-500 to-amber-500',
    badge: 'DEPORTES',
    steps: [
      'Visita la página de registro (enlace abajo)',
      'Crea una cuenta nueva: elige el plan mensual con prueba de 30 días',
      'Genera una tarjeta usando el contenedor de arriba',
      'Utiliza 10080 como tu código postal',
      'Suscríbete',
      'Mira deportes como alguien que no cometió delitos financieros (no lo hiciste, relájate)'
    ],
    info: [
      { label: 'Contenedor', value: '559888040378', copyable: true },
      { label: 'Fecha', value: '08|2029', copyable: true },
      { label: 'Código Postal', value: '10080', copyable: true },
      { label: 'Región', value: 'EE. UU. 🇺🇸' }
    ],
    link: 'https://www.fubo.tv/signup'
  },
  {
  id: '3',
  title: 'Canva Pro',
  description: 'Únete al equipo de Canva Pro gratis',
  content: 'Acceso completo a todas las funciones premium de Canva. Diseños ilimitados, eliminación de fondos, contenido premium y más.',
  date: '2026-01-11',
  type: 'offer',
  icon: 'canva',
  color: 'from-violet-500 to-cyan-400',
  badge: 'PREMIUM',
  sites: [
    { name: 'Canva Team 1', url: 'https://www.canva.com/brand/join?token=cy-ANbvAAnuYLzgN3FOlvQ&brandingVariant=edu&referrer=team-invite' },
    { name: 'Canva Team 2', url: 'https://www.canva.com/brand/join?token=SXPFLFwAgNa5cRvjgOZVDw&brandingVariant=edu&referrer=team-invite' },
    { name: 'Canva Team 3', url: 'https://www.canva.com/brand/join?token=OKW8eHYcUwICIbAKdYqlJQ&brandingVariant=edu&referrer=team-invite' },
    { name: 'Canva Team 4', url: 'https://www.canva.com/brand/join?token=HtJQoP1NVzqW_0V3WbGYbQ&brandingVariant=edu&referrer=team-invite' },
    { name: 'Canva Team 5', url: 'https://www.canva.com/brand/join?token=z2Ph0BvDFCQT_C-5eKzbjw&brandingVariant=edu&referrer=team-invite' }
  ]
},
  {
    id: '4',
    title: 'BIN X-X-X',
    description: 'Acceso a Brazzers, Mofos, Babes y toda la red',
    content: 'BIN activo para acceder a toda la red de Probiller. Incluye múltiples sitios premium.',
    date: '2026-01-01',
    type: 'bin',
    icon: 'bin',
    color: 'from-green-500 to-emerald-500',
    badge: 'ACTIVO',
    steps: [
      'Enciende tu VPN → Conéctate a México',
      'Dirígete a Brazzers.com (o cualquier sitio a continuación)',
      'Regístrate para la suscripción de 12 meses',
      'Crea una nueva cuenta (el correo electrónico desechable funciona)',
      'Ingresa una dirección aleatoria de México + el código postal 4300',
      'Genera una tarjeta usando el BIN de arriba → pégalo durante el pago',
      'Presiona confirmar → Verás una página de verificación 3D',
      'Simplemente actualiza la página y espera, no toques nada',
      '¡Boom! Acceso otorgado.'
    ],
    info: [
      { label: 'BIN', value: '557910043514', copyable: true },
      { label: 'Expiración', value: '04/26', copyable: true },
      { label: 'Código Postal', value: '4300', copyable: true },
      { label: 'Región', value: 'México 🇲🇽' }
    ],
    sites: [
      { name: 'Brazzers.com', url: 'https://brazzers.com' },
      { name: 'Mofos.com', url: 'https://mofos.com' },
      { name: 'Babes.com', url: 'https://babes.com' },
      { name: '21sextury.com', url: 'https://21sextury.com' },
      { name: 'Twistys.com', url: 'https://twistys.com' },
      { name: 'Wicked.com', url: 'https://wicked.com' }
    ],
    warning: 'Las cuentas duran un máximo de 3 a 4 días antes de que las marquen. Pero puedes crear cuentas ilimitadas. Nuevo correo electrónico, nueva tarjeta. Para siempre.'
  }
];

const Giveaways = () => {
  const { language } = useLanguage();
  const [selectedItem, setSelectedItem] = useState<GiveawayItem | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [chessUser, setChessUser] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showSites, setShowSites] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    toast({
      title: language === 'es' ? '¡Copiado!' : 'Copied!',
      description: `${fieldName}: ${text}`,
    });
    setTimeout(() => setCopiedField(null), 2000);
  };

  const getIcon = (icon: string, size: 'sm' | 'lg' = 'sm') => {
    const letterClass = size === 'lg' 
      ? 'text-2xl sm:text-3xl font-black text-white drop-shadow-lg' 
      : 'text-lg sm:text-xl font-black text-white drop-shadow-md';
    
    switch (icon) {
      
  case 'canva': 
    return <span className={`${letterClass} font-serif italic`} style={{ fontFamily: 'Georgia, serif' }}>C</span>;

  case 'adobe': 
    return <img src="https://upload.wikimedia.org/wikipedia/commons/4/4c/Adobe_Creative_Cloud_rainbow_icon.svg" alt="Adobe" className={size === 'lg' ? 'w-10 h-10 sm:w-12 sm:h-12 object-contain' : 'w-6 h-6 sm:w-7 sm:h-7 object-contain'} />;

  case 'fubo': 
    return <Tv className={size === 'lg' ? 'w-8 h-8 sm:w-10 sm:h-10 text-white' : 'w-5 h-5 text-white'} />;

  case 'bin': 
    return <CreditCard className={size === 'lg' ? 'w-8 h-8 sm:w-10 sm:h-10 text-white' : 'w-5 h-5 text-white'} />;

  case 'disney': 
    return <span className={`${letterClass} font-serif`} style={{ fontFamily: 'Georgia, serif' }}>D</span>;

  case 'proxy': 
    return <Server className={size === 'lg' ? 'w-8 h-8 sm:w-10 sm:h-10 text-white' : 'w-5 h-5 text-white'} />;

  case 'edu': 
    return <GraduationCap className={size === 'lg' ? 'w-8 h-8 sm:w-10 sm:h-10 text-white' : 'w-5 h-5 text-white'} />;

  case 'netflix': 
    return <span className={`${letterClass}`} style={{ fontFamily: 'Arial Black, sans-serif' }}>N</span>;

  case 'telegram': 
    return <Phone className={size === 'lg' ? 'w-8 h-8 sm:w-10 sm:h-10 text-white' : 'w-5 h-5 text-white'} />;

  case 'youtube':
    return <Youtube className={size === 'lg' ? 'w-8 h-8 text-white' : 'w-5 h-5 text-white'} />;

  case 'music':
    return <Music className={size === 'lg' ? 'w-8 h-8 text-white' : 'w-5 h-5 text-white'} />;

  case 'security':
    return <Shield className={size === 'lg' ? 'w-8 h-8 text-white' : 'w-5 h-5 text-white'} />;

  case 'star':
    return <Star className={size === 'lg' ? 'w-8 h-8 text-white' : 'w-5 h-5 text-white'} />;

    case 'chess':
  return (
    <GiChessKnight
      className={
        size === 'lg'
          ? 'w-8 h-8 sm:w-10 sm:h-10 text-white'
          : 'w-5 h-5 text-white'
      }
    />
  );

  default: 
    return <Gift className={size === 'lg' ? 'w-8 h-8 sm:w-10 sm:h-10 text-white' : 'w-5 h-5 text-white'} />;
}
  };

  const getBadgeColor = (badge?: string) => {
    switch (badge) {
      case 'NUEVO': return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
      case 'DEPORTES': return 'bg-orange-500/20 text-orange-500 border-orange-500/30';
      case 'PREMIUM': return 'bg-amber-500/20 text-amber-500 border-amber-500/30';
      case 'ACTIVO': return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'MÉTODO': return 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30';
      case 'VENTA': return 'bg-red-500/20 text-red-500 border-red-500/30';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const handleOpenItem = (item: GiveawayItem) => {
    setSelectedItem(item);
    setSelectedPlan(null);
    setChessUser('');
    setShowSites(false);
    setShowWarning(false);
  };

  // Sort by date (newest first)
  const sortedGiveaways = [...giveaways].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-6 sm:py-10 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-medium text-primary">
                {language === 'es' ? 'Contenido Exclusivo' : 'Exclusive Content'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              {language === 'es' ? 'Contenido Privado' : 'Private Content'}
            </h1>
            <p className="text-sm text-muted-foreground mb-4">
              {language === 'es' 
                ? 'Haz click en cualquier tarjeta para ver los detalles' 
                : 'Click any card to view details'}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open("https://t.me/+siYyRNSz98YyZjEx", "_blank")}
              className="gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.015-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.751-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.015 3.333-1.386 4.025-1.627 4.477-1.635.099-.002.321.023.465.141.121.1.155.234.17.331.015.098.034.32.019.494z"/>
              </svg>
              {language === 'es' ? 'Únete a Telegram' : 'Join Telegram'}
            </Button>
          </div>
        </div>
      </section>

      {/* Content List */}
      <section className="py-6 sm:py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto grid gap-3 sm:gap-4">
            {sortedGiveaways.map((item, index) => (
              <div
                key={item.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
              >
                <div
                  onClick={() => handleOpenItem(item)}
                  className="group relative flex items-center gap-3 sm:gap-4 p-3 sm:p-5 bg-card border-2 border-border rounded-2xl cursor-pointer transition-all duration-300 hover:bg-accent/30 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-0.5"
                >
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                    {getIcon(item.icon)}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
                      <h3 className="font-bold text-sm sm:text-lg text-foreground line-clamp-1">
                        {item.title}
                      </h3>
                      {item.badge && (
                        <Badge variant="secondary" className={`text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 ${getBadgeColor(item.badge)}`}>
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground font-medium line-clamp-1">
                      {item.description}
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground/70 mt-1 sm:hidden">
                      {item.date}
                    </p>
                  </div>
                  
                  {/* Date & Arrow */}
                  <div className="flex-shrink-0 flex items-center gap-2 sm:gap-3">
                    <span className="hidden sm:block text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-lg">
                      {item.date}
                    </span>
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="w-[calc(100vw-1rem)] sm:w-[calc(100vw-2rem)] max-w-xl bg-card border-0 shadow-2xl p-0 gap-0 max-h-[90vh] sm:max-h-[85vh] flex flex-col rounded-xl sm:rounded-2xl mx-auto overflow-hidden">
          {/* Header */}
          <DialogHeader className={`p-3 sm:p-6 bg-gradient-to-r ${selectedItem?.color || ''} flex-shrink-0`}>
            <div className="flex items-start gap-2.5 sm:gap-4">
              <div className="w-11 h-11 sm:w-16 sm:h-16 rounded-lg sm:rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 shadow-lg p-1.5 sm:p-2">
                {selectedItem && getIcon(selectedItem.icon, 'lg')}
              </div>
              <div className="min-w-0 flex-1 pr-4 sm:pr-6">
                <DialogTitle className="text-sm sm:text-xl font-bold text-white leading-tight sm:leading-snug break-words line-clamp-2">
                  {selectedItem?.title}
                </DialogTitle>
                <p className="text-xs sm:text-base text-white/90 mt-1 sm:mt-1.5 font-semibold">{selectedItem?.date}</p>
                {selectedItem?.badge && (
                  <Badge className="mt-1.5 sm:mt-2 bg-white/25 text-white border-white/40 text-[10px] sm:text-sm font-bold px-2 sm:px-2.5 py-0.5">
                    {selectedItem.badge}
                  </Badge>
                )}
              </div>
            </div>
          </DialogHeader>
          
          {/* Content */}
          <div className="p-3 sm:p-6 overflow-y-auto flex-1 space-y-3 sm:space-y-5">
            {/* Description */}
            <p className="text-xs sm:text-base text-foreground leading-relaxed font-medium">
              {selectedItem?.content}
            </p>

            {/* Images */}
{selectedItem?.images && selectedItem.images.length > 0 && (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    {selectedItem.images.map((img, i) => (
      <div
        key={i}
        className="group relative rounded-xl overflow-hidden border border-border bg-muted shadow-sm"
      >
        {/* Imagen clickeable */}
        <a
          href={img}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={img}
            alt={`image-${i}`}
            className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </a>

        {/* Overlay acciones */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          {/* Abrir */}
          <a
            href={img}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-white text-black text-xs font-bold shadow"
          >
            Abrir
          </a>
        </div>
      </div>
    ))}
  </div>
)}

            {/* Info Cards */}
            {selectedItem?.info && selectedItem.info.length > 0 && (
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {selectedItem.info.map((item, i) => (
                  <div 
                    key={i} 
                    className="p-2 sm:p-4 rounded-lg sm:rounded-xl bg-muted/50 border border-border"
                  >
                    <p className="text-[10px] sm:text-sm text-muted-foreground mb-0.5 font-medium truncate">{item.label}</p>
                    <div className="flex items-center justify-between gap-1">
                      <code className="text-xs sm:text-base font-mono font-bold text-foreground break-all leading-tight line-clamp-1">
                        {item.value}
                      </code>
                      {item.copyable && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => { e.stopPropagation(); copyToClipboard(item.value, item.label); }}
                          className="h-6 w-6 sm:h-8 sm:w-8 p-0 flex-shrink-0 hover:bg-primary/10"
                        >
                          {copiedField === item.label ? (
                            <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
                          ) : (
                            <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Steps */}
            {selectedItem?.steps && selectedItem.steps.length > 0 && (
              <div className="bg-muted/30 rounded-lg sm:rounded-xl p-2.5 sm:p-5 border border-border">
                <h4 className="font-bold text-xs sm:text-base text-foreground mb-2 sm:mb-4 flex items-center gap-2">
                  📋 {language === 'es' ? 'Pasos' : 'Steps'}
                </h4>
                <ol className="space-y-2 sm:space-y-3">
                  {selectedItem.steps.map((step, i) => (
                    <li key={i} className="flex gap-2 text-xs sm:text-base text-foreground">
                      <span className="flex-shrink-0 w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-primary/20 text-primary font-bold text-[10px] sm:text-sm flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed font-medium pt-0.5 break-words">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {/* Sites (Expandable) */}
            {selectedItem?.sites && selectedItem.sites.length > 0 && (
              <div 
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  showSites ? 'bg-card border-border' : 'bg-muted/30 border-dashed border-muted-foreground/30 cursor-pointer hover:border-primary/50'
                }`}
                onClick={() => !showSites && setShowSites(true)}
              >
                <div className="p-4 flex items-center justify-between">
                  <span className="font-bold text-base text-foreground flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    {language === 'es' ? 'Sitios compatibles' : 'Compatible sites'}
                  </span>
                  {showSites ? (
                    <Eye className="w-5 h-5 text-green-500" />
                  ) : (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                      <Lock className="w-4 h-4" />
                      <span>Click</span>
                    </div>
                  )}
                </div>
                {showSites && (
                  <div className="px-4 pb-4">
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.sites.map((site, i) => (
                        <a
                          key={i}
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold hover:bg-primary/20 transition-colors"
                        >
                          {site.name}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Warning (Expandable) */}
            {selectedItem?.warning && (
              <div 
                className={`rounded-xl border-2 transition-all duration-300 overflow-hidden ${
                  showWarning ? 'bg-amber-500/10 border-amber-500/30' : 'bg-amber-500/5 border-dashed border-amber-500/30 cursor-pointer hover:border-amber-500/50'
                }`}
                onClick={() => !showWarning && setShowWarning(true)}
              >
                <div className="p-3 flex items-center justify-between">
                  <span className="font-semibold text-sm text-amber-600 dark:text-amber-400 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    {language === 'es' ? 'Advertencia' : 'Warning'}
                  </span>
                  {showWarning ? (
                    <Eye className="w-4 h-4 text-amber-500" />
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs text-amber-600/70">
                      <Lock className="w-3 h-3" />
                      <span>Click</span>
                    </div>
                  )}
                </div>
                {showWarning && (
                  <div className="px-3 pb-3">
                    <p className="text-sm text-foreground">{selectedItem.warning}</p>
                  </div>
                )}
              </div>
            )}

            {/* CTA Button - Go to Link */}
            {selectedItem?.id === '19' && (
  <div className="space-y-4">
    <h4 className="font-bold text-sm sm:text-base">
      ♟️ Elige tu plan
    </h4>

    {/* Planes */}
    <div className="grid gap-2">
      {[
        { name: 'ORO🪙', price: '1 USD / 2 meses' },
        { name: 'PLATINO♛', price: '2 USD / 2 meses' },
        { name: 'DIAMANTE💎', price: '3 USD / 2 meses' },
      ].map((plan) => (
        <button
          key={plan.name}
          onClick={() => setSelectedPlan(plan.name)}
          className={`p-3 rounded-xl border text-left transition-all ${
            selectedPlan === plan.name
              ? 'border-primary bg-primary/10'
              : 'border-border hover:border-primary/50'
          }`}
        >
          <div className="flex justify-between items-center">
            <span className="font-bold">{plan.name}</span>
            <span className="text-sm text-muted-foreground">
              {plan.price}
            </span>
          </div>
        </button>
      ))}
    </div>

    {/* User Chess */}
    {selectedPlan && (
      <div className="space-y-1">
        <label className="text-xs sm:text-sm font-semibold text-foreground">
          ♟️ Usuario de Chess.com
        </label>
        <input
          type="text"
          placeholder="@tu_usuario"
          value={chessUser}
          onChange={(e) => setChessUser(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <p className="text-[11px] text-muted-foreground">
          Escribe tu usuario exacto (sin errores)
        </p>
      </div>
    )}

    {/* Botón Telegram */}
    {selectedPlan && chessUser.trim() !== '' && (
      <a
        href={`https://t.me/Rosalia171876?text=Hola%2C%20quiero%20comprar%20el%20plan%20${selectedPlan}%20de%20Chess.com.%0A%0A💰%20Precio%3A%20${
          selectedPlan === 'ORO'
            ? '1 USD / 2 meses'
            : selectedPlan === 'PLATINO'
            ? '2 USD / 2 meses'
            : '3 USD / 2 meses'
        }%0A%0A♟️%20Mi%20usuario%20de%20Chess.com%20es%3A%20${encodeURIComponent(
          chessUser
        )}%0A%0A💳%20¿Me%20puedes%20enviar%20Binance%20Pay%20o%20link%20para%20pagar%3F`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-bold shadow-lg hover:scale-[1.02] transition"
      >
        Continuar en Telegram
      </a>
    )}
  </div>
)}

            {selectedItem?.link && (
              <a
                href={selectedItem.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-[1.02] group"
              >
                <ExternalLink className="w-5 h-5" />
                <span className="font-semibold">
                  {language === 'es' ? 'Ir al enlace' : 'Go to link'}
                </span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Giveaways;
