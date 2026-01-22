import { Link } from "react-router-dom";
import Navbar from "./Navbar";

export default function Header() {
    return (
        <header className="bg-white shadow">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-1">
                <img src="/assets/images/logo1.png" className="h-25" />
                <Navbar />
            </div>
        </header>
    );
}
