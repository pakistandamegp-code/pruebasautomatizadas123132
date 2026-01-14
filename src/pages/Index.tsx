import { Link } from "react-router-dom";
import { Zap, Users, Heart, Eye, Star, ChevronRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState, useEffect } from "react";
import { siteConfig } from "@/config/site";
import { ScrollReveal } from "@/hooks/useScrollReveal";

// Animated counter hook
const useCounter = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);
  
  return count;
};

const Index = () => {
  const { t, language } = useLanguage();

  const stats = [
    { value: 500, suffix: '+', label: language === 'es' ? 'Clientes' : 'Customers', icon: Users },
    { value: 10, suffix: 'K+', label: language === 'es' ? 'Pedidos' : 'Orders', icon: Heart },
    { value: 100, suffix: '%', label: language === 'es' ? 'Satisfacción' : 'Satisfaction', icon: Star },
    { value: 24, suffix: '/7', label: language === 'es' ? 'Soporte' : 'Support', icon: Zap },
  ];

  const services = [
    { name: language === 'es' ? 'Seguidores' : 'Followers', price: '$1', icon: Users },
    { name: 'Likes', price: '$1', icon: Heart },
    { name: language === 'es' ? 'Vistas' : 'Views', price: '$1', icon: Eye },
  ];

  const features = [
    language === 'es' ? 'Entrega en minutos' : 'Delivery in minutes',
    language === 'es' ? 'Soporte 24/7' : '24/7 Support',
    language === 'es' ? 'Pago con Binance' : 'Binance payment',
  ];

  return (
    <div>
      {/* Last Updated Banner */}
      <div className="bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border-b border-border">
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-center">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-card/80 backdrop-blur-sm border border-border shadow-sm">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs sm:text-sm text-muted-foreground font-medium">
                {language === 'es' ? 'Actualizado' : 'Updated'}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-foreground">
                {siteConfig.lastUpdate}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-secondary/8" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Title */}

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 animate-fade-in">
              <span className="text-primary">Cuentas Free</span>
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground mb-4 sm:mb-6">
              {t('heroTitle')}
            </p>

            {/* Subtitle */}
            <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 px-2">
              {t('heroSubtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-10 sm:mb-14 px-4">
              <Button 
                asChild 
                size="lg" 
                className="gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 border border-primary/20 transition-all duration-300 hover:scale-105 text-sm sm:text-base h-12 px-8"
              >
                <Link to="/servicios">
                  {t('viewServices')}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg"
                variant="outline"
                className="gap-2 border-2 border-border/80 bg-card/50 backdrop-blur-sm hover:bg-card hover:border-primary/40 text-foreground shadow-lg shadow-black/5 hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm sm:text-base h-12 px-8"
              >
                <Link to="/comunidad">{t('joinCommunity')}</Link>
              </Button>
            </div>

            {/* Features List */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 px-2">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm sm:text-base text-muted-foreground">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="h-3 w-3 text-primary" />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 sm:py-20 md:py-24">
        {/* Background with subtle pattern */}
        <div className="absolute inset-0 bg-muted/50 dark:bg-muted/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-background/50 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <StatCard {...stat} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Services Preview */}
      <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/3 to-background" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
              {language === 'es' ? 'Servicios Populares' : 'Popular Services'}
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              {language === 'es' ? 'Desde $1 USD' : 'Starting at $1 USD'}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-2xl mx-auto mb-10 sm:mb-12">
            {services.map((service, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <Card className="text-center hover:border-primary/50 transition-all duration-300 bg-card backdrop-blur shadow-lg hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 border-2 border-border">
                  <CardContent className="p-4 sm:p-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4">
                      <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                    <p className="font-semibold text-sm sm:text-base mb-1">{service.name}</p>
                    <p className="text-xs sm:text-sm text-primary font-bold">{service.price}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300} className="text-center">
            <Button 
              asChild 
              size="lg"
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105 h-12 px-8"
            >
              <Link to="/servicios">
                {language === 'es' ? 'Ver todos los servicios' : 'View all services'}
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>

      {/* Partners Carousel */}
      <section className="relative py-14 sm:py-16 md:py-20">
        <div className="absolute inset-0 bg-card dark:bg-muted/20" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <p className="text-center text-xs sm:text-sm text-muted-foreground mb-8 sm:mb-10 uppercase tracking-widest font-medium">
              {language === 'es' ? 'Socios con los que trabajamos' : 'Partners we work with'}
            </p>
          </ScrollReveal>
          <div className="flex justify-center gap-6 sm:gap-10 md:gap-16 flex-wrap">
            {/* Binance */}
            <ScrollReveal delay={100}>
              <div className="flex items-center gap-2 sm:gap-3 px-4 py-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-all duration-300 hover:scale-105">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500" viewBox="0 0 126.61 126.61" fill="currentColor">
                  <path d="M38.73 53.2l24.59-24.58 24.6 24.6 14.3-14.31L63.32 0l-38.9 38.9zM0 63.31L14.3 49l14.31 14.31-14.31 14.3zM38.73 73.41l24.59 24.59 24.6-24.6 14.31 14.29-38.9 38.91-38.91-38.88zM98 63.31L112.3 49l14.31 14.3-14.31 14.32zM77.83 63.3L63.32 48.78 52.59 59.51l-1.24 1.23-2.54 2.54 14.51 14.5 14.51-14.47z"/>
                </svg>
                <span className="font-bold text-sm sm:text-lg text-amber-600 dark:text-amber-400">Binance</span>
              </div>
            </ScrollReveal>
            {/* Telegram */}
            <ScrollReveal delay={200}>
              <div className="flex items-center gap-2 sm:gap-3 px-4 py-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 hover:bg-sky-500/20 transition-all duration-300 hover:scale-105">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-sky-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.015-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.751-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.015 3.333-1.386 4.025-1.627 4.477-1.635.099-.002.321.023.465.141.121.1.155.234.17.331.015.098.034.32.019.494z"/>
                </svg>
                <span className="font-bold text-sm sm:text-lg text-sky-600 dark:text-sky-400">Telegram</span>
              </div>
            </ScrollReveal>
            {/* Instagram */}
            <ScrollReveal delay={300}>
              <div className="flex items-center gap-2 sm:gap-3 px-4 py-3 rounded-2xl bg-pink-500/10 border border-pink-500/20 hover:bg-pink-500/20 transition-all duration-300 hover:scale-105">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
                <span className="font-bold text-sm sm:text-lg text-pink-600 dark:text-pink-400">Instagram</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 dark:from-primary/5 dark:to-secondary/5" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/8 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              {language === 'es' ? '¿Listo para ser parte de nuestra familia?' : 'Ready to join our family?'}
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg mb-8 sm:mb-10 max-w-lg mx-auto">
              {language === 'es' 
                ? 'Únete a nuestra comunidad y crece con nosotros' 
                : 'Join our community and grow with us'}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <Button
              size="lg"
              onClick={() => window.open("https://t.me/chatfree2026", "_blank")}
              className="gap-3 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105 h-14 px-10 text-base"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.015-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.751-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.015 3.333-1.386 4.025-1.627 4.477-1.635.099-.002.321.023.465.141.121.1.155.234.17.331.015.098.034.32.019.494z"/>
              </svg>
              {language === 'es' ? 'Unirse al Chat' : 'Join Chat'}
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

// Stat Card Component with animation
const StatCard = ({ value, suffix, label, icon: Icon }: { 
  value: number; 
  suffix: string; 
  label: string; 
  icon: typeof Users;
}) => {
  const count = useCounter(value);
  
  return (
    <div className="text-center p-5 sm:p-6 md:p-8 rounded-2xl bg-card border-2 border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-primary/30">
      <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
      </div>
      <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">
        {count}{suffix}
      </div>
      <p className="text-xs sm:text-sm md:text-base text-muted-foreground font-medium">{label}</p>
    </div>
  );
};

export default Index;