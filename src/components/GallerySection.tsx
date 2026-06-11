import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-building.jpg";
import interiorImage from "@/assets/apartment-interior.jpg";
import constructionImage from "@/assets/construction-progress.jpg";
import amenitiesImage from "@/assets/amenities.jpg";

const galleryItems = [
  { id: 1, type: "image", src: heroImage, title: "Building Exterior", category: "Exterior" },
  { id: 2, type: "image", src: interiorImage, title: "Living Room", category: "Interior" },
  { id: 3, type: "image", src: amenitiesImage, title: "Amenities", category: "Amenities" },
  { id: 4, type: "image", src: constructionImage, title: "Construction Progress", category: "Progress" },
  { id: 5, type: "image", src: heroImage, title: "Twilight View", category: "Exterior" },
  { id: 6, type: "image", src: interiorImage, title: "Master Bedroom", category: "Interior" },
  { id: 7, type: "video", thumbnail: heroImage, title: "Project Walkthrough", category: "Videos" },
  { id: 8, type: "video", thumbnail: constructionImage, title: "Construction Update", category: "Videos" },
];

const categories = ["All", "Exterior", "Interior", "Amenities", "Progress", "Videos"];

const GallerySection = () => {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => filter === "All" || item.category === filter
  );

  const currentIndex = selectedImage !== null
    ? filteredItems.findIndex((item) => item.id === selectedImage)
    : -1;

  const navigate = (direction: "prev" | "next") => {
    if (currentIndex === -1) return;
    const newIndex = direction === "prev"
      ? (currentIndex - 1 + filteredItems.length) % filteredItems.length
      : (currentIndex + 1) % filteredItems.length;
    setSelectedImage(filteredItems[newIndex].id);
  };

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Gallery
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Images & Videos
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of images and videos showcasing the project, 
            interiors, amenities, and construction progress.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                filter === category
                  ? "bg-accent text-accent-foreground shadow-lg"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className={`relative group cursor-pointer rounded-xl overflow-hidden shadow-soft hover:shadow-card ${
                  index === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
                onClick={() => setSelectedImage(item.id)}
              >
                <div className={`${index === 0 ? "aspect-square" : "aspect-[4/3]"}`}>
                  <img
                    src={item.type === "video" ? (item as any).thumbnail : item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-amber-400 text-xs font-medium">{item.category}</span>
                    <h3 className="text-slate-50 font-semibold">{item.title}</h3>
                  </div>
                </div>

                {/* Video Icon */}
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-accent/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-accent-foreground ml-1" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-primary/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 p-2 bg-card/20 rounded-full hover:bg-card/40 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6 text-slate-50" />
            </button>

            {/* Navigation */}
            <button
              className="absolute left-4 p-3 bg-card/20 rounded-full hover:bg-card/40 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                navigate("prev");
              }}
            >
              <ChevronLeft className="w-6 h-6 text-slate-50" />
            </button>
            <button
              className="absolute right-4 p-3 bg-card/20 rounded-full hover:bg-card/40 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                navigate("next");
              }}
            >
              <ChevronRight className="w-6 h-6 text-slate-50" />
            </button>

            {/* Image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-5xl max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {filteredItems.find((item) => item.id === selectedImage)?.type === "video" ? (
                <div className="text-center text-slate-50">
                  <Play className="w-20 h-20 mx-auto mb-4" />
                  <p>Video playback placeholder</p>
                </div>
              ) : (
                <img
                  src={filteredItems.find((item) => item.id === selectedImage)?.src || ""}
                  alt=""
                  className="max-w-full max-h-[80vh] rounded-lg"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
