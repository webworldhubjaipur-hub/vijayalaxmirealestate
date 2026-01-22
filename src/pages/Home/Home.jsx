import Hero from "./Hero";
import ServicesPreview from "./ServicesPreview";
import FeaturedProperties from "./FeaturedProperties"

export default function Home() {
    return (
        <main className="overflow-hidden">
            <Hero />
            <ServicesPreview />
            <FeaturedProperties />
        </main>);
}
