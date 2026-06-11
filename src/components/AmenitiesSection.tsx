import { motion } from "framer-motion";
import {
  Shield,
  Zap,
  Car,
  Dumbbell,
  TreePine,
  Baby,
  Building,
  Wifi,
  Camera,
  Flame,
  Droplets,
  BatteryCharging,
} from "lucide-react";
import amenitiesImage from "@/assets/amenities.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const AmenitiesSection = () => {
  const { t } = useLanguage();

  const amenities = [
    { icon: Shield, ...t.amenities.items.security, featured: false },
    { icon: Zap, ...t.amenities.items.powerBackup, featured: false },
    { icon: Car, ...t.amenities.items.coveredParking, featured: true },
    { icon: BatteryCharging, ...t.amenities.items.evCharging, featured: true },
    { icon: Dumbbell, ...t.amenities.items.gym, featured: false },
    { icon: TreePine, ...t.amenities.items.gardens, featured: false },
    { icon: Baby, ...t.amenities.items.kidsPlay, featured: false },
    { icon: Building, ...t.amenities.items.clubhouse, featured: false },
    { icon: Wifi, ...t.amenities.items.internet, featured: false },
    { icon: Camera, ...t.amenities.items.cctv, featured: false },
    { icon: Flame, ...t.amenities.items.fireSafety, featured: false },
    { icon: Droplets, ...t.amenities.items.water, featured: false },
  ];

  return (
    <section id="amenities" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            {t.amenities.title}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            {t.amenities.subtitle}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t.amenities.description}
          </p>
        </motion.div>

        {/* Featured Amenities with Images */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Covered Parking */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl overflow-hidden shadow-elevated group"
          >
            <div className="aspect-video relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800&auto=format&fit=crop"
                alt={t.amenities.items.coveredParking.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                    <Car className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">{t.amenities.items.coveredParking.title}</h3>
                    <p className="text-sm text-muted-foreground">{t.amenities.items.coveredParking.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* EV Charging */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl overflow-hidden shadow-elevated group"
          >
            <div className="aspect-video relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&auto=format&fit=crop"
                alt={t.amenities.items.evCharging.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                    <BatteryCharging className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">{t.amenities.items.evCharging.title}</h3>
                    <p className="text-sm text-muted-foreground">{t.amenities.items.evCharging.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Featured Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-16 rounded-2xl overflow-hidden shadow-elevated"
        >
          <img
            src={amenitiesImage}
            alt={`Premium amenities at ${t.projectName}`}
            className="w-full h-auto"
          />
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {amenities.filter(a => !a.featured).map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-card rounded-xl p-6 shadow-soft hover:shadow-card transition-all group cursor-pointer"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <amenity.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{amenity.title}</h3>
              <p className="text-sm text-muted-foreground">{amenity.description}</p>
            </motion.div>
          ))}
        </div>

        {/* RERA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-navy rounded-2xl p-8 md:p-12 text-center"
        >
          <Shield className="w-16 h-16 mx-auto mb-6 text-amber-400" />
          <h3 className="font-display text-3xl font-bold text-slate-50 mb-4">
            {t.amenities.reraTitle}
          </h3>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            {t.amenities.reraDescription}
          </p>
          <div className="inline-flex items-center gap-3 bg-slate-700/50 rounded-full px-6 py-3">
            <span className="text-amber-400 font-semibold">RERA No:</span>
            <span className="text-slate-50 font-mono">{t.reraNo}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
