import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaEnvelope,
    FaHome,
    FaPhoneAlt,
    FaInfoCircle,
    FaTwitter,
    FaLinkedinIn,
    FaPinterestP,
    FaBuilding,
    FaMapMarkedAlt,
    FaFileContract,
} from "react-icons/fa";

import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { Link } from "react-router-dom";

// Assets
import Logo from "../../assets/Images/logo1.png";
import bgImg from "../../assets/Images/image.png";

// Services Data
const servicesData = [
    { name: "Residential Plots", path: "/services/residential", icon: FaBuilding },
    { name: "Flats & Apartments", path: "/services/flats", icon: FaBuilding },
    { name: "Commercial Property", path: "/services/commercial", icon: FaBuilding },
    { name: "Farm House & Land", path: "/services/farmhouse", icon: FaMapMarkedAlt },
    { name: "Property Consultancy", path: "/services/consultancy", icon: FaFileContract },
];

export default function Footer() {
    const controls = useAnimation();
    const { ref, inView } = useInView({
        threshold: 0.2,
        triggerOnce: true,
    });

    useEffect(() => {
        if (inView) controls.start("visible");
    }, [inView, controls]);

    return (
        <motion.footer
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={{
                hidden: { opacity: 0, y: 60 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
            }}
            className="relative text-white w-full z-10"
            style={{
                backgroundImage: `url(${bgImg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Background Overlay */}
            <div className="absolute inset-0 bg-[#095A34]/90 pointer-events-none z-0"></div>

            {/* ================= MAIN FOOTER ================= */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">

                {/* About */}
                <div>
                    <img
                        src={Logo}
                        alt="Vijaylaxmi Real Estate"
                        className="w-44 mb-4"
                    />
                    <p className="text-[#B5B4B6] leading-relaxed">
                        Vijaylaxmi Real Estate is a trusted name in residential,
                        commercial & investment properties, delivering value,
                        transparency and long-term trust.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-xl font-semibold mb-4 text-[#75C540]">
                        Quick Links
                    </h4>
                    <ul className="space-y-2">
                        {[
                            ["Home", "/", FaHome],
                            ["About Us", "/about", FaInfoCircle],
                            ["Services", "/services", FaBuilding],
                            ["Gallery", "/gallery", FaMapMarkedAlt],
                            ["Contact Us", "/contact", FaPhoneAlt],
                        ].map(([text, link, Icon], i) => (
                            <li key={i}>
                                <Link
                                    to={link}
                                    className="flex items-center gap-2 text-[#B5B4B6] hover:text-[#75C540] transition"
                                >
                                    <Icon className="text-[#75C540]" />
                                    {text}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h4 className="text-xl font-semibold mb-4 text-[#75C540]">
                        Our Services
                    </h4>
                    <ul className="space-y-2">
                        {servicesData.map(({ name, path, icon: Icon }, i) => (
                            <li key={i}>
                                <Link
                                    to={path}
                                    className="flex items-center gap-2 text-[#B5B4B6] hover:text-[#75C540] transition"
                                >
                                    <Icon className="text-[#75C540]" />
                                    {name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Social Icons */}
                    <div className="flex gap-3 mt-6">
                        {[
                            ["https://www.facebook.com/VijaylaxmiRealEstateHyderabad/", FaFacebookF],
                            ["https://www.instagram.com/vijaylaxmirealestate/", FaInstagram],
                            ["https://twitter.com/vijayalaxmireal", FaTwitter],
                            ["https://www.linkedin.com/in/vijayalaxmirealestate/", FaLinkedinIn],
                            ["https://www.pinterest.com/VijaylaxmiRealEstate/", FaPinterestP],
                            ["https://www.youtube.com/@VijaylaxmiRealEstate", FaYoutube],
                        ].map(([url, Icon], i) => (
                            <a
                                key={i}
                                href={url}
                                target="_blank"
                                rel="noreferrer"
                                className="w-9 h-9 flex items-center justify-center
                                rounded-full border border-white/30
                                text-[#75C540]
                                hover:bg-[#75C540] hover:text-[#222121]
                                transition"
                            >
                                <Icon size={16} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="text-xl font-semibold mb-4 text-[#75C540]">
                        Contact Info
                    </h4>

                    <p className="flex items-center gap-2 text-[#B5B4B6] py-1">
                        <FaPhoneAlt className="text-[#75C540]" />
                        +91 9XXXXXXXXX
                    </p>

                    <p className="flex items-center gap-2 text-[#B5B4B6] py-1">
                        <FaEnvelope className="text-[#75C540]" />
                        info@vijaylaxmirealestate.com
                    </p>

                    <p className="text-[#B5B4B6] mt-3 text-sm">
                        <strong>Office:</strong><br />
                        Hyderabad / Greater Noida
                    </p>
                </div>
            </div>

            {/* ================= BOTTOM BAR ================= */}
            <div className="relative z-20 bg-[#222121] py-5">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-sm px-6 text-[#B5B4B6]">
                    <p>
                        © {new Date().getFullYear()} Vijaylaxmi Real Estate.
                        All Rights Reserved.
                    </p>

                    <span>
                        Developed & Designed by{" "}
                        <a
                            href="https://webworldhub.co.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#75C540] font-semibold"
                        >
                            Web World Hub
                        </a>
                    </span>
                </div>
            </div>
        </motion.footer>
    );
}
