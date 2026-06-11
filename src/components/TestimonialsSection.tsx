import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rajesh Sharma",
    designation: "Business Owner",
    avatar: "RS",
    rating: 5,
    text: "We booked our 3BHK in Wing A and couldn't be happier with our decision. The construction quality is top-notch and the team has been very transparent throughout the process. Looking forward to our new home!",
  },
  {
    id: 2,
    name: "Priya Mehta",
    designation: "IT Professional",
    avatar: "PM",
    rating: 5,
    text: "The location is simply perfect - close to my office and all amenities. What impressed me most was their adherence to RERA guidelines and timely updates on construction progress.",
  },
  {
    id: 3,
    name: "Amit & Neha Patel",
    designation: "NRI Investors",
    avatar: "AP",
    rating: 5,
    text: "Being based abroad, we were initially hesitant. But the team made everything seamless with regular video calls and documentation. The RERA certification gave us complete confidence.",
  },
  {
    id: 4,
    name: "Dr. Sunita Rao",
    designation: "Healthcare Professional",
    avatar: "SR",
    rating: 4,
    text: "Excellent amenities and well-planned layouts. The 2BHK we purchased has amazing ventilation and natural light. The premium specifications justify the pricing.",
  },
  {
    id: 5,
    name: "Vikram Malhotra",
    designation: "Commercial Investor",
    avatar: "VM",
    rating: 5,
    text: "Invested in a commercial shop in Wing B. The double-height option and visibility from main road makes it perfect for retail. Smart investment decision!",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const navigate = (direction: "prev" | "next") => {
    if (direction === "prev") {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    } else {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }
  };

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
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Customer Stories
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from our happy customers who trusted Royal Synergy for their 
            dream homes and investments.
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-card rounded-2xl p-8 md:p-12 shadow-card relative"
            >
              <Quote className="absolute top-6 left-6 w-12 h-12 text-accent/20" />
              
              <div className="relative z-10">
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < testimonials[currentIndex].rating
                          ? "text-amber-500 fill-amber-500"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8">
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-gold rounded-full flex items-center justify-center text-primary font-bold text-lg">
                    {testimonials[currentIndex].avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonials[currentIndex].designation}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => navigate("prev")}
              className="p-3 bg-card rounded-full shadow-soft hover:shadow-card transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "w-8 bg-accent" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={() => navigate("next")}
              className="p-3 bg-card rounded-full shadow-soft hover:shadow-card transition-all"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { value: "150+", label: "Happy Families" },
            { value: "4.8", label: "Average Rating" },
            { value: "98%", label: "Customer Satisfaction" },
            { value: "50+", label: "Referral Bookings" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl font-bold text-accent">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
