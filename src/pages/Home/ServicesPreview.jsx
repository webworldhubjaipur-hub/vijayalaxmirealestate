import { motion } from "framer-motion";
import {
  FaMapMarkedAlt,
  FaBuilding,
  FaCity,
  FaLeaf,
  FaHandshake,
  FaArrowRight,
} from "react-icons/fa";

// Images (replace with real images)
import plotsImg from "../../assets/Images/service-plots.jpg";
import flatsImg from "../../assets/Images/service-flats.jpg";
import commercialImg from "../../assets/Images/service-commercial.jpg";
import farmhouseImg from "../../assets/Images/service-farmhouse.jpg";
import consultancyImg from "../../assets/Images/service-consultancy.jpg";
import landImg from "../../assets/Images/service-land.jpg"

const services = [
  {
    title: "Residential Plots",
    desc: "Approved residential plots in prime & fast-growing locations.",
    icon: FaMapMarkedAlt,
    image: plotsImg,
  },
  {
    title: "Flats & Apartments",
    desc: "Ready-to-move & under-construction flats with modern amenities.",
    icon: FaBuilding,
    image: flatsImg,
  },
  {
    title: "Commercial Property",
    desc: "Shops, offices & commercial spaces with high ROI potential.",
    icon: FaCity,
    image: commercialImg,
  },
  {
    title: "Farm House & Land",
    desc: "Agricultural land & farmhouse investments for peaceful living.",
    icon: FaLeaf,
    image: farmhouseImg,
  },
  {
    title: "Property Consultancy",
    desc: "Expert guidance for buying, selling & investing in properties.",
    icon: FaHandshake,
    image: consultancyImg,
  },
  {
    title: "land",
    desc: "Expert guidance for buying, selling & investing in properties.",
    icon: FaHandshake,
    image: landImg,
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#222121]">
          Our <span className="text-[#75C540]">Services</span>
        </h2>

        <p className="text-center text-[#666] max-w-2xl mx-auto mt-4">
          Vijaylaxmi Real Estate provides complete property solutions with
          transparency, trust and market expertise.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mt-14">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            >
              {/* Image */}
              <img
                src={service.image}
                alt={service.title}
                className="h-72 w-full object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

              {/* Content */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <service.icon
                  size={36}
                  className="text-[#75C540] mb-3"
                />

                <h3 className="text-xl font-semibold">
                  {service.title}
                </h3>

                <p className="text-sm text-white/80 mt-2">
                  {service.desc}
                </p>

                <div c lassName="flex items-center gap-2 mt-4 text-[#75C540] font-semibold">
                  View Details <FaArrowRight />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
