import { motion } from "framer-motion";
import {
  Gamepad2,
  Trophy,
  Users,
  Zap,
  ChevronRight,
  Star,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Trophy,
    title: "Competitive Tournaments",
    description:
      "Join weekly and monthly tournaments with prize pools. Compete against the best players in the community.",
  },
  {
    icon: Users,
    title: "Active Community",
    description:
      "Connect with thousands of gamers. Find teammates, share strategies, and build lasting friendships.",
  },
  {
    icon: Zap,
    title: "Live Events",
    description:
      "Watch live streams, participate in Q&As with pro players, and never miss a major gaming event.",
  },
  {
    icon: Gamepad2,
    title: "Multi-Platform",
    description:
      "PC, console, or mobile – we support all platforms. Play what you love, how you love it.",
  },
];

const stats = [
  { value: "50K+", label: "Members" },
  { value: "200+", label: "Tournaments" },
  { value: "1M+", label: "Matches Played" },
  { value: "99%", label: "Uptime" },
];

const testimonials = [
  {
    name: "Alex Chen",
    role: "Pro Player",
    text: "NexusGaming transformed my competitive career. The tournaments are well-organized and the community is incredibly supportive.",
  },
  {
    name: "Sarah Williams",
    role: "Casual Gamer",
    text: "I was looking for a friendly community to game with, and I found so much more. The events are always a blast!",
  },
  {
    name: "Marcus Johnson",
    role: "Streamer",
    text: "The platform NexusGaming built for streamers and content creators is unmatched. Great exposure and amazing networking.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f0f14]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/20 via-[#0f0f14] to-[#0f0f14]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.08)_0%,_transparent_60%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-sm font-medium mb-8">
              <Zap className="w-4 h-4" />
              <span>Join 50,000+ gamers worldwide</span>
            </div>

            <h1 className="text-5xl sm:text-7xl font-bold text-white mb-6 tracking-tight">
              Where Gamers
              <br />
              <span className="text-emerald-400">Become Legends</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              The ultimate gaming community for competitive players, casual
              gamers, and everyone who lives for the game.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-xl transition-all hover:scale-105"
              >
                Explore Gallery
                <ChevronRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 transition-all hover:scale-105"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating elements */}
        <motion.div
          className="absolute top-1/4 left-10 w-20 h-20 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 hidden lg:block"
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-10 w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 hidden lg:block"
          animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-4xl sm:text-5xl font-bold text-emerald-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Choose <span className="text-emerald-400">NexusGaming</span>?
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Everything you need to elevate your gaming experience, all in one
              place.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-400/20 hover:bg-emerald-400/[0.02] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-400/10 flex items-center justify-center mb-6 group-hover:bg-emerald-400/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Community <span className="text-emerald-400">Voices</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Hear from the gamers who make our community special.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.name}
                variants={itemVariants}
                className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-400/20 transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-emerald-400 fill-emerald-400"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-400/20 flex items-center justify-center">
                    <span className="text-emerald-400 font-semibold text-sm">
                      {testimonial.name[0]}
                    </span>
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-gradient-to-r from-emerald-900/40 to-emerald-800/20 border border-emerald-400/20 p-12 sm:p-16 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.1)_0%,_transparent_70%)]" />
            <div className="relative z-10">
              <MessageSquare className="w-12 h-12 text-emerald-400 mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Join the Community?
              </h2>
              <p className="text-gray-300 max-w-xl mx-auto mb-8">
                Whether you are a competitive player or just looking for fun,
                there is a place for you at NexusGaming.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-xl transition-all hover:scale-105"
              >
                Contact Us
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
