import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";

// Official Telegram icon SVG
const TelegramIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);

export const AnnouncementBanner = () => {
  const [showBanner, setShowBanner] = useState(siteConfig.announcement?.show ?? false);
  const { language } = useLanguage();

  const announcementMessage = language === 'es' 
    ? siteConfig.announcement?.message 
    : siteConfig.announcement?.messageEn;

  if (!showBanner) return null;

  return (
    <div className="bg-primary text-primary-foreground py-2 px-2 sm:px-4">
      <div className="container mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <p className="text-[11px] sm:text-sm font-medium flex-1 text-center leading-tight">
          <span className="hidden xs:inline">{announcementMessage}</span>
          <span className="xs:hidden">
            {language === 'es' ? '⚠️ Nuevo chat de Telegram' : '⚠️ New Telegram chat'}
          </span>
          <a 
            href={siteConfig.telegram.chat}
            target="_blank"
            rel="noopener noreferrer"
            className="underline ml-1 sm:ml-2 font-bold hover:opacity-80"
          >
            {language === 'es' ? '¡Unirse ahora!' : 'Join now!'}
          </a>
        </p>
        <Button
          variant="ghost"
          size="icon"
          className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground hover:bg-primary-foreground/20 shrink-0"
          onClick={() => setShowBanner(false)}
        >
          <X className="h-3 w-3 sm:h-4 sm:w-4" />
        </Button>
      </div>
    </div>
  );
};

const FloatingTelegram = () => {
  const { language } = useLanguage();

  return (
    <a
      href={siteConfig.telegram.chat}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="relative">
        {/* Pulse animation */}
        <div className="absolute inset-0 bg-[#0088cc] rounded-full animate-ping opacity-25" />
        
        {/* Button */}
        <div className="relative flex items-center justify-center w-14 h-14 bg-[#0088cc] hover:bg-[#0077b5] rounded-full shadow-lg transition-all duration-300 hover:scale-110">
          <TelegramIcon className="h-7 w-7 text-white" />
        </div>

        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="bg-card text-card-foreground text-sm px-3 py-2 rounded-lg shadow-lg whitespace-nowrap border border-border">
            {language === 'es' ? '¡Únete al chat!' : 'Join the chat!'}
          </div>
        </div>
      </div>
    </a>
  );
};

export default FloatingTelegram;
