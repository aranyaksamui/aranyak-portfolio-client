import { useCallback, useState } from "react";
import ScrollReveal from "../components/ScrollReveal";
import Blogs from "../sections/home_sections/Blogs";
import Intro from "../sections/home_sections/Intro";
import Project from "../sections/home_sections/Project";
import Skills from "../sections/home_sections/Skills";
import Socials from "../sections/home_sections/Socials";

let introPlayed = false; // survives route changes, resets on refresh

// The home page
function HomePage() {
    const envMode = import.meta.env.VITE_NODE_ENV;
    const isLoading = false;

    const [skip] = useState(
        () => introPlayed || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const [showRest, setShowRest] = useState(skip);

    const handleComplete = useCallback(() => {
        introPlayed = true;
        setShowRest(true);
    }, []);

    return (
        <div className="flex flex-col w-full space-y-32 pt-10 pb-20">
            {envMode === "development" &&
                <div className="fixed bottom-4 left-4 p-4 bg-black text-white">
                    <div className="sm:hidden">XS: &lt;360px</div>
                    <div className="hidden sm:block md:hidden">SM: 360-663px</div>
                    <div className="hidden md:block lg:hidden">MD: 664-1023px</div>
                    <div className="hidden lg:block xl:hidden">LG: 1024-1279px</div>
                    <div className="hidden xl:block 2xl:hidden">XL: 1280-1535px</div>
                    <div className="hidden 2xl:block">2XL: ≥1920px</div>
                </div>}

            <Intro isLoading={isLoading} skipAnimation={skip} onComplete={handleComplete} />

            <div
                className={`flex flex-col w-full space-y-32 transition-all duration-700 ${
                    showRest ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 invisible"
                }`}
            >
                <ScrollReveal>
                    <Skills />
                </ScrollReveal>
                <ScrollReveal>
                    <Project />
                </ScrollReveal>
                <ScrollReveal>
                    <Blogs />
                </ScrollReveal>
                <ScrollReveal>
                    <Socials />
                </ScrollReveal>
            </div>
        </div>
    );
}

export default HomePage;