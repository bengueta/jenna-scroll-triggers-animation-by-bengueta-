import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
// ═══════════════════════════════════════════
// 1. CONFIG & DATA
// ═══════════════════════════════════════════
const FONT = "'Inter Tight', sans-serif";
const IMG = {
    hero: ["https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=1600&h=1000&fit=crop"],
    services: [
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=1000&fit=crop",
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=1000&fit=crop",
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=1000&fit=crop",
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=1000&fit=crop",
    ],
};
const CASE_STUDIES = [
    {
        category: "AI DEVELOPMENT",
        title: "NEURAL ARCHITECTURE",
        desc: "Custom LLM integration and autonomous agents driving 400% workflow efficiency. Deep learning models applied to data extraction.",
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=800&fit=crop"
    },
    {
        category: "ENTERPRISE SEO",
        title: "SEARCH DOMINANCE",
        desc: "Algorithmic engineering to capture Google's top SERP real estate. Reverse-engineering search intents for 2M+ organic monthly hits.",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop"
    },
    {
        category: "GROWTH SYSTEMS",
        title: "TRAFFIC ENGINES",
        desc: "High-velocity acquisition loops, programmatic ad infrastructure, and automated funnel mapping for massive traffic scaling.",
        img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=800&fit=crop"
    }
];
const SERVICES = [
    { title: "3D ART", desc: "IMMERSIVE VISUALS WITH CINEMATIC DEPTH." },
    { title: "WEB DEV", desc: "AWWWARDS LEVEL CREATIVE DEVELOPMENT." },
    { title: "MOTION", desc: "FLUID, PHYSICS-BASED INTERACTION." },
    { title: "IDENTITY", desc: "BRUTALIST & MINIMAL BRAND ARCHITECTURE." },
];
// ═══════════════════════════════════════════
// 2. DEPENDENCY LOADER & CUSTOM HOOKS
// ═══════════════════════════════════════════
function useDependencies() {
    const [ready, setReady] = useState(false);
    useEffect(() => {
        if (window.gsap && window.ScrollTrigger && window.Lenis)
            return setReady(true);
        const loadScript = (src) => new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
        (async () => {
            try {
                await Promise.all([
                    loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"),
                    loadScript("https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.29/bundled/lenis.min.js")
                ]);
                await loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js");
                window.gsap.registerPlugin(window.ScrollTrigger);
                setReady(true);
            }
            catch (error) {
                console.error("Failed to load GSAP/Lenis", error);
            }
        })();
    }, []);
    return ready;
}
// Custom Hook לאופטימיזציית קוד GSAP מניעת שכפול וניהול Context
function useGSAP(callback, dependencies = []) {
    useLayoutEffect(() => {
        if (!window.gsap)
            return;
        const ctx = window.gsap.context(callback);
        return () => ctx.revert();
    }, dependencies);
}
// ═══════════════════════════════════════════
// 3. CORE SYSTEMS
// ═══════════════════════════════════════════
function GlobalStyles() {
    return (_jsx("style", { children: `
      @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap');
      *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
      html.lenis, html.lenis body { height: auto; }
      .lenis.lenis-smooth { scroll-behavior: auto !important; }
      .lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }
      .lenis.lenis-stopped { overflow: hidden; }
      .lenis.lenis-smooth iframe { pointer-events: none; }
      html, body { 
        background: #000; color: #fff; font-family: ${FONT};
        -webkit-font-smoothing: antialiased; cursor: none; overflow-x: hidden;
      }
      body { max-width: 100vw; overscroll-behavior-y: none; }
      ::selection { background: #ff2d2d; color: #fff; }
      ::-webkit-scrollbar { display: none; } 
      a, button { cursor: none; outline: none; }
      .text-outline { -webkit-text-stroke: 1.5px rgba(255,255,255,0.8); color: transparent; }
    ` }));
}
function CinematicFilters() {
    return (_jsx("svg", { className: "fixed w-0 h-0 pointer-events-none z-[-1]", children: _jsxs("defs", { children: [_jsxs("filter", { id: "movie-inner-shadow", children: [_jsx("feOffset", { dx: "0", dy: "8" }), _jsx("feGaussianBlur", { stdDeviation: "6", result: "offset-blur" }), _jsx("feComposite", { operator: "out", in: "SourceGraphic", in2: "offset-blur", result: "inverse" }), _jsx("feFlood", { floodColor: "black", floodOpacity: "0.85", result: "color" }), _jsx("feComposite", { operator: "in", in: "color", in2: "inverse", result: "shadow" }), _jsx("feComposite", { operator: "over", in: "shadow", in2: "SourceGraphic" })] }), _jsx("filter", { id: "noiseFilter", children: _jsx("feTurbulence", { type: "fractalNoise", baseFrequency: "0.85", numOctaves: "3", stitchTiles: "stitch" }) })] }) }));
}
function Noise() {
    return _jsx("div", { className: "pointer-events-none fixed inset-0 z-[9998] opacity-[0.04] mix-blend-screen", style: { backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` } });
}
function SmoothScroll() {
    useGSAP(() => {
        const lenis = new window.Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            smoothWheel: true,
            touchMultiplier: 2,
        });
        lenis.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => lenis.raf(time * 1000));
        window.gsap.ticker.lagSmoothing(0);
        return () => lenis.destroy();
    });
    return null;
}
function Cursor() {
    const cursorRef = useRef(null);
    useGSAP(() => {
        const { quickTo } = window.gsap;
        const xTo = quickTo(cursorRef.current, "x", { duration: 0.4, ease: "power3" });
        const yTo = quickTo(cursorRef.current, "y", { duration: 0.4, ease: "power3" });
        const sizeTo = quickTo(cursorRef.current, "width", { duration: 0.3, ease: "power3" });
        const heightTo = quickTo(cursorRef.current, "height", { duration: 0.3, ease: "power3" });
        const onMouseMove = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
            const isHovering = e.target.closest("a, button, .cursor-hover");
            sizeTo(isHovering ? 80 : 16);
            heightTo(isHovering ? 80 : 16);
        };
        window.addEventListener("mousemove", onMouseMove);
        return () => window.removeEventListener("mousemove", onMouseMove);
    });
    return _jsx("div", { ref: cursorRef, className: "fixed top-0 left-0 pointer-events-none rounded-full mix-blend-difference z-[9999] bg-white will-change-transform", style: { width: 16, height: 16, transform: "translate(-50%, -50%)" } });
}
function Magnetic({ children, amount = 0.3 }) {
    const ref = useRef(null);
    useGSAP(() => {
        const xTo = window.gsap.quickTo(ref.current, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
        const yTo = window.gsap.quickTo(ref.current, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });
        const handleMouse = (e) => {
            const { clientX, clientY } = e;
            const { height, width, left, top } = ref.current.getBoundingClientRect();
            xTo((clientX - (left + width / 2)) * amount);
            yTo((clientY - (top + height / 2)) * amount);
        };
        const reset = () => { xTo(0); yTo(0); };
        ref.current.addEventListener("mousemove", handleMouse);
        ref.current.addEventListener("mouseleave", reset);
        return () => {
            ref.current?.removeEventListener("mousemove", handleMouse);
            ref.current?.removeEventListener("mouseleave", reset);
        };
    });
    return _jsx("div", { ref: ref, className: "inline-block z-50 will-change-transform", children: children });
}
// ═══════════════════════════════════════════
// 4. UI COMPONENTS
// ═══════════════════════════════════════════
function ScrubText({ text, style }) {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    useGSAP(() => {
        window.gsap.fromTo(textRef.current.children, { opacity: 0, z: -250, rotationX: 90, scale: 0.3 }, {
            opacity: 1, z: 0, rotationX: 0, scale: 1, stagger: 0.05, ease: "power2.out",
            scrollTrigger: { trigger: containerRef.current, start: "center center", end: "+=150%", pin: true, scrub: 1 }
        });
    });
    return (_jsx("div", { ref: containerRef, className: "w-full h-screen flex items-center justify-center", style: { perspective: "1200px" }, children: _jsx("p", { ref: textRef, style: { display: "flex", flexWrap: "wrap", justifyContent: "center", margin: 0, transformStyle: "preserve-3d", ...style }, children: text.split(" ").map((word, i) => (_jsx("span", { style: { display: "inline-block", marginRight: "0.25em", willChange: "opacity, transform", transformOrigin: "50% 50% -50px" }, children: word }, i))) }) }));
}
function AnimatedCounter({ target, suffix = "", label }) {
    const ref = useRef(null);
    const countRef = useRef(null);
    useGSAP(() => {
        const obj = { val: 0 };
        const tl = window.gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 95%", end: "top 60%", scrub: 1 } });
        tl.to(obj, { val: target, ease: "none", onUpdate: () => countRef.current && (countRef.current.innerText = Math.round(obj.val)) }, 0)
            .fromTo(".counter-num", { yPercent: 100 }, { yPercent: 0, ease: "power2.out" }, 0)
            .fromTo(".counter-suffix", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, ease: "back.out(1.5)" }, 0)
            .fromTo(".counter-label", { opacity: 0, y: 10 }, { opacity: 1, y: 0, ease: "power2.out" }, 0);
    }, [target]);
    return (_jsxs("div", { ref: ref, className: "text-center md:text-left flex flex-col items-center md:items-start", children: [_jsxs("div", { className: "flex items-baseline gap-1 overflow-hidden", children: [_jsx("span", { className: "counter-num", ref: countRef, style: { fontWeight: 700, fontSize: "clamp(4rem, 10vw, 8rem)", lineHeight: 0.9, letterSpacing: "-0.04em", color: "#fff" }, children: "0" }), _jsx("span", { className: "counter-suffix text-[#ff2d2d]", style: { fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.5rem)" }, children: suffix })] }), _jsx("p", { className: "counter-label mt-2 font-semibold uppercase tracking-wider text-white/50 text-base", children: label })] }));
}
// ═══════════════════════════════════════════
// 5. PAGE SECTIONS
// ═══════════════════════════════════════════
function Navbar() {
    return (_jsxs("nav", { className: "absolute top-0 left-0 right-0 z-50 flex items-center justify-between mix-blend-difference pointer-events-none py-8 px-[4vw]", children: [_jsx(Magnetic, { children: _jsx("a", { href: "#hero", className: "pointer-events-auto cursor-hover font-bold text-2xl tracking-[0.2em] text-white no-underline", children: "JENNA" }) }), _jsx(Magnetic, { amount: 0.4, children: _jsxs("button", { className: "pointer-events-auto cursor-hover relative flex flex-col justify-center items-center w-12 h-12 bg-transparent border-none gap-2", children: [_jsx("span", { className: "block w-8 h-[2px] bg-white origin-right transition-transform hover:scale-x-75" }), _jsx("span", { className: "block w-8 h-[2px] bg-white origin-right transition-transform hover:scale-x-110" })] }) })] }));
}
function HeroSection() {
    const ref = useRef(null);
    useGSAP(() => {
        const tl = window.gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom start", scrub: true } });
        tl.to(".hero-bg", { yPercent: 40, scale: 1.1, opacity: 0, ease: "none" }, 0);
        tl.to(".hero-text", { yPercent: 80, ease: "none" }, 0);
        window.gsap.fromTo(".hero-bg img", { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 2, ease: "power3.out" });
        window.gsap.fromTo(".hero-label", { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.1, delay: 1, ease: "power3.out" });
    });
    return (_jsxs("section", { ref: ref, id: "hero", className: "relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#000]", children: [_jsx("div", { className: "hero-bg absolute inset-0 z-0 origin-center will-change-transform", children: _jsx("img", { src: IMG.hero[0], alt: "Hero", className: "absolute inset-0 w-full h-full object-cover brightness-[0.35] contrast-[1.1]" }) }), _jsxs("div", { className: "hero-text relative z-10 w-full text-center flex flex-col items-center justify-center pointer-events-none will-change-transform", children: [_jsx("h1", { className: "font-extrabold text-[clamp(4.5rem,18vw,18rem)] leading-[0.85] tracking-tight uppercase m-0 text-white", style: { filter: "url(#movie-inner-shadow)" }, children: "CINEMATIC" }), _jsx("h1", { className: "text-outline font-extrabold text-[clamp(4.5rem,18vw,18rem)] leading-[0.85] tracking-tight uppercase m-0 -mt-[1.5vw]", children: "EXPERIENCE" })] }), _jsx("div", { className: "absolute bottom-10 left-0 right-0 z-10 flex justify-between px-8 md:px-[6vw] mix-blend-difference overflow-hidden", children: ["3D Art", "Web development", "Brand identity", "Motion design"].map((label) => (_jsx("span", { className: "hero-label inline-block font-semibold text-[clamp(0.65rem,1vw,0.85rem)] text-white uppercase tracking-widest", children: label }, label))) })] }));
}
function AboutSection() {
    return (_jsxs("section", { id: "about", className: "relative bg-[#050505] px-6 md:px-[8vw] z-10 overflow-hidden", children: [_jsx("div", { className: "relative z-10 max-w-[1400px] mx-auto", children: _jsx(ScrubText, { text: "WE ARCHITECT DIGITAL EXPERIENCES THAT DEFY CONVENTION. BRUTAL, IMMERSIVE, AND UNAPOLOGETICALLY BOLD. DESIGNING STORIES THAT CONNECT BRANDS AND PEOPLE.", style: { fontWeight: 800, fontSize: "clamp(2rem, 5.5vw, 6rem)", lineHeight: 1.05, color: "#fff", letterSpacing: "-0.02em", textTransform: "uppercase" } }) }), _jsxs("div", { className: "relative z-10 flex flex-col md:flex-row justify-center gap-16 md:gap-40 max-w-[1000px] mx-auto pb-[20vh] pt-[5vh]", children: [_jsx(AnimatedCounter, { target: 15, suffix: "+", label: "Years of brutal work" }), _jsx(AnimatedCounter, { target: 10, suffix: "k", label: "Projects delivered" })] })] }));
}
// ═══════════════════════════════════════════
// 6. HORIZONTAL SCROLL LOGIC
// ═══════════════════════════════════════════
function HorizontalServices() {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    useGSAP(() => {
        const tl = window.gsap.timeline({
            scrollTrigger: { trigger: sectionRef.current, pin: true, scrub: 1, end: () => "+=" + trackRef.current.offsetWidth, invalidateOnRefresh: true }
        });
        // מזיז את כל ה-Track במקום אלמנטים בנפרד (הרבה יותר ביצועי ורספונסיבי)
        tl.to(trackRef.current, { x: () => -(trackRef.current.scrollWidth - window.innerWidth), ease: "none" }, 0);
        tl.fromTo(".horiz-progress", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
        window.gsap.utils.toArray(".horiz-img").forEach((img) => {
            window.gsap.fromTo(img, { xPercent: -15, scale: 1.2 }, { xPercent: 15, scale: 1, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tl, start: "left right", end: "right left", scrub: true } });
        });
    });
    return (_jsxs("section", { ref: sectionRef, id: "services", className: "relative bg-[#000] h-screen overflow-hidden", children: [_jsx("div", { className: "absolute top-[8vh] left-[6vw] z-20 mix-blend-difference pointer-events-none", children: _jsxs("h2", { className: "font-bold text-[clamp(0.9rem,1.5vw,1.2rem)] text-white tracking-[0.2em]", children: ["01 ", _jsx("span", { className: "text-white/40", children: "//" }), " SERVICES"] }) }), _jsx("div", { ref: trackRef, className: "flex h-full will-change-transform", style: { width: `${SERVICES.length * 100}vw` }, children: SERVICES.map((s, i) => (_jsx("div", { className: "w-[100vw] h-full flex items-center justify-center shrink-0 px-[6vw]", children: _jsxs("div", { className: "w-full max-w-[1400px] h-[75vh] flex flex-col-reverse md:flex-row items-center justify-center gap-8 md:gap-16", children: [_jsxs("div", { className: "w-full md:w-1/2 flex flex-col justify-center", children: [_jsx("h3", { className: "font-extrabold text-[clamp(4rem,9vw,8rem)] text-white leading-[0.85] tracking-tight uppercase", style: { filter: "url(#movie-inner-shadow)" }, children: s.title }), _jsx("p", { className: "mt-6 md:mt-8 text-lg md:text-xl max-w-md font-medium text-white/60 leading-relaxed", children: s.desc })] }), _jsxs("div", { className: "w-full md:w-1/2 h-[45vh] md:h-full relative overflow-hidden rounded-xl cursor-hover group bg-[#111]", children: [_jsx("img", { src: IMG.services[i], alt: s.title, className: "horiz-img w-full h-full object-cover origin-center will-change-transform grayscale-[80%] contrast-[1.2]" }), _jsx("div", { className: "absolute inset-0 bg-[#ff2d2d] opacity-0 group-hover:opacity-40 mix-blend-multiply transition-opacity duration-700 pointer-events-none" })] })] }) }, i))) }), _jsx("div", { className: "absolute bottom-[6vh] left-[6vw] right-[6vw] h-[2px] bg-white/10 overflow-hidden", children: _jsx("div", { className: "horiz-progress h-full bg-[#ff2d2d] origin-left will-change-transform" }) })] }));
}
// ═══════════════════════════════════════════
// 7. BOTTOM SECTIONS (STACKING CARDS)
// ═══════════════════════════════════════════
function GiantProjects() {
    const sectionRef = useRef(null);
    useGSAP(() => {
        const cards = window.gsap.utils.toArray(".study-card");
        window.gsap.fromTo(cards[0], { scale: 0.8 }, { scale: 1, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "top top", scrub: 1 } });
        const tl = window.gsap.timeline({
            scrollTrigger: { trigger: sectionRef.current, pin: true, scrub: 1, start: "top top", end: () => `+=${window.innerHeight * cards.length}`, invalidateOnRefresh: true }
        });
        cards.forEach((card, i) => {
            if (i === 0)
                return;
            // נמנע מ-window.innerHeight ישירות באנימציה לאמינות רספונסיבית מוחלטת
            tl.fromTo(card, { yPercent: 120, scale: 0.85 }, { yPercent: 0, scale: 1, ease: "none" }, i);
            for (let j = 0; j < i; j++) {
                tl.to(cards[j], { scale: 1 - (i - j) * 0.05, yPercent: -(i - j) * 4, opacity: 1 - (i - j) * 0.4, ease: "none" }, i);
            }
        });
    });
    return (_jsxs("section", { ref: sectionRef, className: "relative w-full h-screen bg-[#000] overflow-hidden flex items-center justify-center z-10", children: [_jsx("div", { className: "absolute top-[8vh] left-[6vw] z-50 pointer-events-none mix-blend-difference", children: _jsxs("h2", { className: "font-bold text-[clamp(0.9rem,1.5vw,1.2rem)] text-white tracking-[0.2em]", children: ["02 ", _jsx("span", { className: "text-white/40", children: "//" }), " CASE STUDIES"] }) }), _jsx("div", { className: "relative w-full max-w-[1200px] h-[75vh] mx-[6vw] perspective-[2000px]", children: CASE_STUDIES.map((study, i) => (_jsxs("div", { className: "study-card absolute top-0 left-0 w-full h-full rounded-3xl overflow-hidden bg-[#0a0a0a] border border-white/10 flex flex-col md:flex-row will-change-transform shadow-[0_30px_60px_rgba(0,0,0,0.8)]", style: { zIndex: i }, children: [_jsxs("div", { className: "w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center relative z-10", children: [_jsx("span", { className: "text-[#ff2d2d] font-bold tracking-widest text-sm md:text-base mb-4 block", children: study.category }), _jsx("h3", { className: "font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] tracking-tight text-white uppercase mb-6", children: study.title }), _jsx("p", { className: "text-white/60 font-medium text-base md:text-lg leading-relaxed max-w-[400px] mb-8 md:mb-12", children: study.desc }), _jsx("div", { className: "mt-auto", children: _jsxs("button", { className: "cursor-hover flex items-center gap-4 text-white font-bold tracking-widest text-xs md:text-sm group", children: ["VIEW FULL CASE", _jsx("span", { className: "w-8 md:w-10 h-[2px] bg-white group-hover:w-16 transition-all duration-300 relative", children: _jsx("span", { className: "absolute right-0 top-1/2 -translate-y-1/2 translate-x-[2px] border-solid border-t-transparent border-b-transparent border-l-white border-t-[4px] border-b-[4px] border-l-[6px]" }) })] }) })] }), _jsxs("div", { className: "w-full md:w-1/2 h-[40vh] md:h-full relative overflow-hidden group cursor-hover", children: [_jsx("img", { src: study.img, alt: study.title, className: "w-full h-full object-cover origin-center transition-transform duration-1000 group-hover:scale-105 brightness-[0.7] contrast-[1.15]" }), _jsx("div", { className: "absolute inset-0 bg-[#ff2d2d] mix-blend-multiply opacity-0 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none" })] })] }, i))) })] }));
}
function GiantMarquee() {
    const ref = useRef(null);
    useGSAP(() => { window.gsap.to(".marquee-track", { xPercent: -50, repeat: -1, duration: 15, ease: "none" }); });
    return (_jsx("section", { ref: ref, className: "bg-[#ff2d2d] py-20 overflow-hidden flex items-center justify-center relative z-10 h-[50vh]", children: _jsx("div", { className: "marquee-track flex whitespace-nowrap will-change-transform", children: Array.from({ length: 8 }).map((_, i) => (_jsx("span", { className: "mx-8 font-extrabold text-[clamp(6rem,20vw,18rem)] text-white leading-[0.8] tracking-tight", children: "NO COMPROMISE" }, i))) }) }));
}
function GiantFooter() {
    const ref = useRef(null);
    useGSAP(() => {
        window.gsap.fromTo(".footer-content", { yPercent: -40, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true } });
    });
    return (_jsx("footer", { ref: ref, className: "relative h-screen bg-[#000] overflow-hidden z-0", style: { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }, children: _jsxs("div", { className: "footer-content w-full h-full flex flex-col justify-between pt-[15vh] pb-[4vh] px-[6vw] will-change-transform", children: [_jsxs("div", { className: "flex flex-col md:flex-row justify-between items-start gap-10", children: [_jsxs("h2", { className: "font-extrabold text-[clamp(3rem,7vw,6rem)] text-white leading-[0.9] tracking-tight", children: ["HAVE AN IDEA?", _jsx("br", {}), _jsx("span", { className: "text-white/30", children: "LET'S BUILD IT." })] }), _jsx(Magnetic, { amount: 0.3, children: _jsx("a", { href: "#", className: "cursor-hover flex items-center justify-center w-[120px] h-[120px] md:w-[160px] md:h-[160px] rounded-full bg-[#ff2d2d] text-white transition-transform hover:scale-105 font-bold text-lg tracking-wider no-underline", children: "CONTACT" }) })] }), _jsxs("div", { className: "w-full mt-auto text-center pointer-events-none", children: [_jsx("h1", { className: "font-black text-[28vw] leading-[0.75] text-white tracking-tight m-0", style: { filter: "url(#movie-inner-shadow)" }, children: "JENNA" }), _jsxs("div", { className: "flex flex-col md:flex-row justify-between items-center mt-[4vh] pt-[3vh] border-t border-white/10 pointer-events-auto", children: [_jsx("div", { className: "flex gap-8 mb-4 md:mb-0", children: ["INSTAGRAM", "TWITTER", "LINKEDIN"].map(s => _jsx("a", { href: "#", className: "text-white/40 hover:text-white transition-colors text-xs md:text-sm font-semibold tracking-widest no-underline", children: s }, s)) }), _jsx("p", { className: "text-white/30 text-xs md:text-sm font-medium tracking-widest", children: "\u00A9 2026 JENNA. CINEMATIC EDITION." })] })] })] }) }));
}
// ═══════════════════════════════════════════
// 8. MAIN EXPORT
// ═══════════════════════════════════════════
export default function App() {
    const isReady = useDependencies();
    if (!isReady) {
        return _jsx("div", { className: "h-screen w-screen bg-black flex items-center justify-center text-white font-medium text-sm tracking-[0.2em] uppercase", children: "LOADING CINEMATIC EXPERIENCE..." });
    }
    return (_jsxs(_Fragment, { children: [_jsx(GlobalStyles, {}), _jsx(CinematicFilters, {}), _jsx(Noise, {}), _jsx(SmoothScroll, {}), _jsx(Cursor, {}), _jsx(Navbar, {}), _jsxs("main", { className: "relative z-10 bg-black", children: [_jsx(HeroSection, {}), _jsx(AboutSection, {}), _jsx(HorizontalServices, {}), _jsx(GiantProjects, {}), _jsx(GiantMarquee, {})] }), _jsx(GiantFooter, {})] }));
}
