import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Youtube, ArrowUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface FooterProps {
  logo?: string;
}

const Footer = ({ logo }: FooterProps) => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { label: t.nav.wings, href: "#wings" },
    { label: t.nav.floorPlans, href: "#floor-plans" },
    { label: t.nav.amenities, href: "#amenities" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.location, href: "#location" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              {logo ? (
                <img src="@/assets/amenities.jpg" alt={t.companyName} className="h-12 w-auto object-contain" />
              ) : (
                <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center">
                  <span className="font-display text-primary text-xl font-bold">श्री</span>
                </div>
              )
              }
              <div>
                <h3 className="font-display text-lg font-bold">{t.companyName}</h3>
                <p className="text-xs text-primary-foreground/70">{t.projectName}</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-6">
              {t.footer.description}
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">{t.footer.quickLinks}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6">{t.footer.contactUs}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div>+91 9921664459</div>
                  <div>+91 9168449999</div>
                  <div>+91 7666508525</div>
                  <div>+91 9822393987</div>
                  <div>+91 7517884545</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div>royalsynergy23@gmail.com</div>
                  <div>sales@royalsynergy.com</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  Survey No. 117, Uma Nagari, In front of Sharad Pawar School,<br />
                  Shri Chatrapati Sambhaji Maharaj Chowk,<br />
                  Solapur, Maharashtra - 413001
                </div>
              </li>
            </ul>
          </div>

          {/* RERA Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6">{t.footer.legal}</h4>
            <div className="bg-primary-foreground/10 rounded-xl p-4 mb-4">
              <div className="text-amber-400 text-sm font-medium mb-1">{t.footer.reraRegistration}</div>
              <div className="font-mono text-lg">{t.reraNo}</div>
            </div>
            <p className="text-primary-foreground/60 text-sm">
              {t.footer.reraNote}
              <a href="https://maharera.mahaonline.gov.in" className="text-amber-400 hover:underline ml-1">
                maharera.mahaonline.gov.in
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/60 text-sm text-center md:text-left">
            {t.footer.copyright} | 
            <a href="#" className="hover:text-amber-400 ml-1">{t.footer.privacyPolicy}</a> | 
            <a href="#" className="hover:text-amber-400 ml-1">{t.footer.terms}</a>
          </p>
          
          {/* Scroll to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center hover:bg-accent/90 transition-colors"
          >
            <ArrowUp className="w-5 h-5 text-accent-foreground" />
          </motion.button>
        </div>
      </div>

      {/* Sticky Enquiry Button (Mobile) */}
      <div className="fixed bottom-4 left-4 right-4 md:hidden z-40">
        <a
          href="#contact"
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold py-4 rounded-xl shadow-lg"
        >
          <Phone className="w-5 h-5" />
          {t.contact.enquireNow}
        </a>
      </div>
    </footer>
  );
};

export default Footer;
