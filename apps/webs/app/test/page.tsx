"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Menu,
  Search,
  SlidersHorizontal,
  Star,
  ChevronRight,
  Heart,
} from "lucide-react";

const LandingPage = () => {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  // Sample data to match the image structure
  const featuredCards = [
    {
      id: 1,
      subtitle: "Brazil",
      title: "Rio de Janeiro",
      rating: "5.0",
      reviews: "143 reviews",
      img: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      subtitle: "Italy",
      title: "Amalfi Coast",
      rating: "4.9",
      reviews: "210 reviews",
      img: "https://images.unsplash.com/photo-1533682805518-48d1f5b8cb3a?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      subtitle: "Japan",
      title: "Kyoto Temples",
      rating: "4.8",
      reviews: "89 reviews",
      img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop",
    },
  ];

  

  const handleDragEnd = (event: any, info: any) => {
    const swipeThreshold = 40; // distance required to trigger a slide
    if (
      info.offset.x < -swipeThreshold &&
      activeCardIndex < featuredCards.length - 1
    ) {
      setActiveCardIndex((prev) => prev + 1);
    } else if (info.offset.x > swipeThreshold && activeCardIndex > 0) {
      setActiveCardIndex((prev) => prev - 1);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex justify-center font-sans">
      {/* Mobile constraint container */}
      <div className="w-full max-w-[420px] my-20 rounded-2xl bg-[#FDFBF7] relative overflow-x-hidden shadow-2xl">
        {/* --- Header & Hero Section --- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#8E131E] pb-12"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#8E131E]/80 to-[#8E131E]" />
          s
          <div className="relative px-5 pt-14 z-10">
            {/* Top Navigation */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex flex-col">
                <h1 className="text-white text-3xl font-serif tracking-wide leading-tight">
                  Shaadi Easy
                </h1>
                <p className="text-white/90 text-[9px] font-medium tracking-[0.2em] uppercase mt-0.5">
                  Plan. Book. Celebrate
                </p>
              </div>

              <div className="flex gap-2.5">
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#8E131E] shadow-sm hover:scale-105 active:scale-95 transition-transform">
                  <Bell size={20} strokeWidth={2.5} />
                </button>
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#8E131E] shadow-sm hover:scale-105 active:scale-95 transition-transform">
                  <Menu size={20} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex gap-2 mb-8">
              <div className="flex-1 bg-white rounded-full flex items-center px-4 py-3.5 shadow-md">
                <Search size={18} className="text-gray-400 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Search for events, services or ve..."
                  className="bg-transparent border-none outline-none w-full text-sm text-gray-700 placeholder:text-gray-400 font-medium"
                />
              </div>
              <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#8E131E] shrink-0 shadow-md hover:scale-105 transition-transform">
                <SlidersHorizontal size={20} strokeWidth={2.5} />
              </button>
            </div>

            {/* Hero Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mb-6"
            >
              <h2 className="text-white text-3xl font-bold leading-[1.2] mb-3">
                Crafting <br />
                Unforgettable <span className="text-[#F3A83B]">Moments</span>
              </h2>
              <p className="text-white/90 text-[13px] leading-relaxed max-w-[85%] font-medium">
                Connect with top-tier caterers, boutique photographers, and
                breathtaking venues.
              </p>
            </motion.div>
          </div>
          {/* Custom SVG Wave Divider */}
          <div className="absolute bottom-[-2px] left-0 w-full overflow-hidden leading-none z-20">
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="w-full h-[50px] block"
            >
              <path
                d="M0,30 C400,-20 800,120 1440,40 L1440,120 L0,120 Z"
                fill="#FDFBF7"
              />
            </svg>
          </div>
        </motion.div>

        {/* --- Main Content Section --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="px-5 py-2 space-y-8"
        >
          {/* 1. Category Circular Carousel */}
          <motion.div variants={itemVariants}>
            {/* Modernized Header (No 'See All') */}
            <div className="mb-6 px-1">
              <h3 className="text-[#5A1720] text-[22px] font-black tracking-tight leading-none">
                Most Booked Events
              </h3>
              <p className="text-gray-400 text-xs font-medium mt-1.5">
                Discover our trending categories
              </p>
            </div>

            <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x px-1">
              {[
                {
                  name: "Sangeet",
                  img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=200&auto=format&fit=crop",
                },
                {
                  name: "Corporate",
                  img: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=200&auto=format&fit=crop",
                },
                {
                  name: "Birthday",
                  img: "https://images.unsplash.com/photo-1530103862676-de3c9de59f9e?q=80&w=200&auto=format&fit=crop",
                },
                {
                  name: "Wedding",
                  img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=200&auto=format&fit=crop",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-2.5 shrink-0 snap-start group cursor-pointer"
                >
                  {/* Simple & Clean Category Avatar */}
                  <div className="w-[76px] h-[76px] rounded-full shadow-md border-[3px] border-white overflow-hidden bg-gray-50 group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-xs font-bold text-[#5A1720] group-hover:text-[#8E131E] transition-colors">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 2. Interactive Stacked Card Carousel */}
          <motion.div variants={itemVariants}>
            <div className="mb-6 px-1">
              <h3 className="text-[#5A1720] text-[22px] font-black tracking-tight leading-none">
                Featured Packages<span className="text-[#F3A83B] ml-1">.</span>
              </h3>
              <p className="text-gray-400 text-xs font-medium mt-1.5">
                Curated experiences just for you
              </p>
            </div>

            {/* Framer Motion Stacked Carousel Area */}
            <div className="relative w-full h-[400px] flex justify-center items-center overflow-hidden touch-none -mx-2">
              <AnimatePresence>
                {featuredCards.map((card, index) => {
                  const isActive = index === activeCardIndex;
                  // Calculate dynamic positions for the coverflow effect
                  const xOffset = (index - activeCardIndex) * 140;
                  const scale = isActive ? 1 : 0.85;
                  const zIndex = 20 - Math.abs(index - activeCardIndex);
                  const opacity =
                    Math.abs(index - activeCardIndex) > 1
                      ? 0
                      : isActive
                        ? 1
                        : 0.5;

                  return (
                    <motion.div
                      key={card.id}
                      animate={{
                        x: xOffset,
                        scale: scale,
                        zIndex: zIndex,
                        opacity: opacity,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 250,
                        damping: 25,
                        mass: 0.8,
                      }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      onDragEnd={handleDragEnd}
                      className="absolute w-[280px] h-[370px] rounded-[32px] overflow-hidden shadow-[0_15px_40px_-10px_rgba(0,0,0,0.3)] cursor-grab active:cursor-grabbing bg-gray-900"
                    >
                      {/* Background Image */}
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${card.img})` }}
                      />
                      {/* Dark Gradient Overlay for text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#111111]/60 to-transparent" />

                      {/* Top Right Heart Button */}
                      <button className="absolute top-4 right-4 w-9 h-9 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:bg-white/30 transition-colors">
                        <Heart size={16} className="text-white stroke-[2.5]" />
                      </button>

                      {/* Card Content (Positioned at bottom exactly like image) */}
                      <div className="absolute bottom-0 left-0 w-full p-4">
                        <p className="text-gray-300 text-[11px] font-semibold tracking-wide mb-0.5">
                          {card.subtitle}
                        </p>
                        <h4 className="text-white font-extrabold text-2xl tracking-tight mb-2.5">
                          {card.title}
                        </h4>

                        {/* Stats Row */}
                        <div className="flex items-center gap-2.5 mb-5">
                          <div className="bg-black/40 backdrop-blur-md rounded-full px-2.5 py-1 flex items-center gap-1.5 border border-white/10">
                            <Star size={12} className="text-white fill-white" />
                            <span className="text-white text-xs font-bold">
                              {card.rating}
                            </span>
                          </div>
                          <span className="text-gray-300 text-xs font-medium">
                            {card.reviews}
                          </span>
                        </div>

                        {/* Exactly Replicated See More Button */}
                        <button className="w-full bg-[#202022] border border-white/10 rounded-[28px] p-1.5 flex items-center relative h-[52px] hover:bg-[#2a2a2d] transition-colors">
                          <span className="flex-1 text-center text-white text-[13px] font-semibold pl-8">
                            See more
                          </span>
                          <div className="absolute right-1.5 w-[40px] h-[40px] bg-white rounded-full flex items-center justify-center shadow-md">
                            <ChevronRight
                              size={20}
                              className="text-[#202022]"
                              strokeWidth={2.5}
                            />
                          </div>
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Pagination Dots indicator */}
            <div className="flex justify-center gap-2 mt-4">
              {featuredCards.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${activeCardIndex === idx ? "w-6 bg-[#8E131E]" : "w-1.5 bg-gray-300"}`}
                />
              ))}
            </div>
          </motion.div>

          {/* 3. Refer & Earn Section */}
          <motion.div variants={itemVariants} className="pb-10 px-1">
            <div className="bg-white border border-[#F3E5E6] rounded-2xl p-5 flex items-center justify-between shadow-sm relative overflow-hidden">
              <div className="w-[60%] z-10">
                <h3 className="text-[#8E131E] text-xl font-bold italic font-serif mb-2">
                  Refer & Earn
                </h3>
                <p className="text-[#8E131E]/80 text-[11px] leading-relaxed font-medium">
                  Invite friends and get 1000
                  <br />
                  Shadi Easy Coins per
                  <br />
                  referral!
                </p>
              </div>

              {/* Decorative Gift Boxes (Built with CSS/Emojis for perfect rendering without external assets) */}
              <div className="absolute right-0 bottom-0 w-[45%] h-full flex items-end justify-center pb-2 bg-gradient-to-l from-[#FDFBF7] to-transparent">
                <div className="relative text-5xl flex items-end -mr-4">
                  <span className="absolute -left-6 bottom-0 text-3xl opacity-90 z-10">
                    🎁
                  </span>
                  <span className="relative z-20 text-6xl drop-shadow-md">
                    🎁
                  </span>
                  <span className="absolute -right-2 bottom-4 text-2xl opacity-80">
                    🎊
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Global styles for hiding scrollbars but keeping functionality */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `,
        }}
      />
    </div>
  );
};

export default LandingPage;
