import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Target, Lightbulb, Leaf, Handshake, Eye, Recycle, Globe, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import logoAtlasloop from '@/assets/logo-atlasloop.jpeg';

export default function About() {
  const { t, lang } = useLanguage();

  const values = [
    {
      icon: Lightbulb,
      title: t.innovation,
      description: t.innovationText,
      color: 'from-atlas-orange to-amber-500',
    },
    {
      icon: Leaf,
      title: t.sustainabilityValue,
      description: t.sustainabilityValueText,
      color: 'from-primary to-atlas-emerald',
    },
    {
      icon: Handshake,
      title: t.partnership,
      description: t.partnershipText,
      color: 'from-atlas-blue to-cyan-500',
    },
    {
      icon: Eye,
      title: t.transparency,
      description: t.transparencyText,
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const stats = [
    { value: '250+', label: lang === 'fr' ? 'Entreprises Partenaires' : 'شركة شريكة' },
    { value: '15K', label: lang === 'fr' ? 'Tonnes Valorisées' : 'طن مُعاد تدويره' },
    { value: '45%', label: lang === 'fr' ? 'Réduction CO₂' : 'تخفيض CO₂' },
    { value: '12', label: lang === 'fr' ? 'Régions Couvertes' : 'منطقة مغطاة' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary via-atlas-emerald to-atlas-teal py-6">
        <div className="max-w-7xl mx-auto px-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.backToHome}
          </Link>
          <div className="flex items-center gap-4">
            <div className="bg-white rounded-xl p-3 shadow-lg">
              <img src={logoAtlasloop} alt="ATLAS LOOP" className="h-16 w-auto" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-primary-foreground">{t.aboutTitle}</h1>
              <p className="text-primary-foreground/80">{t.subtitle}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-atlas-teal mb-6">
            <Recycle className="w-10 h-10 text-primary-foreground" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {lang === 'fr'
              ? 'Transformer les Déchets en Ressources'
              : 'تحويل النفايات إلى موارد'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {lang === 'fr'
              ? "Nous créons un écosystème où chaque déchet industriel trouve une seconde vie, contribuant à une économie plus durable et plus forte."
              : 'نحن ننشئ نظامًا بيئيًا حيث تجد كل نفاية صناعية حياة ثانية، مما يساهم في اقتصاد أكثر استدامة وقوة.'}
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-atlas-teal flex items-center justify-center">
                  <Target className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">{t.ourVision}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{t.visionText}</p>
            </div>

            {/* Mission */}
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-atlas-blue to-cyan-500 flex items-center justify-center">
                  <Globe className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">{t.ourMission}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{t.missionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">{t.ourValues}</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {lang === 'fr'
                ? 'Les valeurs qui guident notre action quotidienne'
                : 'القيم التي توجه عملنا اليومي'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-md border border-border hover:shadow-lg transition-shadow text-center"
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-4`}
                >
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-primary/10 via-atlas-teal/10 to-atlas-emerald/10 rounded-2xl p-8 md:p-12 border border-primary/20">
            <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              {lang === 'fr' ? 'Rejoignez le Mouvement' : 'انضم إلى الحركة'}
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              {lang === 'fr'
                ? "Devenez acteur du changement et participez à la construction d'une industrie circulaire au Maroc."
                : 'كن فاعلاً في التغيير وشارك في بناء صناعة دائرية في المغرب.'}
            </p>
            <Link to="/">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                {lang === 'fr' ? 'Commencer Maintenant' : 'ابدأ الآن'}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-background/60">
            © {new Date().getFullYear()} ATLASLOOP. {t.allRightsReserved}
          </p>
        </div>
      </footer>
    </div>
  );
}
