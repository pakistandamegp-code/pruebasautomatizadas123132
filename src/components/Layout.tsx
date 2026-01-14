import { useState, useEffect, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Home, Instagram, Lock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import logo from "@/assets/logo.png";
import FloatingTelegram, { AnnouncementBanner } from "@/components/FloatingTelegram";
import SettingsDropdown from "@/components/SettingsDropdown";
import { siteConfig } from "@/config/site";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(true);
  const { t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const savedPref = localStorage.getItem('showFloatingButton');
    if (savedPref !== null) {
      setShowFloatingButton(savedPref === 'true');
    }
  }, []);

  const navItems = [
    { key: 'home', path: '/', icon: Home },
    { key: 'services', path: '/servicios', icon: Instagram },
    { key: 'giveaways', path: '/regalos', icon: Lock },
    { key: 'community', path: '/comunidad', icon: Users },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Announcement Banner */}
      <AnnouncementBanner />
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="Logo" className="h-10 w-10 rounded-full" />
              <span className="font-bold text-lg hidden sm:block">Cuentas Free</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.path}
                  className={`text-sm font-medium transition-colors ${
                    isActive(item.path) 
                      ? 'text-primary' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {t(item.key)}
                </Link>
              ))}
            </nav>

            {/* Controls */}
            <div className="flex items-center gap-1">
              <SettingsDropdown 
                showFloatingButton={showFloatingButton}
                setShowFloatingButton={setShowFloatingButton}
              />

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Nav */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t border-border">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.path}
                  className={`block py-3 text-sm font-medium ${
                    isActive(item.path) ? 'text-primary' : 'text-muted-foreground'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.key)}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Floating Telegram Button */}
      {showFloatingButton && <FloatingTelegram />}

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col items-center text-center gap-6">
            {/* Clickable Logo - Opens Large */}
            <Dialog>
              <DialogTrigger asChild>
                <button className="group cursor-pointer transition-transform duration-300 hover:scale-110 focus:outline-none">
                  <img 
                    src={logo} 
                    alt="Logo" 
                    className="h-16 w-16 rounded-2xl border-2 border-border shadow-lg group-hover:shadow-xl group-hover:border-primary/50 transition-all duration-300" 
                  />
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md flex items-center justify-center bg-background/95 backdrop-blur-sm border-border">
                <img 
                  src={logo} 
                  alt="Cuentas Free Logo" 
                  className="w-64 h-64 rounded-3xl border-2 border-border shadow-2xl" 
                />
              </DialogContent>
            </Dialog>

            {/* Brand Name */}
            <h3 className="font-bold text-xl text-foreground">Cuentas Free</h3>

            {/* Navigation Links - Styled Buttons */}
            <nav className="flex flex-wrap items-center justify-center gap-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.key}
                    to={item.path}
                    className="group flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 hover:bg-primary/10 border border-border hover:border-primary/30 text-sm text-muted-foreground hover:text-primary transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{t(item.key)}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Divider */}
            <div className="w-full max-w-sm h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            {/* Copyright */}
            <p className="text-xs text-muted-foreground">
              © 2023-2026 Cuentas Free · {t('home') === 'Inicio' ? 'Todos los derechos reservados' : 'All rights reserved'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
