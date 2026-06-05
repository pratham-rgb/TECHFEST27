import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { 
  Cpu, 
  Bot, 
  Rocket, 
  Lightbulb, 
  Code, 
  Zap,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Events() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const eventCategories = [
    {
      icon: Bot,
      title: "Robotics",
      description: "Design, build, and compete with autonomous robots",
      color: "from-cyan-500 to-blue-500",
      events: ["Robo War", "Line Following", "Autonomous Navigation"],
    },
    {
      icon: Code,
      title: "Programming",
      description: "Test your coding skills in intense challenges",
      color: "from-purple-500 to-pink-500",
      events: ["Hackathon", "Code Combat", "Algorithm Sprint"],
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pitch revolutionary ideas and solutions",
      color: "from-green-500 to-emerald-500",
      events: ["Startup Pitch", "Innovation Challenge", "Idea Fest"],
    },
    {
      icon: Zap,
      title: "Electronics",
      description: "Build circuits and IoT solutions",
      color: "from-yellow-500 to-orange-500",
      events: ["Circuit Design", "IoT Challenge", "Hardware Hack"],
    },
    {
      icon: Rocket,
      title: "Aerospace",
      description: "Explore the future of flight and space",
      color: "from-red-500 to-pink-500",
      events: ["Drone Racing", "Rocket Design", "Satellite Challenge"],
    },
    {
      icon: Cpu,
      title: "AI & ML",
      description: "Harness the power of artificial intelligence",
      color: "from-indigo-500 to-purple-500",
      events: ["Neural Network Challenge", "ML Competition", "AI Ethics Debate"],
    },
  ];

  return (
    <section id="events" ref={ref} className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Event Categories
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Over 100 competitions, workshops, and exhibitions across multiple domains
          </p>
        </motion.div>

        {/* Event Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {eventCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="relative group cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${category.color} rounded-lg blur-xl opacity-0 group-hover:opacity-50 transition-opacity`} />
              <div className="relative p-6 rounded-lg border border-cyan-500/20 bg-black/80 backdrop-blur-sm hover:border-cyan-500/50 transition-all h-full">
                <category.icon className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{category.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{category.description}</p>
                <div className="space-y-2">
                  {category.events.map((event, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-500">
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      <span>{event}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Event Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="relative overflow-hidden rounded-lg border border-cyan-500/20 bg-black/50 backdrop-blur-sm"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 text-xs text-cyan-400">
                <Sparkles className="w-3 h-3" />
                Featured Event
              </div>
              <h3 className="text-3xl font-bold text-white">
                Cyborg Challenge 2026
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Our flagship event brings together robotics, AI, and human creativity. Teams will build cyborg systems that combine mechanical precision with intelligent decision-making. Prize pool of ₹10 lakhs!
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                  <span className="text-sm text-gray-400">48-hour Hackathon</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                  <span className="text-sm text-gray-400">Team Size: 3-5</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" />
                  <span className="text-sm text-gray-400">₹10L Prize Pool</span>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white border-0 group">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <div className="relative overflow-hidden rounded-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1735713212083-82eafc42bf64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY2lyY3VpdCUyMGJvYXJkJTIwbmVvbnxlbnwxfHx8fDE3ODA2NzIzODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Cyborg Challenge"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          id="register"
          className="mt-16 text-center"
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 blur-xl opacity-50" />
            <div className="relative bg-black/80 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-8 md:p-12">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Join the Revolution?
              </h3>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Register now and be part of Asia's largest science and technology festival. Early bird discounts available!
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white border-0 text-lg px-8 group"
              >
                Register Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
