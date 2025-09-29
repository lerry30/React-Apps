import { SiSpacex } from 'react-icons/si';
import { FiArrowRight, FiMapPin } from 'react-icons/fi';
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValueEvent } from 'framer-motion';
import { ReactLenis } from 'lenis/dist/lenis-react';

import { useRef } from 'react';

const App = () => {
    return (
        <div className="bg-zinc-950">
            <ReactLenis root options={{ lerp: 0.05 }}>
                <Nav />
                <Hero />
                <Schedule />
                {/*<div className="h-screen"></div>*/}
            </ReactLenis>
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
            <ParallaxImages />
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

const ParallaxImages = () => {
    return (
        <div className="relative z-10 mx-auto max-w-5xl px-4 pt-[200px]">
            <ParallaxImg
                src="https://images.unsplash.com/photo-1516850228053-a807778c4e0f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Rocket landing"
                className="w-1/3"
                start={60}
                end={-60}
            />
            <ParallaxImg
                src="https://images.unsplash.com/photo-1633169747451-24ebe52e39b0?q=80&w=879&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Space X raptor"
                className="w-1/2 mx-auto"
                start={80}
                end={-600}
            />
        </div>
    );
}

const ParallaxImg = ({src, alt, className, start, end}) => {
    const imageRef = useRef(null);
    const {scrollYProgress} = useScroll({
        target: imageRef,
        //offset: ['start end', 'end start'],
        offset: [`${start}px end`, `end ${end * -1}px`],
    });

    //useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    //    console.log(latest);
    //});
    
    const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);
    const scale = useTransform(scrollYProgress, [0.75, 1], [1, 0.85]);
    const translateY = useTransform(scrollYProgress, [0, 1], [start, end]);
    const transform = useMotionTemplate`scale(${scale}) translateY(${translateY}px)`;

    return (
        <motion.img
            ref={imageRef}
            src={src} 
            alt={alt} 
            className={className} 
            style={{
                opacity,
                transform,
            }}
        /> 
    );
}

const Schedule = () => {
    return (
        <section
            id="launch-schedule"
            className="mx-auto max-w-5xl px-4 py-48 text-white"
        >
            <motion.h1
                initial={{ y: 48, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ ease: "easeInOut", duration: 0.75 }}
                className="mb-20 text-4xl font-black uppercase text-zinc-50"
            >
                Launch Schedule
            </motion.h1>
            <ScheduleItem title="NG-21" date="Dec 9th" location="Florida" />
            <ScheduleItem title="Starlink" date="Dec 20th" location="Texas" />
            <ScheduleItem title="Starlink" date="Jan 13th" location="Florida" />
            <ScheduleItem title="Turksat 6A" date="Feb 22nd" location="Florida" />
            <ScheduleItem title="NROL-186" date="Mar 1st" location="California" />
            <ScheduleItem title="GOES-U" date="Mar 8th" location="California" />
            <ScheduleItem title="ASTRA 1P" date="Apr 8th" location="Texas" />
        </section>
    );
};

const ScheduleItem = ({ title, date, location }) => {
    return (
        <motion.div
            initial={{ y: 48, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ ease: "easeInOut", duration: 0.75 }}
            className="mb-9 flex items-center justify-between border-b border-zinc-800 px-3 pb-9"
        >
            <div>
                <p className="mb-1.5 text-xl text-zinc-50">{title}</p>
                <p className="text-sm uppercase text-zinc-500">{date}</p>
            </div>
            <div className="flex items-center gap-1.5 text-end text-sm uppercase text-zinc-500">
                <p>{location}</p>
                <FiMapPin />
            </div>
        </motion.div>
    );
};

export default App;
