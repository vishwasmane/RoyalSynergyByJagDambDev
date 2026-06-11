import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import apartmentInterior from "@/assets/apartment-interior.jpg";

const designs = [
  {
    title: "Living Room",
    style: "Modern Contemporary",
    description: "Spacious living areas with floor-to-ceiling windows",
    image: apartmentInterior,
  },
  {
    title: "Master Bedroom",
    style: "Elegant Comfort",
    description: "Luxurious bedrooms with attached bathrooms",
    image: apartmentInterior,
  },
  {
    title: "Kitchen",
    style: "Modular Design",
    description: "Premium modular kitchens with modern appliances",
    image: apartmentInterior,
  },
  {
    title: "Bathroom",
    style: "Spa Inspired",
    description: "Designer bathrooms with premium fittings",
    image: apartmentInterior,
  },
];

const ApartmentDesignsSection = () => {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Interior Designs
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Apartment Model Designs
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the epitome of modern living with our thoughtfully designed 
            interiors that blend functionality with aesthetics.
          </p>
        </motion.div>

        {/* Design Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {designs.map((design, index) => (
            <motion.div
              key={design.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={design.image}
                  alt={design.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-gold-light text-sm font-medium">{design.style}</span>
                <h3 className="font-display text-2xl font-bold text-primary-foreground mt-1">
                  {design.title}
                </h3>
                <p className="text-primary-foreground/80 text-sm mt-2">
                  {design.description}
                </p>
              </div>

              {/* Expand Icon */}
              <button className="absolute top-4 right-4 bg-card/20 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-5 h-5 text-primary-foreground" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Design Themes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-card rounded-2xl p-8 shadow-card"
        >
          <h3 className="font-display text-2xl font-bold text-foreground mb-6 text-center">
            Available Design Themes
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Modern Minimal", color: "from-slate-400 to-slate-600" },
              { name: "Warm Contemporary", color: "from-amber-400 to-orange-500" },
              { name: "Classic Elegance", color: "from-yellow-600 to-yellow-800" },
              { name: "Urban Industrial", color: "from-gray-500 to-gray-700" },
            ].map((theme) => (
              <div key={theme.name} className="text-center">
                <div
                  className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br ${theme.color} shadow-soft mb-3`}
                />
                <span className="text-sm font-medium text-foreground">{theme.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ApartmentDesignsSection;
