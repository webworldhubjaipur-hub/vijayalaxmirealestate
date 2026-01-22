import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

// Images
import bg1 from "../../assets/Images/bgImg.jpg";
import bg2 from "../../assets/Images/bgImg2.jpg";
import bg3 from "../../assets/Images/bgImg3.jpg";

// 🔤 Word animation
const sentence = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const word = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative h-[90vh] overflow-hidden">
      {/* 🔁 Background Slider */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
        className="h-full"
      >
        {[bg1, bg2, bg3].map((img, i) => (
          <SwiperSlide key={i}>
            <div
              className="h-[90vh] bg-cover bg-center"
              style={{ backgroundImage: `url(${img})` }}
            >
              <div className="absolute inset-0 bg-black/60"></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 🧠 Content */}
      <div className="absolute inset-0 flex items-center justify-center z-10 px-6">
        <div className="max-w-5xl w-full text-center text-white">
          {/* 📝 Animated Heading */}
          <motion.h1
            variants={sentence}
            initial="hidden"
            animate="visible"
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            {"Trusted Real Estate".split(" ").map((text, i) => (
              <motion.span
                key={i}
                variants={word}
                className="inline-block mr-3"
              >
                {text}
              </motion.span>
            ))}
            <br />
            {"Solutions For You".split(" ").map((text, i) => (
              <motion.span
                key={i}
                variants={word}
                className="inline-block mr-3 text-[#75C540]"
              >
                {text}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-[#B5B4B6] mt-6 text-lg"
          >
            Buy • Sell • Invest in Residential & Commercial Properties with
            Vijaylaxmi Real Estate
          </motion.p>

          {/* 🔍 Property Search Form
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="bg-white/95 rounded-xl p-6 mt-10 grid grid-cols-1 md:grid-cols-4 gap-4 text-[#222121]"
          >
            <select className="border p-3 rounded-lg">
              <option>Property Type</option>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Plots</option>
            </select>

            <select className="border p-3 rounded-lg">
              <option>Location</option>
              <option>Hyderabad</option>
              <option>Greater Noida</option>
            </select>

            <select className="border p-3 rounded-lg">
              <option>Budget</option>
              <option>₹20L – ₹50L</option>
              <option>₹50L – ₹1Cr</option>
              <option>₹1Cr+</option>
            </select>

            <button className="bg-[#75C540] text-[#222121] font-semibold rounded-lg hover:bg-[#5aa92f] transition">
              Search
            </button>
          </motion.div> */}

          {/* 🔗 CTA Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Link
              to="/services"
              className="bg-[#75C540] text-[#222121] px-8 py-3 rounded-full font-semibold hover:bg-white transition"
            >
              Explore Services
            </Link>

            <Link
              to="/contact"
              className="border border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-[#222121] transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
