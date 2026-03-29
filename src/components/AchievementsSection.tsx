import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Users, Lightbulb } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "2nd Prize – Cyber Security Paper Presentation",
    description: "Recognized for outstanding research and presentation on cybersecurity topics.",
  },
  {
    icon: Users,
    title: "Student Coordinator – G20 Startup Event",
    description: "Coordinated logistics and student participation for the prestigious G20 startup initiative.",
  },
  {
    icon: Lightbulb,
    title: "Hackathon Organizer",
    description: "Led the organization of hackathon events, fostering innovation and collaboration.",
  },
];

const AchievementsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="section-padding">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.15 * i }}
              className="glass-card rounded-2xl p-6 text-center hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-sm mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
