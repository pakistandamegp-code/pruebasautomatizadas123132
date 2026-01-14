import { useState, useEffect } from "react";
import { Settings, Moon, Sun, Globe, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { useLanguage } from "@/contexts/LanguageContext";

interface SettingsDropdownProps {
  showFloatingButton: boolean;
  setShowFloatingButton: (show: boolean) => void;
}

const SettingsDropdown = ({ showFloatingButton, setShowFloatingButton }: SettingsDropdownProps) => {
  const { language, setLanguage, t } = useLanguage();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    setIsDark(savedTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    document.documentElement.classList.toggle('dark', newIsDark);
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light');
  };

  const handleFloatingButtonToggle = (checked: boolean) => {
    setShowFloatingButton(checked);
    localStorage.setItem('showFloatingButton', checked ? 'true' : 'false');
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Settings className="h-4 w-4" />
          <span className="sr-only">{t('settings')}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>{t('settings')}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {/* Dark Mode Toggle */}
        <DropdownMenuItem 
          className="flex items-center justify-between cursor-pointer"
          onSelect={(e) => e.preventDefault()}
        >
          <div className="flex items-center gap-2">
            {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            <span>{t('darkMode')}</span>
          </div>
          <Switch 
            checked={isDark} 
            onCheckedChange={toggleTheme}
          />
        </DropdownMenuItem>

        {/* Language Toggle */}
        <DropdownMenuItem 
          className="flex items-center justify-between cursor-pointer"
          onSelect={(e) => e.preventDefault()}
        >
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            <span>{t('language')}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs"
            onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
          >
            {language === 'es' ? 'ES 🇪🇸' : 'EN 🇺🇸'}
          </Button>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Floating Button Toggle */}
        <DropdownMenuItem 
          className="flex items-center justify-between cursor-pointer"
          onSelect={(e) => e.preventDefault()}
        >
          <div className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            <span>{t('showFloatingButton')}</span>
          </div>
          <Switch 
            checked={showFloatingButton} 
            onCheckedChange={handleFloatingButtonToggle}
          />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SettingsDropdown;
