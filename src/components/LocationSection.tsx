import { motion } from "framer-motion";
import {
  MapPin,
  School,
  Hospital,
  ShoppingBag,
  Train,
  TreePine,
  Building2,
  Plane,
  Clock,
} from "lucide-react";

const nearbyPlaces = [
  { icon: School, name: "Sharadchandra Pawar School", distance: "0.1 km", time: "2 min" },
  { icon: Hospital, name: "Shaswat Hospital", distance: "0.1 km", time: "2 min" },
  { icon: ShoppingBag, name: "E-Square Mall", distance: "1 km", time: "5 min" },
  { icon: Train, name: "Bus Stand", distance: "850m", time: "3 min" },
  { icon: TreePine, name: "City Park", distance: "1.5 km", time: "4 min" },
  { icon: Building2, name: "Future IT Park", distance: "5 km", time: "10 min" },
  { icon: Plane, name: "International Airport", distance: "8 km", time: "30 min" },
  { icon: Train, name: "Railway Station", distance: "2 km", time: "10 min" },
];

const LocationSection = () => {
  return (
    <section id="location" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Prime Location
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Location & Connectivity
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Strategically located with excellent connectivity to all major landmarks. 
            Everything you need is just minutes away.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden shadow-elevated h-[500px]"
          >
            {
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d475.1708754130722!2d75.89274038644047!3d17.68011470327068!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc5d1006f2f9e2b%3A0xa713b86624f0756c!2sShree%20Jagadamb%20Developers%2C%20Royal%20Synergy!5e0!3m2!1sen!2sin!4v1764933545151!5m2!1sen!2sin"
              //src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.0!2d72.85!3d19.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzAwLjAiTiA3MsKwNTEnMDAuMCJF!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Project Location Map"
            />
            }
            
            {/* Location Card Overlay */}
            <div className="absolute bottom-4 left-4 right-4 bg-card/95 backdrop-blur-sm rounded-xl p-4 shadow-card">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Royal Synergy</h4>
                  <p className="text-sm text-muted-foreground">
                    Survey No. 117, Uma Nagari, In front of Sharad Pawar School,<br />
                    Shri Chatrapati Sambhaji Maharaj Chowk,<br />
                    Solapur, Maharashtra - 413001
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Nearby Places */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-6">
              Nearby Landmarks
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {nearbyPlaces.map((place, index) => (
                <motion.div
                  key={place.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card rounded-xl p-4 shadow-soft hover:shadow-card transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <place.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{place.name}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm text-muted-foreground">{place.distance}</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="flex items-center gap-1 text-sm text-accent">
                          <Clock className="w-3 h-3" />
                          {place.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Connectivity Highlights */}
            <div className="mt-8 bg-card rounded-xl p-6 shadow-soft">
              <h4 className="font-semibold text-foreground mb-4">Connectivity Highlights</h4>
              <ul className="space-y-3">
                {[
                  "Direct access to NH-65 National Highway, just 0.5Km away.",
                  "5 minutes from Solapur Bus Stand, Pune Naka",
                  "Well-connected to Eastern & Western Express Highway",
                  "Behind Croma Solapur.",
                ].map((highlight, index) => (
                  <li key={index} className="flex items-center gap-2 text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
