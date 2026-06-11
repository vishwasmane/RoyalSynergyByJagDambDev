import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, Calendar, ArrowRight, Shield, Building, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-building.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt={`${t.projectName} - Premium Residential Towers`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-32 right-20 w-32 h-32 bg-accent/20 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-32 left-20 w-48 h-48 bg-accent/10 rounded-full blur-3xl"
        animate={{ y: [0, 20, 0], scale: [1, 0.9, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {/* RERA Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-4 py-2 mb-6"
          >
            <Shield className="w-4 h-4 text-gold-light" />
            <span className="text-gold-light text-sm font-semibold">{t.reraApproved} | {t.reraNo}</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight"
          >
            {t.hero.title1}<br />
            <span className="text-gradient-gold">{t.hero.title2}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-primary-foreground/80 mb-8 max-w-xl"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Key Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-6 mb-10"
          >
            <div className="flex items-center gap-2 text-primary-foreground/90">
              <Building className="w-5 h-5 text-gold-light" />
              <span>{t.hero.floors}</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/90">
              <MapPin className="w-5 h-5 text-gold-light" />
              <span>{t.hero.primeLocation}</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/90">
              <Shield className="w-5 h-5 text-gold-light" />
              <span>{t.hero.earthquakeResistant}</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap gap-4 mb-32"
          >
            <Button variant="hero" size="lg" onClick={() => scrollToSection("#contact")}>
              <Calendar className="w-5 h-5" />
              {t.hero.bookVisit}
            </Button>
            <Button variant="heroOutline" size="lg">
              <Download className="w-5 h-5" />
              {t.hero.downloadBrochure}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="text-primary-foreground hover:text-gold-light"
              onClick={() => scrollToSection("#wings")}
            >
              {t.hero.exploreProject}
              <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border"
      >
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "150+", label: t.hero.happyFamilies },
              { value: "95%", label: t.hero.unitsSold },
              { value: "Dec 2026", label: t.hero.possession },
              { value: "₹65L", label: t.hero.startingPrice },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-2xl md:text-3xl font-bold text-accent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
