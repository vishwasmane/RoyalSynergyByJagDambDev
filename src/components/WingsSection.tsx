import { motion } from "framer-motion";
import { Building2, Car, Users, Zap, Home, Store } from "lucide-react";
import { Button } from "@/components/ui/button";

const wings = [
  {
    name: "Wing A",
    subtitle: "Residential Excellence",
    floors: 12,
    units: 48,
    type: "Residential",
    configurations: ["2 BHK (850-1050 sq.ft)", "3 BHK (1200-1450 sq.ft)"],
    features: ["Panoramic Views", "Private Balconies", "Modular Kitchen Ready"],
    amenities: ["2 High-Speed Lifts", "Covered Parking", "24/7 Security"],
    availability: "75% Sold",
    icon: Home,
  },
  {
    name: "Wing B",
    subtitle: "Commercial & Residential",
    floors: 12,
    units: 72,
    type: "Mixed Use",
    configurations: ["Shops (250-500 sq.ft)", "Offices (400-800 sq.ft)", "2 BHK Apartments"],
    features: ["Double Height Retail", "Wide Corridors", "Dedicated Service Lift"],
    amenities: ["3 High-Speed Lifts", "Visitor Parking", "Loading Bay"],
    availability: "60% Sold",
    icon: Store,
  },
];

const WingsSection = () => {
  return (
    <section id="wings" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Our Towers
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Wing A & Wing B
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Two magnificent towers designed for modern living. Choose between premium 
            residences in Wing A or the vibrant mixed-use spaces in Wing B.
          </p>
        </motion.div>

        {/* Wings Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {wings.map((wing, index) => (
            <motion.div
              key={wing.name}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow group"
            >
              {/* Header */}
              <div className="bg-gradient-navy p-8 text-primary-foreground relative overflow-hidden">
                <motion.div
                  className="absolute -top-10 -right-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <wing.icon className="w-10 h-10 text-gold-light" />
                    <span className="bg-accent/20 text-gold-light px-3 py-1 rounded-full text-sm font-medium">
                      {wing.availability}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl font-bold">{wing.name}</h3>
                  <p className="text-primary-foreground/80">{wing.subtitle}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 border-b border-border">
                <div className="p-4 text-center border-r border-border">
                  <Building2 className="w-5 h-5 mx-auto mb-2 text-accent" />
                  <div className="font-bold text-foreground">{wing.floors}</div>
                  <div className="text-xs text-muted-foreground">Floors</div>
                </div>
                <div className="p-4 text-center border-r border-border">
                  <Users className="w-5 h-5 mx-auto mb-2 text-accent" />
                  <div className="font-bold text-foreground">{wing.units}</div>
                  <div className="text-xs text-muted-foreground">Units</div>
                </div>
                <div className="p-4 text-center">
                  <Zap className="w-5 h-5 mx-auto mb-2 text-accent" />
                  <div className="font-bold text-foreground">{wing.type}</div>
                  <div className="text-xs text-muted-foreground">Type</div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Configurations */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Available Configurations</h4>
                  <div className="flex flex-wrap gap-2">
                    {wing.configurations.map((config) => (
                      <span
                        key={config}
                        className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
                      >
                        {config}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {wing.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Amenities */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Wing Amenities</h4>
                  <ul className="space-y-2">
                    {wing.amenities.map((amenity) => (
                      <li key={amenity} className="flex items-center gap-2 text-muted-foreground">
                        <Car className="w-4 h-4 text-accent" />
                        {amenity}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button variant="gold" className="w-full">
                  View {wing.name} Details
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WingsSection;
