import { motion } from "framer-motion";
import { CheckCircle, Circle, Clock } from "lucide-react";
import constructionImage from "@/assets/construction-progress.jpg";

const milestones = [
  { title: "Foundation Complete", date: "Dec 2024", status: "completed" },
  { title: "Plinth Level", date: "Jan 2025", status: "completed" },
  { title: "Ground + 7 Floors", date: "Dec 2025", status: "completed" },
  { title: "Ground + 12 Floors", date: "March 2026", status: "completed" },
  { title: "Structure Complete", date: "June 2026", status: "upcoming" },
  { title: "Interior Finishing", date: "July 2026", status: "upcoming" },
  { title: "Final Touches", date: "Sep 2026", status: "upcoming" },
  { title: "Possession", date: "Dec 2026", status: "upcoming" },
];

const ProgressSection = () => {
  return (
    <section id="progress" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Project Progress
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Construction Status
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Track the progress of Royal Synergy. We maintain complete transparency 
            with regular updates on construction milestones.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Progress Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={constructionImage}
                alt="Construction progress at Royal Synergy"
                className="w-full h-auto"
              />
            </div>
            
            {/* Progress Badge */}
            <div className="absolute -bottom-6 -right-6 bg-gradient-gold rounded-2xl p-6 shadow-gold">
              <div className="text-primary text-4xl font-bold">85%</div>
              <div className="text-primary/80 text-sm">Complete</div>
            </div>

            {/* Date Badge */}
            <div className="absolute -top-4 -left-4 bg-card rounded-xl p-4 shadow-card">
              <div className="text-sm text-muted-foreground">Last Updated</div>
              <div className="font-semibold text-foreground">Dec 2024</div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="space-y-0">
              {milestones.map((milestone, index) => (
                <div key={milestone.title} className="flex gap-4">
                  {/* Timeline Line */}
                  <div className="flex flex-col items-center">
                    {milestone.status === "completed" ? (
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                    ) : milestone.status === "current" ? (
                      <div className="relative">
                        <Circle className="w-6 h-6 text-accent flex-shrink-0" />
                        <motion.div
                          className="absolute inset-0 w-6 h-6 bg-accent rounded-full"
                          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>
                    ) : (
                      <Clock className="w-6 h-6 text-muted-foreground flex-shrink-0" />
                    )}
                    {index !== milestones.length - 1 && (
                      <div
                        className={`w-0.5 h-12 ${
                          milestone.status === "completed" ? "bg-accent" : "bg-border"
                        }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-8">
                    <div
                      className={`font-semibold ${
                        milestone.status === "current"
                          ? "text-accent"
                          : milestone.status === "completed"
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {milestone.title}
                    </div>
                    <div className="text-sm text-muted-foreground">{milestone.date}</div>
                    {milestone.status === "current" && (
                      <span className="inline-block mt-2 bg-accent/10 text-accent text-xs px-2 py-1 rounded-full">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Progress Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: "Wing A Structure", value: "100%" },
            { label: "Wing B Structure", value: "95%" },
            { label: "Electrical Work", value: "80%" },
            { label: "Plumbing Work", value: "85%" },
          ].map((stat) => (
            <div key={stat.label} className="bg-card rounded-xl p-6 shadow-soft text-center">
              <div className="text-3xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
              <div className="mt-3 bg-secondary rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-gold"
                  initial={{ width: 0 }}
                  whileInView={{ width: stat.value }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProgressSection;
