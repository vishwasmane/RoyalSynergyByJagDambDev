import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, ZoomIn, Check } from "lucide-react";
import floorPlanImage from "@/assets/floor-plan-B.jpg";
import floorPlanImageA from "@/assets/floor-plan-A.jpg";
import floorPlanImageB2 from "@/assets/floor-plan-2.jpg";
import floorPlanImageB3 from "@/assets/floor-plan-3.jpg";
import floorPlanImageCommertial from "@/assets/Commertial-shops-area.jpg";

const floorPlans = [
  {
    id: "2bhk-a",
    type: "2 BHK - Type A",
    wing: "Wing A",
    area: "850 sq.ft",
    price: "₹65 Lakhs",
    features: ["2 Bedrooms", "2 Bathrooms", "Living + Dining", "Modular Kitchen", "Balcony"],
    image: floorPlanImage,
  },
  {
    id: "2bhk-b",
    type: "2 BHK - Type B",
    wing: "Wing A",
    area: "1050 sq.ft",
    price: "₹78 Lakhs",
    features: ["2 Bedrooms", "2 Bathrooms", "Living + Dining", "Modular Kitchen", "2 Balconies", "Utility"],
    image: floorPlanImageB2,
  },
  {
    id: "3bhk",
    type: "3 BHK Premium",
    wing: "Wing A",
    area: "1450 sq.ft",
    price: "₹1.1 Crore",
    features: ["3 Bedrooms", "3 Bathrooms", "Living + Dining", "Modular Kitchen", "2 Balconies", "Servant Quarter"],
    image: floorPlanImageB3,
  },
  {
    id: "shop",
    type: "Commercial Shop",
    wing: "Wing B",
    area: "350 sq.ft",
    price: "₹45 Lakhs",
    features: ["Ground Floor", "High Visibility", "Double Height Option", "Parking Access"],
    image: floorPlanImageCommertial,
  },
  {
    id: "office",
    type: "Office Space",
    wing: "Wing B",
    area: "600 sq.ft",
    price: "₹55 Lakhs",
    features: ["Premium Location", "AC Ducting", "Lift Access", "Common Facilities"],
    image: floorPlanImage,
  },
];

const FloorPlansSection = () => {
  const [selectedPlan, setSelectedPlan] = useState(floorPlans[0]);
  const [filter, setFilter] = useState("all");

  const filteredPlans = floorPlans.filter((plan) => {
    if (filter === "all") return true;
    if (filter === "residential") return plan.wing === "Wing A";
    return plan.wing === "Wing B";
  });

  return (
    <section id="floor-plans" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Floor Plans
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Choose Your Perfect Space
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our thoughtfully designed floor plans. Each unit maximizes space 
            utilization while ensuring ample natural light and ventilation.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-4 mb-12"
        >
          {[
            { value: "all", label: "All Plans" },
            { value: "residential", label: "Residential" },
            { value: "commercial", label: "Commercial" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === tab.value
                  ? "bg-accent text-accent-foreground shadow-gold"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Plan Selector */}
          <div className="space-y-4">
            {filteredPlans.map((plan) => (
              <motion.button
                key={plan.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                onClick={() => setSelectedPlan(plan)}
                className={`w-full text-left p-4 rounded-xl transition-all ${
                  selectedPlan.id === plan.id
                    ? "bg-primary text-primary-foreground shadow-card"
                    : "bg-card hover:bg-secondary border border-border"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold">{plan.type}</h3>
                    <p className={`text-sm ${selectedPlan.id === plan.id ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                      {plan.wing}
                    </p>
                  </div>
                  <span className={`text-sm font-medium ${selectedPlan.id === plan.id ? "text-gold-light" : "text-accent"}`}>
                    {plan.area}
                  </span>
                </div>
                <div className={`text-lg font-bold ${selectedPlan.id === plan.id ? "text-gold-light" : "text-foreground"}`}>
                  {plan.price}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Floor Plan Display */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPlan.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] bg-secondary">
                  <img
                    src={selectedPlan.image}
                    alt={`Floor plan for ${selectedPlan.type}`}
                    className="w-full h-full object-contain p-4"
                  />
                  <button className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm p-3 rounded-full shadow-soft hover:shadow-card transition-shadow">
                    <ZoomIn className="w-5 h-5 text-foreground" />
                  </button>
                </div>

                {/* Details */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-foreground">
                        {selectedPlan.type}
                      </h3>
                      <p className="text-muted-foreground">{selectedPlan.wing} • {selectedPlan.area}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-accent">{selectedPlan.price}</div>
                      <p className="text-sm text-muted-foreground">onwards</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    {selectedPlan.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-accent" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4">
                    <Button variant="gold" className="flex-1">
                      <Download className="w-4 h-4" />
                      Download PDF
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Schedule Visit
                    </Button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FloorPlansSection;
