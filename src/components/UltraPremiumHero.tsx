"use client";

import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FaCompass, FaMapMarkerAlt, FaMoon, FaSun, FaCloudSun, FaCloudMoon } from "react-icons/fa";

// Particle System Component
const ParticleSystem = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<any[]>([]);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Create particles
    const createParticles = () => {
      const particleCount = window.innerWidth < 768 ? 30 : 80;
      particlesRef.current = [];

      for (let i = 0; i < particleCount; i++) {
        // Use deterministic positioning to avoid hydration mismatch
        const angle = (i * 137.5) % 360; // Golden angle for even distribution
        const radius = (i / particleCount) * Math.min(canvas.width, canvas.height) * 0.3;
        
        particlesRef.current.push({
          x: canvas.width / 2 + Math.cos(angle * Math.PI / 180) * radius,
          y: canvas.height / 2 + Math.sin(angle * Math.PI / 180) * radius,
          vx: (Math.sin(angle * Math.PI / 180) * 0.5),
          vy: (Math.cos(angle * Math.PI / 180) * 0.5),
          size: (i % 3) + 1,
          opacity: (i % 5) * 0.1 + 0.1,
          color: i % 2 === 0 ? "#10b981" : "#a855f7",
          rotation: 0,
          rotationSpeed: (i % 3 - 1) * 0.02,
        });
      }
    };

    createParticles();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.rotation += particle.rotationSpeed;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation);
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        
        // Draw Islamic geometric pattern
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const angle = (i * Math.PI) / 4;
          const x = Math.cos(angle) * particle.size;
          const y = Math.sin(angle) * particle.size;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
};

// Floating Prayer Time Cards
const FloatingPrayerCards = () => {
  const prayerTimes = [
    { name: "Fajr", time: "05:30", icon: <FaMoon />, color: "from-blue-400 to-indigo-500" },
    { name: "Dhuhr", time: "12:15", icon: <FaSun />, color: "from-yellow-400 to-orange-500" },
    { name: "Asr", time: "15:45", icon: <FaCloudSun />, color: "from-orange-400 to-red-500" },
    { name: "Maghrib", time: "18:20", icon: <FaCloudMoon />, color: "from-purple-400 to-pink-500" },
    { name: "Isha", time: "19:45", icon: <FaMoon />, color: "from-indigo-400 to-purple-500" },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {prayerTimes.map((prayer, index) => (
        <motion.div
          key={prayer.name}
          className="absolute"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.3, 0.6, 0.3, 0],
            scale: [0, 0.8, 1, 0.8, 0],
            x: [0, 50, -30, 20, 0],
            y: [0, -40, 30, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: index * 1.5,
            ease: "easeInOut",
          }}
          style={{
            left: `${20 + (index * 15)}%`,
            top: `${30 + (index % 2) * 20}%`,
          }}
        >
          <Card className={`w-24 h-16 bg-gradient-to-br ${prayer.color} border-white/20 backdrop-blur-sm`}>
            <CardContent className="p-2 flex flex-col items-center justify-center h-full">
              <div className="text-white text-lg">{prayer.icon}</div>
              <div className="text-white text-xs font-bold">{prayer.time}</div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

// Main Ultra Premium Hero Component
export function UltraPremiumHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      ref={containerRef}
      className="relative min-h-screen overflow-hidden"
      style={{ y: springY, opacity }}
    >
      {/* Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
      
      {/* Animated Mesh Gradient */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 20% 80%, #10b981 0%, transparent 50%)",
            "radial-gradient(circle at 80% 20%, #a855f7 0%, transparent 50%)",
            "radial-gradient(circle at 40% 40%, #f59e0b 0%, transparent 50%)",
            "radial-gradient(circle at 20% 80%, #10b981 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Particle System */}
      <ParticleSystem />

      {/* Floating Prayer Cards */}
      <FloatingPrayerCards />

      {/* Mouse Follow Effect */}
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{
          left: mousePosition.x * 100 + "%",
          top: mousePosition.y * 100 + "%",
          background: "radial-gradient(circle, #10b981 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Compass Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20,
              delay: 0.2 
            }}
            className="mb-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-emerald-500/20 to-purple-500/20 border-2 border-emerald-400/30 backdrop-blur-xl"
            >
              <FaCompass className="text-6xl text-emerald-400" />
            </motion.div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-6xl md:text-8xl font-black mb-6"
          >
            <motion.span
              className="bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Qibla & Prayer Times
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 font-medium"
          >
            Find your Qibla direction and daily prayer times with precision
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white px-8 py-4 rounded-full font-semibold shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 text-lg"
              >
                <FaMapMarkerAlt className="mr-3" />
                Find Qibla Direction
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-50/10 px-8 py-4 rounded-full font-semibold backdrop-blur-xl bg-white/10 hover:bg-white/20 transition-all duration-300 text-lg"
              >
                <FaCompass className="mr-3" />
                Prayer Times
              </Button>
            </motion.div>
          </motion.div>

          {/* Feature Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mt-12"
          >
            <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-400/30 px-4 py-2 text-sm">
              Real-time Compass
            </Badge>
            <Badge className="bg-blue-500/20 text-blue-300 border-blue-400/30 px-4 py-2 text-sm">
              Accurate Prayer Times
            </Badge>
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-400/30 px-4 py-2 text-sm">
              Islamic Calendar
            </Badge>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
