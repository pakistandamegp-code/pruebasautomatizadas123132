import { useState, useRef, useEffect } from "react";
import { 
  Heart, Users, MessageCircle, Repeat, Star,
  Eye, Play, Bookmark, ChevronLeft, ChevronRight, X,
  Shield, Zap, CheckCircle2, Send, AlertCircle, Link as LinkIcon, Instagram
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { ServiceGridSkeleton } from "@/components/ui/skeleton-card";
import { InstagramShareIcon, LiveViewersIcon } from "@/components/icons/InstagramIcons";
import { toast } from "sonner";
const servicesData = [
  { 
    id: 'followers', 
    icon: Users, 
    titleKey: 'followers', 
    descKey: 'followersDesc',
    badge: 'bestSeller',
    linkType: 'profile',
    prices: [
      { amount: 100, price: 1 },
      { amount: 250, price: 2 },
      { amount: 500, price: 4, badge: 'bestSeller' },
      { amount: 1000, price: 7 },
      { amount: 2500, price: 15, badge: 'popular' },
      { amount: 5000, price: 28 },
      { amount: 10000, price: 50 },
    ]
  },
  { 
    id: 'likes', 
    icon: Heart, 
    titleKey: 'likes', 
    descKey: 'likesDesc',
    badge: 'bestSeller',
    linkType: 'post',
    prices: [
      { amount: 100, price: 1 },
      { amount: 250, price: 2 },
      { amount: 500, price: 4, badge: 'bestSeller' },
      { amount: 1000, price: 7 },
      { amount: 2500, price: 15, badge: 'popular' },
      { amount: 5000, price: 25 },
      { amount: 10000, price: 45 },
    ]
  },
  { 
    id: 'comments', 
    icon: MessageCircle, 
    titleKey: 'comments', 
    descKey: 'commentsDesc',
    badge: 'premium',
    linkType: 'post',
    prices: [
      { amount: 10, price: 3 },
      { amount: 25, price: 6 },
      { amount: 50, price: 10, badge: 'bestSeller' },
      { amount: 100, price: 18 },
      { amount: 250, price: 40, badge: 'popular' },
      { amount: 500, price: 75 },
    ]
  },
  { 
    id: 'reposts', 
    icon: Repeat, 
    titleKey: 'reposts', 
    descKey: 'repostsDesc',
    badge: 'bestSeller',
    linkType: 'post',
    prices: [
      { amount: 100, price: 2 },
      { amount: 250, price: 4 },
      { amount: 500, price: 7, badge: 'bestSeller' },
      { amount: 1000, price: 12 },
      { amount: 2500, price: 25, badge: 'popular' },
      { amount: 5000, price: 45 },
    ]
  },
  { 
    id: 'shares', 
    icon: InstagramShareIcon,
    titleKey: 'shares', 
    descKey: 'sharesDesc',
    linkType: 'post',
    prices: [
      { amount: 150, price: 1 },
      { amount: 300, price: 2 },
      { amount: 500, price: 3, badge: 'bestSeller' },
      { amount: 1000, price: 5 },
      { amount: 2500, price: 10, badge: 'popular' },
      { amount: 5000, price: 18 },
    ]
  },
  { 
    id: 'storyViews', 
    icon: Eye, 
    titleKey: 'storyViews', 
    descKey: 'storyViewsDesc',
    linkType: 'story',
    prices: [
      { amount: 500, price: 1 },
      { amount: 1000, price: 2 },
      { amount: 2500, price: 4, badge: 'bestSeller' },
      { amount: 5000, price: 7 },
      { amount: 10000, price: 12, badge: 'popular' },
      { amount: 25000, price: 25 },
    ]
  },
  { 
    id: 'storyLikes', 
    icon: Heart, 
    titleKey: 'storyLikes', 
    descKey: 'storyLikesDesc',
    linkType: 'story',
    prices: [
      { amount: 150, price: 1 },
      { amount: 300, price: 2 },
      { amount: 500, price: 3, badge: 'bestSeller' },
      { amount: 1000, price: 5 },
      { amount: 2500, price: 10, badge: 'popular' },
    ]
  },
  { 
    id: 'reelViews', 
    icon: Play, 
    titleKey: 'reelViews', 
    descKey: 'reelViewsDesc',
    badge: 'popular',
    linkType: 'reel',
    prices: [
      { amount: 1000, price: 1 },
      { amount: 2500, price: 2 },
      { amount: 5000, price: 4, badge: 'bestSeller' },
      { amount: 10000, price: 7 },
      { amount: 25000, price: 15, badge: 'popular' },
      { amount: 50000, price: 25 },
    ]
  },
  { 
    id: 'saves', 
    icon: Bookmark, 
    titleKey: 'saves', 
    descKey: 'savesDesc',
    linkType: 'post',
    prices: [
      { amount: 150, price: 1 },
      { amount: 300, price: 2 },
      { amount: 500, price: 3, badge: 'bestSeller' },
      { amount: 1000, price: 5 },
      { amount: 2500, price: 10, badge: 'popular' },
    ]
  },
  { 
    id: 'liveViews', 
    icon: LiveViewersIcon,
    titleKey: 'liveViews', 
    descKey: 'liveViewsDesc',
    linkType: 'profile',
    prices: [
      { amount: 100, price: 2 },
      { amount: 250, price: 4 },
      { amount: 500, price: 7, badge: 'bestSeller' },
      { amount: 1000, price: 12, badge: 'popular' },
    ]
  },
];

const testimonials = [
  { name: "Carlos M.", text: "Tenía miedo de que fuera estafa pero no! Los seguidores llegaron súper rápido y mi cuenta se ve más profesional ahora 🙌", followers: "5K", country: "🇲🇽", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" },
  { name: "Ana L.", text: "Ya van 6 meses y no he perdido ni un seguidor. La garantía de por vida es real, pensé que era mentira jaja", followers: "2K", country: "🇦🇷", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" },
  { name: "Diego R.", text: "Rosalia me respondió a las 2am un domingo, eso sí es servicio! Todo perfecto con mi pedido", followers: "10K", country: "🇨🇴", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face" },
  { name: "María F.", text: "Primera vez pagando con Binance y fue súper fácil. Mis amigas ya me están pidiendo el contacto 😂", followers: "3K", country: "🇪🇸", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" },
  { name: "Luis P.", text: "Compré 1000 seguidores para probar y llegaron en menos de 1 hora. Increíble velocidad!", followers: "7K", country: "🇨🇱", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" },
  { name: "Sofia G.", text: "Busqué en todos lados y estos son los mejores precios que encontré. Ya llevo 2 compras y cero problemas", followers: "4K", country: "🇵🇪", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face" },
  { name: "Pedro V.", text: "Quería que mi post de cumpleaños tuviera muchos likes y quedé sorprendido. Mi familia no para de preguntar cómo lo hice 😅", followers: "8K", country: "🇻🇪", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face" },
  { name: "Laura M.", text: "Tercera compra y siempre igual de rápido. Ahora hasta mi hermana compró para su cuenta de emprendimiento", followers: "6K", country: "🇪🇨", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face" },
  { name: "Roberto S.", text: "Pensé que iba a demorar días pero fue instantáneo literal. Muy recomendado para los que tienen dudas", followers: "12K", country: "🇧🇴", avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop&crop=face" },
  { name: "Carmen A.", text: "Mi negocio de ropa necesitaba más credibilidad en Instagram. Compré seguidores y las ventas subieron!", followers: "9K", country: "🇵🇾", avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop&crop=face" },
  { name: "Javier T.", text: "En una semana pasé de 500 a 2000 seguidores. Mis amigos creen que me hice viral jajaja no les digo nada 🤫", followers: "15K", country: "🇺🇾", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&h=100&fit=crop&crop=face" },
  { name: "Patricia N.", text: "Soy maquilladora y necesitaba más alcance. Los likes me ayudaron mucho para el algoritmo de Instagram", followers: "11K", country: "🇵🇦", avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face" },
  { name: "Miguel H.", text: "Al principio desconfié pero un amigo me recomendó. Ahora soy yo el que recomienda, super confiables", followers: "20K", country: "🇨🇷", avatar: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=100&h=100&fit=crop&crop=face" },
  { name: "Isabella R.", text: "He comprado como 5 veces ya, siempre todo perfecto. Es mi secreto para mantener mi cuenta activa 💅", followers: "25K", country: "🇩🇴", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop&crop=face" },
  { name: "Fernando C.", text: "Recomendadísimo! El soporte por Telegram es súper atento y te responden cualquier duda rápido", followers: "18K", country: "🇬🇹", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face" },
];

const Services = () => {
  const { t, language } = useLanguage();
  const [selectedService, setSelectedService] = useState<typeof servicesData[0] | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // New states for username modal
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [instagramLink, setInstagramLink] = useState("");
  const [linkError, setLinkError] = useState("");
  const [selectedTier, setSelectedTier] = useState<{serviceTitle: string, amount: number, price: number, linkType: string} | null>(null);

  // Parallax scroll state
  const [scrollY, setScrollY] = useState(0);

  // Simulate loading for skeleton effect
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getItemsPerView = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 640) return 1;
      if (window.innerWidth < 1024) return 2;
      return 3;
    }
    return 3;
  };

  const [itemsPerView, setItemsPerView] = useState(getItemsPerView());

  useEffect(() => {
    const handleResize = () => setItemsPerView(getItemsPerView());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxSlide = Math.ceil(testimonials.length / itemsPerView) - 1;

  const nextSlide = () => setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev <= 0 ? maxSlide : prev - 1));

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [maxSlide]);

  // Link type configurations
  const getLinkConfig = (linkType: string) => {
    const configs: Record<string, {label: {es: string, en: string}, placeholder: string, examples: string[], pattern: RegExp}> = {
      profile: {
        label: { es: 'Usuario o enlace de perfil', en: 'Username or profile link' },
        placeholder: '@usuario o instagram.com/usuario',
        examples: ['@username', 'https://www.instagram.com/username/'],
        pattern: /^(@[\w.]+|https?:\/\/(www\.)?instagram\.com\/[\w.]+\/?(\?.*)?$)/i
      },
      post: {
        label: { es: 'Enlace de la publicación', en: 'Post link' },
        placeholder: 'instagram.com/p/...',
        examples: ['https://www.instagram.com/p/ABC123/', 'https://instagram.com/p/ABC123'],
        pattern: /^https?:\/\/(www\.)?instagram\.com\/p\/[\w-]+\/?(\?.*)?$/i
      },
      reel: {
        label: { es: 'Enlace del Reel', en: 'Reel link' },
        placeholder: 'instagram.com/reel/...',
        examples: ['https://www.instagram.com/reel/ABC123/', 'https://instagram.com/reels/ABC123/'],
        pattern: /^https?:\/\/(www\.)?instagram\.com\/(reel|reels)\/[\w-]+\/?(\?.*)?$/i
      },
      story: {
        label: { es: 'Enlace de la historia o perfil', en: 'Story link or profile' },
        placeholder: 'instagram.com/stories/usuario/...',
        examples: ['https://www.instagram.com/stories/username/123456/', '@username'],
        pattern: /^(@[\w.]+|https?:\/\/(www\.)?instagram\.com\/(stories\/[\w.]+\/\d+\/?|[\w.]+\/?))(\?.*)?$/i
      }
    };
    return configs[linkType] || configs.profile;
  };

  const validateLink = (value: string, linkType: string): boolean => {
    if (!value.trim()) return false;
    const config = getLinkConfig(linkType);
    return config.pattern.test(value.trim());
  };

  const handleSelectTier = (serviceTitle: string, amount: number, price: number, linkType: string) => {
    try {
      if (!serviceTitle || amount <= 0 || price <= 0) {
        toast.error(language === 'es' ? 'Error al seleccionar el servicio' : 'Error selecting service');
        return;
      }
      setSelectedTier({ serviceTitle, amount, price, linkType });
      setShowUsernameModal(true);
      setLinkError("");
      setInstagramLink("");
    } catch (error) {
      console.error('Error selecting tier:', error);
      toast.error(language === 'es' ? 'Ocurrió un error. Intenta de nuevo.' : 'An error occurred. Try again.');
    }
  };

  const handleContinueToTelegram = () => {
    try {
      if (!selectedTier) {
        toast.error(language === 'es' ? 'No hay servicio seleccionado' : 'No service selected');
        return;
      }
      
      const trimmedLink = instagramLink.trim();
      
      if (!trimmedLink) {
        setLinkError(language === 'es' ? 'Por favor ingresa un enlace' : 'Please enter a link');
        return;
      }
      
      if (trimmedLink.length > 500) {
        setLinkError(language === 'es' ? 'El enlace es demasiado largo' : 'Link is too long');
        return;
      }
      
      if (!validateLink(trimmedLink, selectedTier.linkType)) {
        const config = getLinkConfig(selectedTier.linkType);
        setLinkError(language === 'es' 
          ? `Formato inválido. Ejemplo: ${config.examples[0]}` 
          : `Invalid format. Example: ${config.examples[0]}`);
        return;
      }
      
      const linkLabel = selectedTier.linkType === 'profile' 
        ? (language === 'es' ? 'Perfil de Instagram' : 'Instagram Profile')
        : selectedTier.linkType === 'post'
        ? (language === 'es' ? 'Link de la publicación' : 'Post link')
        : selectedTier.linkType === 'reel'
        ? (language === 'es' ? 'Link del Reel' : 'Reel link')
        : (language === 'es' ? 'Link de la historia' : 'Story link');
      
      const message = language === 'es' 
        ? `Hola! Quiero comprar ${selectedTier.amount} ${selectedTier.serviceTitle} por $${selectedTier.price} USD.

${linkLabel}: ${trimmedLink}

Necesito tu ID de pago, luego envío el comprobante.`
        : `Hi! I want to buy ${selectedTier.amount} ${selectedTier.serviceTitle} for $${selectedTier.price} USD.

${linkLabel}: ${trimmedLink}

I need your payment ID, then I'll send the receipt.`;
      
      const telegramUrl = `https://t.me/Rosalia171876?text=${encodeURIComponent(message)}`;
      const newWindow = window.open(telegramUrl, "_blank");
      
      if (!newWindow) {
        toast.error(language === 'es' 
          ? 'No se pudo abrir Telegram. Revisa tu bloqueador de popups.' 
          : 'Could not open Telegram. Check your popup blocker.');
        return;
      }
      
      toast.success(language === 'es' ? '¡Redirigiendo a Telegram!' : 'Redirecting to Telegram!');
      setShowUsernameModal(false);
      setInstagramLink("");
      setSelectedTier(null);
      setLinkError("");
    } catch (error) {
      console.error('Error continuing to Telegram:', error);
      toast.error(language === 'es' ? 'Ocurrió un error. Intenta de nuevo.' : 'An error occurred. Try again.');
    }
  };

  const formatAmount = (amount: number) => {
    if (amount >= 1000) return `${(amount / 1000).toFixed(amount % 1000 === 0 ? 0 : 1)}K`;
    return amount.toString();
  };

  const features = [
    { icon: Zap, title: language === 'es' ? 'Entrega Instantánea' : 'Instant Delivery', desc: language === 'es' ? 'Recibe tu pedido en minutos' : 'Receive your order in minutes' },
    { icon: Shield, title: language === 'es' ? 'Garantía de Por Vida' : 'Lifetime Guarantee', desc: language === 'es' ? 'Reposición gratuita si bajan' : 'Free replacement if they drop' },
    { icon: CheckCircle2, title: language === 'es' ? 'Pago Seguro' : 'Secure Payment', desc: language === 'es' ? 'Binance & Crypto' : 'Binance & Crypto' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Parallax */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Parallax Background Layers */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div 
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />
        <div 
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        />
        {/* Floating decorative elements */}
        <div 
          className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * 0.25}px) translateX(${scrollY * 0.1}px)` }}
        />
        <div 
          className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * -0.2}px) translateX(${scrollY * -0.05}px)` }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              {language === 'es' ? '🚀 Los Mejores Precios del Mercado' : '🚀 Best Market Prices'}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-gradient">{language === 'es' ? 'Servicios de Instagram' : 'Instagram Services'}</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('servicesSubtitle')}
            </p>
          </ScrollReveal>

          {/* Features Grid */}
          <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto mb-16">
            {features.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 100} className="flex flex-col items-center text-center p-4 md:p-6 rounded-2xl bg-card/50 backdrop-blur border border-border/50 shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <feature.icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-sm md:text-base mb-1">{feature.title}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{feature.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">
              {language === 'es' ? 'Elige tu Servicio' : 'Choose Your Service'}
            </h2>
          </ScrollReveal>
          
          {isLoading ? (
            <ServiceGridSkeleton count={10} />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4 max-w-6xl mx-auto">
              {servicesData.map((service, index) => (
                <Card 
                  key={service.id}
                  className="cursor-pointer transition-all duration-300 shadow-lg shadow-black/5 dark:shadow-black/20 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 overflow-hidden group border-border/50 bg-card animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => setSelectedService(service)}
                >
                  <CardContent className="p-0">
                    <div className="p-4 md:p-6 text-center relative">
                      {service.badge && (
                        <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] md:text-xs font-bold ${
                          service.badge === 'bestSeller' ? 'bg-amber-500 text-black' : 'bg-primary text-primary-foreground'
                        }`}>
                          {t(service.badge)}
                        </span>
                      )}
                      <div className="w-12 h-12 md:w-16 md:h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mb-3 md:mb-4 text-primary-foreground shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <service.icon className="w-6 h-6 md:w-8 md:h-8" />
                      </div>
                      <h3 className="font-bold text-sm md:text-base mb-1">{t(service.titleKey)}</h3>
                      <p className="text-[10px] md:text-xs text-muted-foreground mb-3 md:mb-4 line-clamp-2">{t(service.descKey)}</p>
                      <div className="text-xs md:text-sm font-medium text-primary">
                        {language === 'es' ? 'Desde' : 'From'} ${service.prices[0].price}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Premium Pricing Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-xl"
            onClick={() => setSelectedService(null)}
          />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-hidden rounded-3xl bg-gradient-to-b from-card to-card/95 border border-border/50 shadow-[0_25px_80px_-12px_rgba(0,0,0,0.4)] animate-in fade-in zoom-in-95 duration-500">
            {/* Premium Glass Header */}
            <div className={`relative p-8 text-white overflow-hidden`}>
              {/* Gradient background with glass effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/70" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-white/10" />
              <div className="absolute inset-0 backdrop-blur-[2px]" />
              {/* Decorative circles */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full blur-xl" />
              
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-xl">
                    <selectedService.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{t(selectedService.titleKey)}</h2>
                    <p className="text-sm text-white/70 mt-1">{t(selectedService.descKey)}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:rotate-90"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Premium Pricing Options */}
            <div className="p-6 overflow-y-auto max-h-[55vh] bg-gradient-to-b from-transparent to-muted/20">
              <div className="space-y-3">
                {selectedService.prices.map((tier, tierIndex) => (
                  <button
                    key={tier.amount}
                    className={`w-full flex items-center justify-between p-5 rounded-2xl bg-card/80 backdrop-blur-sm border-2 transition-all duration-300 group hover:scale-[1.02] hover:shadow-xl ${
                      tier.badge === 'bestSeller' 
                        ? 'border-primary/50 ring-2 ring-primary/20 shadow-lg shadow-primary/10' 
                        : tier.badge === 'popular'
                        ? 'border-secondary/40 ring-1 ring-secondary/20'
                        : 'border-border/50 hover:border-primary/40'
                    }`}
                    onClick={() => handleSelectTier(t(selectedService.titleKey), tier.amount, tier.price, selectedService.linkType)}
                    style={{ 
                      animationDelay: `${tierIndex * 50}ms`,
                      animation: 'fadeSlideIn 0.4s ease-out forwards'
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                        {formatAmount(tier.amount)}
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-base md:text-lg group-hover:text-primary transition-colors">
                          {tier.amount.toLocaleString()} {t(selectedService.titleKey)}
                        </div>
                        {tier.badge && (
                          <span className={`inline-flex items-center gap-1 mt-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                            tier.badge === 'bestSeller' 
                              ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black' 
                              : 'bg-primary/10 text-primary border border-primary/20'
                          }`}>
                            {tier.badge === 'bestSeller' && <Star className="w-3 h-3" />}
                            {t(tier.badge)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl md:text-4xl font-black bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">${tier.price}</span>
                      <span className="block text-xs text-muted-foreground font-medium mt-1">USD</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Premium CTA */}
            <div className="p-6 border-t border-border/50 bg-gradient-to-t from-muted/50 to-transparent">
              <Button
                className="w-full py-7 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 hover:from-amber-300 hover:via-yellow-400 hover:to-amber-300 text-black font-bold text-lg rounded-2xl shadow-2xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] transition-all duration-300 border border-amber-300/50"
                onClick={() => window.open("https://t.me/Rosalia171876", "_blank")}
              >
                <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0L5.5 6.5l2.7 2.7L12 5.4l3.8 3.8 2.7-2.7L12 0zM5.5 17.5L12 24l6.5-6.5-2.7-2.7-3.8 3.8-3.8-3.8-2.7 2.7zM0 12l6.5 6.5 2.7-2.7L5.4 12l3.8-3.8-2.7-2.7L0 12zm24 0l-6.5-6.5-2.7 2.7 3.8 3.8-3.8 3.8 2.7 2.7L24 12zM12 8.6L8.6 12l3.4 3.4 3.4-3.4L12 8.6z"/>
                </svg>
                {t('payWithBinance')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Instagram Link Modal - Enhanced */}
      <Dialog open={showUsernameModal} onOpenChange={(open) => {
        if (!open) {
          setShowUsernameModal(false);
          setInstagramLink("");
          setLinkError("");
        }
      }}>
        <DialogContent className="sm:max-w-md border-border/50 bg-card/95 backdrop-blur-xl">
          <DialogHeader className="space-y-3">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/20">
              <Instagram className="w-7 h-7 text-primary-foreground" />
            </div>
            <DialogTitle className="text-center text-xl font-bold">
              {language === 'es' ? 'Ingresa el enlace de Instagram' : 'Enter Instagram link'}
            </DialogTitle>
            {selectedTier && (
              <p className="text-center text-sm text-muted-foreground">
                {getLinkConfig(selectedTier.linkType).label[language]}
              </p>
            )}
          </DialogHeader>
          
          {selectedTier && (
            <div className="space-y-5 py-2">
              {/* Selected tier info - Enhanced */}
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{selectedTier.serviceTitle}</p>
                      <p className="text-xs text-muted-foreground">{selectedTier.amount.toLocaleString()} unidades</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">${selectedTier.price}</p>
                    <p className="text-xs text-muted-foreground">USD</p>
                  </div>
                </div>
              </div>
              
              {/* Link input - Enhanced */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium">
                  <LinkIcon className="w-4 h-4 text-muted-foreground" />
                  {getLinkConfig(selectedTier.linkType).label[language]}
                </label>
                <div className="relative">
                  <Input
                    placeholder={getLinkConfig(selectedTier.linkType).placeholder}
                    value={instagramLink}
                    onChange={(e) => {
                      const value = e.target.value.slice(0, 500); // Limit length
                      setInstagramLink(value);
                      setLinkError("");
                    }}
                    className={`text-base pr-10 ${linkError ? 'border-destructive focus-visible:ring-destructive' : 'focus-visible:ring-primary'}`}
                    maxLength={500}
                  />
                  {instagramLink && !linkError && validateLink(instagramLink, selectedTier.linkType) && (
                    <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500" />
                  )}
                  {linkError && (
                    <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-destructive" />
                  )}
                </div>
                {linkError && (
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <AlertCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-destructive">{linkError}</p>
                  </div>
                )}
              </div>
              
              {/* Examples - Enhanced */}
              <div className="bg-muted/50 rounded-xl p-4 border border-border/50">
                <p className="text-sm font-medium mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-xs text-primary">?</span>
                  {language === 'es' ? 'Ejemplos válidos:' : 'Valid examples:'}
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  {getLinkConfig(selectedTier.linkType).examples.map((example, i) => (
                    <li key={i} className="flex items-center gap-2 font-mono text-xs bg-background/50 px-3 py-2 rounded-lg border border-border/50">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                      <span className="truncate">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Buttons - Enhanced */}
              <div className="flex gap-3 pt-2">
                <Button 
                  variant="outline" 
                  className="flex-1 h-12"
                  onClick={() => {
                    setShowUsernameModal(false);
                    setInstagramLink("");
                    setSelectedTier(null);
                    setLinkError("");
                  }}
                >
                  {language === 'es' ? 'Volver' : 'Back'}
                </Button>
                <Button 
                  className="flex-1 h-12 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                  onClick={handleContinueToTelegram}
                  disabled={!instagramLink.trim()}
                >
                  <Send className="w-4 h-4 mr-2" />
                  {language === 'es' ? 'Continuar' : 'Continue'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 via-background to-muted/30 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal className="text-center mb-12 md:mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4 shadow-lg shadow-primary/5">
              <Star className="w-4 h-4 fill-primary" />
              {language === 'es' ? 'Testimonios Reales' : 'Real Testimonials'}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{t('testimonialsTitle')}</h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
              {language === 'es' ? '+500 clientes satisfechos en toda Latinoamérica' : '+500 satisfied customers across Latin America'}
            </p>
          </ScrollReveal>
          
          <div className="relative max-w-6xl mx-auto">
            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 z-20 h-12 w-12 rounded-full bg-card/95 backdrop-blur-sm border-2 border-border shadow-xl shadow-black/10 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110 transition-all duration-300"
              onClick={prevSlide}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 z-20 h-12 w-12 rounded-full bg-card/95 backdrop-blur-sm border-2 border-border shadow-xl shadow-black/10 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110 transition-all duration-300"
              onClick={nextSlide}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>

            <div className="overflow-hidden mx-8 md:mx-14 rounded-2xl" ref={carouselRef}>
              <div 
                className="flex transition-all duration-700 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {Array.from({ length: Math.ceil(testimonials.length / itemsPerView) }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0 px-2">
                    <div className={`grid gap-4 md:gap-6 ${itemsPerView === 1 ? 'grid-cols-1' : itemsPerView === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                      {testimonials.slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView).map((testimonial, index) => (
                        <Card 
                          key={index} 
                          className={`bg-card border-2 border-border/50 hover:border-primary/40 shadow-xl shadow-black/5 dark:shadow-black/20 hover:shadow-2xl hover:shadow-primary/10 group ${
                            currentSlide === slideIndex 
                              ? 'opacity-100 translate-y-0' 
                              : 'opacity-0 translate-y-4'
                          }`}
                          style={{
                            transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${index * 100}ms`,
                          }}
                        >
                          <CardContent className="p-5 md:p-6">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className="w-4 h-4 fill-amber-400 text-amber-400 drop-shadow-sm"
                                    style={{
                                      animation: currentSlide === slideIndex ? `fadeSlideIn 0.3s ease-out ${(index * 100) + (i * 50)}ms forwards` : 'none',
                                      opacity: currentSlide === slideIndex ? 1 : 0
                                    }}
                                  />
                                ))}
                              </div>
                              <span className="text-xl drop-shadow-sm">{testimonial.country}</span>
                            </div>
                            <p className="text-sm md:text-base text-muted-foreground mb-5 line-clamp-3 leading-relaxed">"{testimonial.text}"</p>
                            <div className="flex items-center justify-between pt-4 border-t border-border/50">
                              <div className="flex items-center gap-3">
                                <img 
                                  src={testimonial.avatar} 
                                  alt={testimonial.name}
                                  className="w-10 h-10 rounded-full object-cover border-2 border-border group-hover:scale-110 group-hover:border-primary transition-all duration-300"
                                />
                                <span className="font-semibold text-sm">{testimonial.name}</span>
                              </div>
                              <span className="text-xs text-primary font-bold bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">+{testimonial.followers}</span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: maxSlide + 1 }).map((_, index) => (
                <button
                  key={index}
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    currentSlide === index 
                      ? 'bg-primary w-8 shadow-lg shadow-primary/30' 
                      : 'bg-muted-foreground/20 w-2.5 hover:bg-muted-foreground/40 hover:scale-125'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
