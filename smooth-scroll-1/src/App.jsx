import { SiSpacex } from 'react-icons/si';
import { FiArrowRight } from 'react-icons/fi';
import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion';

const App = () => {
    return (
        <div className="bg-zinc-950">
            <Nav />
            <Hero />
            <div className="h-screen"></div>
        </div>
    );
}

const Nav = () => {
    return (
        <div className="fixed left-0 right-0 top-0 z-50 flex item-center justify-between px-6 py-3 text-white">
            <SiSpacex className="text-3xl" />
            <button
                onClick={() => {
                    document.getElementById('launch-schedule')?.scrollIntoView({behavior: 'smooth'});
                }}
                className="flex items-center gap-1 text-xs text-zinc-400"
            >
                LAUNCH SCHEDULE <FiArrowRight />
            </button>
        </div>
    );
}

const SECTION_HEIGHT = 1500;

const Hero = () => {
    return (
        <div 
            className="relative w-full" 
            style={{height: `calc(${SECTION_HEIGHT}px + 100vh)`}}
        >
            <CenterImage />
            <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-b from-zinc-950/0 to-zinc-950"></div>
        </div>
    );
}

const CenterImage = () => {
    const { scrollY } = useScroll();

    const opacity = useTransform(scrollY, [SECTION_HEIGHT, SECTION_HEIGHT + 500], [1, 0]); 
    const backgroundSize = useTransform(scrollY, [0, SECTION_HEIGHT + 500], ['170%', '100%']);
    // clippath
    const clip1 = useTransform(scrollY, [0, SECTION_HEIGHT], [25, 0]);
    const clip2 = useTransform(scrollY, [0, SECTION_HEIGHT], [75, 100]);
    const clipPath = useMotionTemplate`polygon(${clip1}% ${clip1}%, ${clip2}% ${clip1}%, ${clip2}% ${clip2}%, ${clip1}% ${clip2}%)`;

    return (
        <motion.div
            className="sticky top-0 h-screen w-full"
            style={{
                opacity,
                backgroundSize,
                clipPath: clipPath,
                backgroundImage: "url(https://images.unsplash.com/photo-1460186136353-977e9d6085a1?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        >
        </motion.div>
    );
}

export default App;
