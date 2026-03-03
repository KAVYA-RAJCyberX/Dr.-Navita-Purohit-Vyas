import { motion } from "framer-motion";
import { ArrowRight, Star, Users, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

const heroImage = "/dr-navita-hero.png";

const stats = [
  { icon: Star, value: "22+", label: "Years of Experience" },
  { icon: Activity, value: "5K+", label: "PRP Injections" },
  { icon: Users, value: "20K+", label: "Ultrasound Procedures" },
];

export const HeroSection = () => {
  const scrollToAppointment = () => {
    document.querySelector("#appointment")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] max-h-[1080px] overflow-hidden"
    >
      {/* Full-bleed background image */}
      <img
        src={heroImage}
        alt="Dr. Navita Purohit Vyas"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Dark gradient overlay — stronger at bottom so text is readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/85 via-[#0a1628]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/70 via-transparent to-transparent" />

      {/* Content — sits above the overlays, pt-20 clears the transparent fixed header */}
      <div className="relative h-full flex flex-col justify-center pt-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-6"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full"
            >
              <span className="w-2 h-2 bg-teal rounded-full animate-pulse" />
              <span className="text-sm font-medium text-white">Pain Management Specialist</span>
            </motion.div>

            {/* Heading */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg">
              Because Every Life{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-cyan-200">
                Deserves Comfort
              </span>{" "}
              and Dignity
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">
              Comprehensive Pain and Palliative Care for a Better Quality of Life
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Button variant="hero" size="xl" onClick={scrollToAppointment}>
                Book an Appointment
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="hero-outline"
                size="xl"
                className="border-white/40 text-white hover:bg-white/10"
                onClick={() =>
                  document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Our Services
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-md">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex flex-col items-center lg:items-start"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center">
                      <stat.icon className="w-4 h-4 text-teal-300" />
                    </div>
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-bold text-white drop-shadow">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/70">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80L60 73C120 67 240 53 360 47C480 40 600 40 720 43C840 47 960 53 1080 57C1200 60 1320 60 1380 60L1440 60V80H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};