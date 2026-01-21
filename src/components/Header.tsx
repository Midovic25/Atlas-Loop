import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Globe, User, LogIn } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import logoAtlasloop from '@/assets/logo-atlasloop.jpeg';

interface HeaderProps {
  onScrollToFooter: () => void;
}

export default function Header({ onScrollToFooter }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const { user, isAuthenticated, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: t.home, href: '/', action: undefined },
    { label: t.aboutUs, href: '/about', action: undefined },
    { label: t.contactUs, href: undefined, action: onScrollToFooter },
  ];

  return (
    <header className="bg-gradient-to-r from-primary via-atlas-emerald to-atlas-teal shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Left side: Menu Button */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-primary-foreground hover:bg-white/20"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">{t.menu}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side={lang === 'ar' ? 'right' : 'left'} className="w-80 bg-card">
              <SheetHeader className="border-b pb-4 mb-4">
                <SheetTitle className="flex items-center gap-3">
                  <img
                    src={logoAtlasloop}
                    alt="ATLAS LOOP"
                    className="h-10 w-auto rounded"
                  />
                  <span className="text-primary font-bold">ATLAS LOOP</span>
                </SheetTitle>
              </SheetHeader>
              <nav className="space-y-2">
                {menuItems.map((item, index) => (
                  <div key={index}>
                    {item.href ? (
                      <Link
                        to={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-secondary transition-colors font-medium"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        onClick={() => {
                          item.action?.();
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-secondary transition-colors font-medium w-full text-left"
                      >
                        {item.label}
                      </button>
                    )}
                  </div>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Center: Logo and Title */}
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-white rounded-lg p-1.5 shadow-md">
              <img
                src={logoAtlasloop}
                alt="ATLAS LOOP Logo"
                className="h-10 w-auto"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-primary-foreground tracking-wide">
                {t.title}
              </h1>
              <p className="text-xs text-primary-foreground/80">{t.subtitle}</p>
            </div>
          </Link>

          {/* Right side: Language Toggle + Auth */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
              className="text-primary-foreground hover:bg-white/20 border border-white/30"
            >
              <Globe className="w-4 h-4 mr-1" />
              <span className="font-medium">{lang === 'fr' ? 'عربي' : 'FR'}</span>
            </Button>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary-foreground hover:bg-white/20"
                  >
                    <User className="w-4 h-4 mr-1" />
                    <span className="hidden sm:inline">{user?.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={logout}>{t.logout}</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary-foreground hover:bg-white/20"
                  >
                    <LogIn className="w-4 h-4 mr-1" />
                    <span className="hidden sm:inline">{t.login}</span>
                  </Button>
                </Link>
                <Link to="/register">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="bg-white text-primary hover:bg-white/90 font-medium"
                  >
                    {t.register}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
