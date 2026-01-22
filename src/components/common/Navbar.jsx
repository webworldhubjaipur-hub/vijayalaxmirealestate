import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react"; // optional icon lib

export default function Navbar() {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [serviceOpen, setServiceOpen] = useState(false);

    const activeClass =
        "text-[#75C540] border-b-2 border-[#75C540]";
    const normalClass =
        "hover:text-[#75C540]";

    const services = [
        ["Residential Plots", "residential"],
        ["Flats / Apartments", "flats"],
        ["Commercial Property", "commercial"],
        ["Farm House / Land", "farmhouse"],
        ["Property Consultancy", "consultancy"],
    ];

    return (
        <>
            {/* ================= DESKTOP NAV ================= */}
            <nav className="hidden lg:flex gap-6 font-medium text-[#222121] relative">
                <NavLink to="/" end className={({ isActive }) => isActive ? activeClass : normalClass}>
                    Home
                </NavLink>

                <NavLink to="/about" className={({ isActive }) => isActive ? activeClass : normalClass}>
                    About Us
                </NavLink>

                {/* Services dropdown */}
                <div
                    className="relative"
                    onMouseEnter={() => setServiceOpen(true)}
                    onMouseLeave={() => setServiceOpen(false)}
                >
                    <span className="cursor-pointer hover:text-[#75C540]">
                        Services ▾
                    </span>

                    {serviceOpen && (
                        <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-md w-56 z-50">
                            <ul className="py-2 text-sm">
                                {services.map(([label, path]) => (
                                    <li
                                        key={path}
                                        className="px-4 py-2 hover:bg-[#75C540] hover:text-white"
                                    >
                                        <NavLink to={`/services/${path}`}>
                                            {label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                <NavLink to="/contact" className={({ isActive }) => isActive ? activeClass : normalClass}>
                    Contact Us
                </NavLink>

                <NavLink to="/gallery" className={({ isActive }) => isActive ? activeClass : normalClass}>
                    Gallery
                </NavLink>

                <NavLink to="/video" className={({ isActive }) => isActive ? activeClass : normalClass}>
                    Video
                </NavLink>
            </nav>

            {/* ================= MOBILE BUTTON ================= */}
            <button
                className="lg:hidden"
                onClick={() => setDrawerOpen(true)}
            >
                <Menu size={28} />
            </button>

            {/* ================= OVERLAY ================= */}
            {drawerOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40"
                    onClick={() => setDrawerOpen(false)}
                />
            )}

            {/* ================= LEFT DRAWER ================= */}
            <div
                className={`fixed top-0 left-0 h-full w-72 bg-white z-50 transform transition-transform duration-300
                ${drawerOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold">Menu</h2>
                    <button onClick={() => setDrawerOpen(false)}>
                        <X />
                    </button>
                </div>

                {/* Menu */}
                <div className="flex flex-col p-4 gap-4 font-medium">
                    <NavLink onClick={() => setDrawerOpen(false)} to="/">Home</NavLink>
                    <NavLink onClick={() => setDrawerOpen(false)} to="/about">About Us</NavLink>

                    {/* Services (Mobile Expand) */}
                    <div>
                        <button
                            onClick={() => setServiceOpen(!serviceOpen)}
                            className="flex justify-between w-full"
                        >
                            Services
                            <span>{serviceOpen ? "−" : "+"}</span>
                        </button>

                        {serviceOpen && (
                            <div className="ml-4 mt-2 flex flex-col gap-2 text-sm">
                                {services.map(([label, path]) => (
                                    <NavLink
                                        key={path}
                                        to={`/services/${path}`}
                                        onClick={() => setDrawerOpen(false)}
                                        className="hover:text-[#75C540]"
                                    >
                                        {label}
                                    </NavLink>
                                ))}
                            </div>
                        )}
                    </div>

                    <NavLink onClick={() => setDrawerOpen(false)} to="/contact">Contact Us</NavLink>
                    <NavLink onClick={() => setDrawerOpen(false)} to="/gallery">Gallery</NavLink>
                    <NavLink onClick={() => setDrawerOpen(false)} to="/video">Video</NavLink>
                </div>
            </div>
        </>
    );
}
