import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Images (replace with your actual images)
import img1 from "../../assets/Images/bgImg.jpg";
import img2 from "../../assets/Images/bgImg2.jpg";
import img3 from "../../assets/Images/bgImg3.jpg";

const properties = [
  {
    title: "Luxury Residential Plot",
    location: "Greater Noida",
    price: "₹45 Lac",
    image: img1,
    description:
      "Premium residential plot located in a prime gated society with all modern amenities.",
  },
  {
    title: "Commercial Shop",
    location: "Hyderabad",
    price: "₹85 Lac",
    image: img2,
    description:
      "High footfall commercial property suitable for retail and office use.",
  },
  {
    title: "Farm House Land",
    location: "Outskirts",
    price: "₹30 Lac",
    image: img3,
    description:
      "Peaceful farmhouse land perfect for weekend homes and investment.",
  },
];

export default function FeaturedProperties() {
  const [selectedProperty, setSelectedProperty] = useState(null);

  return (
    <section className="py-20 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#222121]">
          Featured <span className="text-[#75C540]">Properties</span>
        </h2>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {properties.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="h-52 w-full object-cover"
              />

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#222121]">
                  {item.title}
                </h3>

                <p className="text-[#555] mt-2">📍 {item.location}</p>

                <p className="text-[#75C540] font-bold mt-3">
                  {item.price}
                </p>

                <button
                  onClick={() => setSelectedProperty(item)}
                  className="mt-4 w-full bg-[#75C540] text-[#222121] py-2 rounded-lg font-semibold hover:bg-[#222121] hover:text-white transition"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🔍 Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white max-w-lg w-full rounded-2xl overflow-hidden"
            >
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#222121]">
                  {selectedProperty.title}
                </h3>

                <p className="text-[#555] mt-2">
                  📍 {selectedProperty.location}
                </p>

                <p className="text-[#75C540] font-bold mt-2 text-lg">
                  {selectedProperty.price}
                </p>

                <p className="text-[#666] mt-4">
                  {selectedProperty.description}
                </p>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => setSelectedProperty(null)}
                    className="flex-1 border border-[#222121] py-2 rounded-lg font-semibold hover:bg-[#222121] hover:text-white transition"
                  >
                    Close
                  </button>

                  <button className="flex-1 bg-[#75C540] py-2 rounded-lg font-semibold hover:bg-[#5aa92f] transition">
                    Contact Now
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
