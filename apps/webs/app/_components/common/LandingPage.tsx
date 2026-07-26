"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Frame,
  Smartphone,
  Palette,
  CodeXml,
  ExternalLink,
  Copy,
  Mail,
  ChevronRight,
  Network,
  Cpu,
  Database,
  Globe,
  Server,
  Layers,
  ArrowUpRight,
  Loader2,
  CheckCircle2,
  Laptop,
  GitPullRequestCreateArrow,
} from "lucide-react";
import { RiNextjsFill } from "react-icons/ri";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { FaFacebook } from "react-icons/fa";
import { BsGithub, BsInstagram, BsTwitterX, BsYoutube } from "react-icons/bs";
import { LiaLinkedin, LiaLinkedinIn } from "react-icons/lia";
import { ContactService } from "@/lib/api";

/**
 * ZOD SCHEMA FOR CONTACT FORM
 */
const contactSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 chars"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

/**
 * FRAMER MOTION VARIANTS
 */
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.1 },
  transition: { staggerChildren: 0.1 },
};

const cardVariant = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
};

export const LandingPage = () => {
  const [copiedText, setCopiedText] = useState(false);
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);

  // Form Handling with React Hook Form & Zod
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Simulate an API call
    await ContactService.create(data);
    console.log("Form Submitted:", data);

    setIsSubmitSuccessful(true);
    reset(); // Clear the form
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("souravduttak9@gmail.com");
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Smooth scroll handler
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Background Glow Effects */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />

      {/* Floating Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 backdrop-blur-xl shadow-sm transition-all"
      >
        <div className="flex items-center justify-between h-16 px-5 sm:px-6 md:px-12 max-w-375 mx-auto text-xs sm:text-sm">
          {/* Left Side */}
          <div className="flex items-center gap-2 sm:gap-4 text-zinc-300">
            <span className="hidden lg:inline-block font-medium tracking-wide">
              souravduttak9@gmail.com
            </span>
            <button
              onClick={copyEmail}
              className={`font-medium flex items-center justify-center gap-2 w-8 h-8 sm:w-auto sm:h-auto sm:py-1.5 sm:px-4 rounded-full border transition-all duration-300 ${
                copiedText
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                  : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-50 hover:border-zinc-700"
              }`}
            >
              <Copy size={14} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline-block">
                {copiedText ? "Copied" : "Copy Email"}
              </span>
            </button>
            <Link
              href="/resume.pdf"
              className="font-medium flex items-center justify-center h-8 px-3.5 sm:h-auto sm:py-1.5 sm:px-4 hover:text-zinc-50 transition-colors bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 hover:border-zinc-700"
            >
              CV
            </Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2.5 sm:gap-6 text-zinc-400 font-medium tracking-wider">
            <Link href="https://www.linkedin.com/feed/" className="hover:text-zinc-50 transition-colors">
              <span className="hidden sm:inline">LinkedIn</span>
              <span className="sm:hidden"><LiaLinkedinIn /></span>
            </Link>
            <span className="text-zinc-700">/</span>
            <Link href="https://github.com/sourav-dut" className="hover:text-zinc-50 transition-colors">
              <span className="hidden sm:inline">Github</span>
              <span className="sm:hidden"><BsGithub /></span>
            </Link>
            <span className="text-zinc-700">/</span>
            <Link href="#" className="hover:text-zinc-50 transition-colors">
              <span className="hidden sm:inline">Instagram</span>
              <span className="sm:hidden"><BsInstagram /></span>
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center pt-32 pb-24 max-w-375 mx-auto text-center px-6">
        {/* Availability Status Badge */}
        <motion.div
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-900/60 border border-zinc-800/80 text-zinc-300 text-xs font-medium mb-12 backdrop-blur-sm shadow-lg"
          {...fadeUp}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="tracking-wide">
            SYSTEM ONLINE & ACCEPTING PROJECTS
          </span>
        </motion.div>

        {/* Abstract Tech Architecture Visual */}
        <motion.div
          className="relative w-full max-w-lg mx-auto h-57.5 flex items-center justify-center mb-16 pointer-events-none select-none"
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
        >
          {/* Subtle spinning outer rings */}
          <div className="absolute inset-0 flex items-center justify-center opacity-40">
            <div className="absolute w-[320px] h-80 border border-zinc-800/60 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute w-60 h-60 border border-zinc-700/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          </div>

          {/* Central Core */}
          <motion.div
            className="relative z-20 w-24 h-24 bg-linear-to-br from-zinc-800 to-zinc-950 rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(99,102,241,0.15)] border border-zinc-700/60"
            animate={{
              y: [-8, 8, -8],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-3xl" />
            <Layers className="text-zinc-100 w-10 h-10 relative z-10" />
          </motion.div>

          {/* --- Animated Data Packets (Simulating network traffic) --- */}
          {/* Packet to Database */}
          <motion.div
            className="absolute w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee] z-10"
            animate={{ x: [0, -110], y: [0, -90], opacity: [0, 1, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "circOut",
              delay: 0.2,
            }}
          />
          {/* Packet to Server */}
          <motion.div
            className="absolute w-1.5 h-1.5 bg-purple-400 rounded-full shadow-[0_0_10px_#c084fc] z-10"
            animate={{ x: [0, 130], y: [0, -70], opacity: [0, 1, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "circOut",
              delay: 1.1,
            }}
          />
          {/* Packet to Client */}
          <motion.div
            className="absolute w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_10px_#34d399] z-10"
            animate={{ x: [0, -100], y: [0, 100], opacity: [0, 1, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "circOut",
              delay: 0.8,
            }}
          />

          {/* --- Floating Nodes --- */}

          {/* Floating Node 1: Database */}
          <motion.div
            className="absolute top-4 left-10 w-14 h-14 bg-zinc-900/90 backdrop-blur-xl border border-zinc-700/50 rounded-2xl flex items-center justify-center shadow-xl z-20"
            animate={{ y: [5, -5, 5] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
            <Database className="text-cyan-400 w-6 h-6" />
          </motion.div>

          {/* Floating Node 2: Server */}
          <motion.div
            className="absolute top-8 right-12 w-16 h-16 bg-zinc-900/90 backdrop-blur-xl border border-zinc-700/50 rounded-full flex items-center justify-center shadow-xl z-20"
            animate={{ y: [-6, 6, -6] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            <Server className="text-purple-400 w-7 h-7" />
          </motion.div>

          {/* Floating Node 3: Globe/Client */}
          <motion.div
            className="absolute bottom-4 left-16 w-12 h-12 bg-zinc-900/90 backdrop-blur-xl border border-zinc-700/50 rounded-xl flex items-center justify-center shadow-xl z-20"
            animate={{ y: [4, -4, 4] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
          >
            <Globe className="text-emerald-400 w-5 h-5" />
          </motion.div>

          {/* Floating Node 4: Compute */}
          <motion.div
            className="absolute bottom-10 right-16 w-14 h-14 bg-zinc-900/90 backdrop-blur-xl border border-zinc-700/50 rounded-2xl flex items-center justify-center shadow-xl transform rotate-12 z-20"
            animate={{ y: [-5, 5, -5] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2,
            }}
          >
            <Cpu className="text-orange-400 w-6 h-6" />
          </motion.div>

          {/* NEW: Mini Terminal Status */}
          <motion.div
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-zinc-950/80 border border-zinc-800/80 px-4 py-1.5 rounded-md flex items-center gap-3 backdrop-blur-sm z-30"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
            <span className="font-mono text-[10px] text-zinc-400 tracking-wider">
              ~/api/v1/core_initialized_
            </span>
          </motion.div>
        </motion.div>

        {/* Main Headlines */}
        <motion.h1
          className="text-5xl md:text-5xl lg:text-8xl font-medium tracking-tight text-transparent bg-clip-text bg-linear-to-b from-zinc-100 to-zinc-500 max-w-5xl mb-10 leading-[1.05]"
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.2 }}
        >
          Building scalable web applications with clean, efficient code.
        </motion.h1>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.3 }}
        >
          <Link
            href="#contact"
            onClick={scrollToContact}
            className="bg-zinc-100 text-zinc-950 px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all hover:bg-white hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.1)] group"
          >
            Get in Touch
            <ChevronRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </motion.div>
      </main>

      {/* Tech Stack Section (Infinite Marquee) */}
      <section className="relative z-10 w-full py-10 pb-20 overflow-hidden">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 mb-12">
          Technologies & Ecosystem
        </p>

        {/* Gradient Mask for fading edges */}
        <div className="flex w-full max-w-375 mx-auto mask-[linear-gradient(to_right,transparent_0,black_128px,black_calc(100%-128px),transparent_100%)]">
          <motion.div
            className="flex items-center gap-16 md:gap-24 w-max flex-nowrap"
            // Animates from 0 to -50% of its width continuously
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 30, // Controls the speed of the scroll
            }}
          >
            {/* 
              We duplicate the array directly in the render to create a seamless loop. 
              When the first half scrolls out of view, the second half is perfectly in place.
            */}
            {[
              { name: "Next.js", nextjs: true },
              {
                name: "Express",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
              },
              {
                name: "NestJS",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg",
              },
              {
                name: "Prisma",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
              },
              {
                name: "Docker",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-plain.svg",
              },
              {
                name: "RabbitMQ",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rabbitmq/rabbitmq-original.svg",
              },
              { name: "Microservices", isLucide: true },
              {
                name: "PostgreSQL",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-plain.svg",
              },
              // --- DUPLICATED SET FOR SEAMLESS LOOP ---
              { name: "Next.js", nextjs: true },
              {
                name: "Express",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
              },
              {
                name: "NestJS",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg",
              },
              {
                name: "Prisma",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
              },
              {
                name: "Docker",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-plain.svg",
              },
              {
                name: "RabbitMQ",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rabbitmq/rabbitmq-original.svg",
              },
              { name: "Microservices", isLucide: true },
              {
                name: "PostgreSQL",
                iconUrl:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-plain.svg",
              },
            ].map((tech, index) => (
              <div
                key={index}
                className="flex items-center gap-3 cursor-pointer shrink-0 group"
              >
                {tech.isLucide ? (
                  <Network className="w-8 h-8 md:w-10 md:h-10 text-zinc-500 group-hover:text-zinc-100 transition-colors duration-300" />
                ) : tech.nextjs ? (
                  <RiNextjsFill className="w-8 h-8 md:w-10 md:h-10 text-zinc-500 group-hover:text-zinc-100 transition-colors duration-300" />
                ) : (
                  <img
                    src={tech.iconUrl}
                    alt={`${tech.name} logo`}
                    className="w-8 h-8 md:w-10 md:h-10 object-contain opacity-50 group-hover:opacity-100 filter brightness-0 invert transition-all duration-300"
                  />
                )}
                <span className="font-sans text-xl md:text-2xl font-bold tracking-tight text-zinc-500 group-hover:text-zinc-100 transition-colors duration-300">
                  {tech.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative z-10 max-w-375 mx-auto px-6">
        <motion.div
          className="flex flex-col items-center text-center mb-20"
          {...fadeUp}
        ></motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.1 }}
        >
          {[
            {
              icon: Laptop,
              title: "Website Development",
              desc: "Fast, responsive websites built with modern technologies.",
            },
            {
              icon: CodeXml,
              title: "SaaS Development",
              desc: "Scalable web applications tailored for growing businesses.",
            },
            {
              icon: GitPullRequestCreateArrow,
              title: "Performance Optimization",
              desc: "Faster, more accessible applications with optimized performance.",
            },
            {
              icon: Smartphone,
              title: "Mobile Apps",
              desc: "Smooth, cross-platform mobile experiences from concept to launch.",
            },
          ].map((service, index) => (
            <motion.div
              key={service.title}
              // Upgraded entrance animation with spring physics
              variants={{
                initial: { opacity: 0, y: 40, scale: 0.9 },
                whileInView: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { type: "spring", stiffness: 80, damping: 15 },
                },
              }}
              // Card lift effect on hover
              whileHover={{
                y: -10,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
              className="group p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/50 hover:bg-zinc-800/80 hover:border-zinc-600 transition-colors duration-500 flex flex-col items-center text-center backdrop-blur-md relative overflow-hidden cursor-default"
            >
              {/* Subtle inner hover glow */}
              <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <motion.div
                className="w-16 h-16 bg-zinc-800/80 rounded-2xl flex items-center justify-center mb-6 text-zinc-300 group-hover:bg-zinc-100 group-hover:text-zinc-900 transition-colors duration-300 shadow-lg relative z-10"
                // Icon wiggle and scale effect on hover
                whileHover={{
                  scale: 1.15,
                  rotate: [0, -10, 10, -10, 0],
                  transition: { duration: 0.5 },
                }}
              >
                <service.icon size={30} strokeWidth={1.5} />
              </motion.div>

              <h3 className="text-2xl font-medium text-zinc-100 mb-4 relative z-10">
                {service.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed text-sm relative z-10">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- NEW: Featured Projects Section --- */}
      <section className="relative z-10 py-24 max-w-375 mx-auto px-6">
        <motion.div
          className="flex flex-col items-center text-center mb-20"
          {...fadeUp}
        >
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 ">
            my projects
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.1 }}
        >
          {[
            {
              title: "Enterprise Web Interface",
              desc: "A high-performance web application featuring a clean, modern home page UI. Engineered for scale and optimal user experience.",
              tags: ["Next.js", "Tailwind CSS", "Lucide React"],
              gradient: "from-blue-500/10 via-indigo-500/5 to-transparent",
            },
            {
              title: "Cross-Platform Mobile Ecosystem",
              desc: "A seamless mobile experience optimized for Android and iOS devices, featuring custom Metro Bundler configurations for rapid deployment.",
              tags: ["Expo", "React Native", "Android"],
              gradient: "from-emerald-500/10 via-teal-500/5 to-transparent",
            },
            {
              title: "AJMB Brand Identity",
              desc: "Comprehensive brand identity design encompassing isolated graphics, custom typography, and dynamic color systems for digital presence.",
              tags: ["UI/UX Design", "Branding", "Creative"],
              gradient: "from-purple-500/10 via-pink-500/5 to-transparent",
            },
            {
              title: "Real-time Microservices",
              desc: "Scalable backend infrastructure designed to handle high-throughput real-time data messaging and secure authentication flows.",
              tags: ["Node.js", "RabbitMQ", "Prisma"],
              gradient: "from-orange-500/10 via-red-500/5 to-transparent",
            },
          ].map((project, index) => (
            <motion.div
              key={index}
              variants={{
                initial: { opacity: 0, y: 30, scale: 0.95 },
                whileInView: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { type: "spring", stiffness: 80, damping: 15 },
                },
              }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col p-8 md:p-10 rounded-[2.5rem] bg-zinc-900/40 border border-zinc-800/50 hover:bg-zinc-800/60 hover:border-zinc-700 transition-all duration-500 overflow-hidden cursor-pointer"
            >
              {/* Project Image Placeholder / Abstract Background */}
              <div
                className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              {/* Top Section: Tags & Arrow */}
              <div className="flex items-start justify-between mb-24 relative z-10">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-zinc-950/50 border border-zinc-800 rounded-full text-xs font-medium text-zinc-300 backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="w-12 h-12 bg-zinc-100 text-zinc-900 rounded-full flex items-center justify-center shadow-lg transform -translate-y-2 translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowUpRight size={24} strokeWidth={2} />
                </div>
              </div>

              {/* Bottom Section: Text */}
              <div className="mt-auto relative z-10">
                <h3 className="text-3xl md:text-4xl font-semibold text-zinc-100 mb-4 tracking-tight group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-lg leading-relaxed max-w-lg group-hover:text-zinc-300 transition-colors">
                  {project.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- Contact Section (Image Match Layout) --- */}
      <section
        id="contact"
        className="relative z-10 pb-10 max-w-325 mx-auto px-6"
      >
        <motion.div
          className="w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24"
          {...fadeUp}
        >
          {/* Left Column: Text & Grid Info */}
          <div className="flex flex-col pt-8">
            <p className="text-sm font-mono text-zinc-500 mb-8 tracking-wide">
              / get in touch /
            </p>

            <h2 className="text-5xl md:text-6xl font-medium tracking-tight text-zinc-100 mb-8 leading-[1.05]">
              I am always ready to help you and answer your questions
            </h2>

            <p className="text-zinc-400 text-base mb-16 max-w-md leading-relaxed">
              Whether you have a distinct vision or need help shaping one, I'm
              ready to bring your ideas to life and discuss how we can elevate
              your digital presence.
            </p>

            {/* 2x2 Info Grid */}
            <div className="grid grid-cols-2 gap-y-12 gap-x-8">
              {/* Call Center */}
              <div>
                <h4 className="font-semibold text-zinc-100 mb-4">
                  Call Center
                </h4>
                <p className="text-zinc-400 text-sm mb-1">800 123 456 78</p>
                <p className="text-zinc-400 text-sm">+1 (123) 1800-234-5678</p>
              </div>

              {/* Location */}
              <div>
                <h4 className="font-semibold text-zinc-100 mb-4">
                  Our Location
                </h4>
                <p className="text-zinc-400 text-sm mb-1">
                  Kolkata, West Bengal, India
                </p>
                <p className="text-zinc-400 text-sm">St. First Avenue 1</p>
              </div>

              {/* Email */}
              <div>
                <h4 className="font-semibold text-zinc-100 mb-4">Email</h4>
                <p className="text-zinc-400 text-sm">
                  kowsarvidesign@gmail.com
                </p>
              </div>

              {/* Social Network */}
              <div>
                <h4 className="font-semibold text-zinc-100 mb-4">
                  Social network
                </h4>
                <div className="flex items-center gap-4 text-zinc-400">
                  <Link
                    href="#"
                    className="hover:text-zinc-100 transition-colors"
                  >
                    <FaFacebook size={18} />
                  </Link>
                  <Link
                    href="#"
                    className="hover:text-zinc-100 transition-colors"
                  >
                    <BsTwitterX size={18} />
                  </Link>
                  <Link
                    href="https://www.linkedin.com/feed/"
                    className="hover:text-zinc-100 transition-colors"
                  >
                    <LiaLinkedin size={18} />
                  </Link>
                  <Link
                    href="#"
                    className="hover:text-zinc-100 transition-colors"
                  >
                    <BsYoutube size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: The Form Card */}
          <div className="bg-zinc-900/60 p-10 md:p-14 rounded-[2.5rem] border border-zinc-800/80 shadow-2xl relative overflow-hidden backdrop-blur-md">
            <h3 className="text-2xl font-medium text-zinc-100 mb-3">
              Get In Touch
            </h3>
            <p className="text-zinc-400 text-sm mb-10 max-w-sm">
              Define your goals and identify areas where I can add value to your
              business.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-8"
            >
              {/* Full Name */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Full name"
                  {...register("fullName")}
                  className={`w-full bg-transparent border-0 border-b ${
                    errors.fullName ? "border-red-500" : "border-zinc-700"
                  } px-0 py-3 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-0 focus:border-zinc-300 transition-colors`}
                />
                {errors.fullName && (
                  <span className="absolute -bottom-5 left-0 text-red-400 text-[10px]">
                    {errors.fullName.message}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email"
                  {...register("email")}
                  className={`w-full bg-transparent border-0 border-b ${
                    errors.email ? "border-red-500" : "border-zinc-700"
                  } px-0 py-3 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-0 focus:border-zinc-300 transition-colors`}
                />
                {errors.email && (
                  <span className="absolute -bottom-5 left-0 text-red-400 text-[10px]">
                    {errors.email.message}
                  </span>
                )}
              </div>

              {/* Subject */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Subject"
                  {...register("subject")}
                  className={`w-full bg-transparent border-0 border-b ${
                    errors.subject ? "border-red-500" : "border-zinc-700"
                  } px-0 py-3 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-0 focus:border-zinc-300 transition-colors`}
                />
                {errors.subject && (
                  <span className="absolute -bottom-5 left-0 text-red-400 text-[10px]">
                    {errors.subject.message}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="relative mb-4">
                <textarea
                  placeholder="Message"
                  rows={2}
                  {...register("message")}
                  className={`w-full bg-transparent border-0 border-b ${
                    errors.message ? "border-red-500" : "border-zinc-700"
                  } px-0 py-3 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-0 focus:border-zinc-300 transition-colors resize-none`}
                />
                {errors.message && (
                  <span className="absolute -bottom-5 left-0 text-red-400 text-[10px]">
                    {errors.message.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || isSubmitSuccessful}
                className={`w-fit px-6 py-3.5 rounded-full text-sm font-medium flex items-center gap-2 transition-all duration-300 ${
                  isSubmitSuccessful
                    ? "bg-emerald-500 text-zinc-950"
                    : "bg-zinc-800 text-zinc-100 hover:bg-zinc-700 active:scale-[0.98]"
                } disabled:opacity-80 disabled:cursor-not-allowed`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : isSubmitSuccessful ? (
                  <>
                    <CheckCircle2 size={16} />
                    Sent
                  </>
                ) : (
                  <>
                    <ChevronRight size={16} />
                    Send a message
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-800/50 bg-zinc-950 py-8">
        <div className="max-w-375 mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-zinc-500 gap-6">
          <span>© 2024 All rights reserved.</span>
          <div className="flex items-center gap-4 sm:gap-6 font-medium">
            <Link href="https://www.linkedin.com/feed/" className="hover:text-zinc-300 transition-colors">
              LinkedIn
            </Link>
            <span className="text-zinc-800">/</span>
            <Link href="https://github.com/sourav-dut" className="hover:text-zinc-300 transition-colors">
              Github
            </Link>
            <span className="text-zinc-800">/</span>
            <Link href="#" className="hover:text-zinc-300 transition-colors">
              Instagram
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
