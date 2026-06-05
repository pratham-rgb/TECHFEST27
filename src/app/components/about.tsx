import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Brain, Sparkles, Users, Trophy } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Brain,
      title: "Cutting-Edge Tech",
      description: "Experience the latest in AI, robotics, and cybernetic innovations",
    },
    {
      icon: Sparkles,
      title: "Innovation Hub",
      description: "Showcase your projects and ideas to industry leaders and investors",
    },
    {
      icon: Users,
      title: "Global Network",
      description: "Connect with 150,000+ participants from around the world",
    },
    {
      icon: Trophy,
      title: "Competitions",
      description: "Compete for prizes worth ₹50 lakhs across 100+ events",
    },
  ];

  return (
    <section id="about" ref={ref} className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              The Future is Now
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Techfest IIT Bombay presents CYBORG - where the boundaries between human and machine blur, creating endless possibilities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative overflow-hidden rounded-lg border border-cyan-500/20">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1737644467636-6b0053476bb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJvcmclMjByb2JvdCUyMGZhY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc4MDY3MjM4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Cyborg Technology"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white">
              Asia's Largest Science & Technology Festival
            </h3>
            <p className="text-gray-300 leading-relaxed">
              For three decades, Techfest has been at the forefront of technological innovation, bringing together the brightest minds from across the globe. This year's theme, CYBORG, celebrates the convergence of human creativity and artificial intelligence.
            </p>
            <p className="text-gray-300 leading-relaxed">
              From robotics competitions to AI workshops, from lectures by industry pioneers to exhibitions showcasing groundbreaking research - Techfest 2026 is your gateway to the future.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="h-px flex-1 bg-gradient-to-r from-cyan-500 to-transparent" />
              <span className="text-cyan-400 text-sm">December 2026</span>
              <div className="h-px flex-1 bg-gradient-to-l from-cyan-500 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-6 rounded-lg border border-cyan-500/20 bg-black/50 backdrop-blur-sm hover:border-cyan-500/50 transition-all">
                <feature.icon className="w-10 h-10 text-cyan-400 mb-4" />
                <h4 className="text-xl font-bold text-white mb-2">{feature.title}</h4>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
