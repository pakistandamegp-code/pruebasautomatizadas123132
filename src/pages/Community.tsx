import { Gift, RefreshCw, Users, Shield, Zap, Send, Sparkles, Star, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/config/site";
import logo from "@/assets/logo.png";

const Community = () => {
  const { t, language } = useLanguage();

  const channels = [
    {
      titleKey: 'mainChannel',
      descKey: 'offersAndBins',
      url: siteConfig.telegram.private,
      gradient: 'from-[#0088cc] to-[#0077b5]',
      members: '1.1K',
    },
    {
      titleKey: 'freeAccounts',
      descKey: 'freeContent',
      url: 'https://t.me/Freenew1',
      gradient: 'from-[#0088cc]/90 to-[#0066aa]',
      members: '1.6K',
    },
  ];

  const features = [
    { icon: Zap, text: language === 'es' ? 'Ofertas diarias' : 'Daily offers' },
    { icon: Shield, text: language === 'es' ? 'Comunidad verificada' : 'Verified community' },
    { icon: Users, text: language === 'es' ? '+500 clientes' : '+500 customers' },
    { icon: Star, text: language === 'es' ? 'Contenido exclusivo' : 'Exclusive content' },
  ];

  const benefits = [
    { icon: Gift, title: language === 'es' ? 'Ofertas Exclusivas' : 'Exclusive Offers', desc: language === 'es' ? 'Descuentos solo para miembros' : 'Member-only discounts' },
    { icon: Zap, title: language === 'es' ? 'Actualizaciones' : 'Updates', desc: language === 'es' ? 'Nuevos servicios primero' : 'New services first' },
    { icon: Sparkles, title: language === 'es' ? 'Contenido Premium' : 'Premium Content', desc: language === 'es' ? 'Acceso a bins y cuentas' : 'Access to bins & accounts' },
    { icon: MessageCircle, title: language === 'es' ? 'Soporte Directo' : 'Direct Support', desc: language === 'es' ? 'Atención prioritaria' : 'Priority attention' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Send className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Telegram</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">{t('communityTitle')}</span>
            </h1>
            
            <p className="text-muted-foreground mb-6 text-sm md:text-base">
              {t('communitySubtitle')}
            </p>
            
            {/* Links Updated Notice */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border shadow-md mb-8">
              <RefreshCw className="h-4 w-4 text-primary" />
              <span className="text-xs md:text-sm font-medium">{t('linksUpdated')}</span>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors duration-200"
                >
                  <feature.icon className="w-5 h-5 text-primary" />
                  <span className="text-xs md:text-sm text-muted-foreground">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Channels Section */}
      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-2xl mx-auto">
            {channels.map((channel) => (
              <Card 
                key={channel.titleKey} 
                className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`bg-gradient-to-br ${channel.gradient} p-6 md:p-8 text-white`}>
                  <div className="text-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mb-4 overflow-hidden">
                      <img src={logo} alt="Cuentas Free" className="w-12 h-12 md:w-14 md:h-14 rounded-full" />
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold mb-1">{t(channel.titleKey)}</h2>
                    <p className="text-white/80 text-xs md:text-sm mb-1">{t(channel.descKey)}</p>
                    <p className="text-white/60 text-xs mb-4">{channel.members} {language === 'es' ? 'miembros' : 'members'}</p>
                    <Button
                      size="default"
                      className="bg-white text-foreground hover:bg-white/90 font-bold shadow-lg transition-colors"
                      onClick={() => window.open(channel.url, "_blank")}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      {t('join')}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-10 md:py-14 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-xl md:text-2xl font-bold mb-2">
              {language === 'es' ? '¿Por qué unirse?' : 'Why join?'}
            </h2>
            <p className="text-muted-foreground text-sm">
              {language === 'es' ? 'Beneficios exclusivos para miembros' : 'Exclusive benefits for members'}
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-3xl mx-auto">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="p-4 rounded-xl bg-card border border-border/50 text-center hover:border-primary/30 transition-colors duration-200"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 rounded-xl bg-primary/10 flex items-center justify-center">
                  <benefit.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Community;