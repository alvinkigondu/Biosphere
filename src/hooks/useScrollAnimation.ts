import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimation = () => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!ref.current) return;

        const elements = ref.current.querySelectorAll('.animate-on-scroll');

        elements.forEach((element) => {
            gsap.fromTo(
                element,
                {
                    y: 60,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        });

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    return ref;
};

export const useParallax = (speed: number = 0.5) => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!ref.current) return;

        gsap.to(ref.current, {
            y: () => window.innerHeight * speed * -1,
            ease: 'none',
            scrollTrigger: {
                trigger: ref.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
            },
        });

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, [speed]);

    return ref;
};

export const useStaggerAnimation = (staggerDelay: number = 0.1) => {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!ref.current) return;

        const children = ref.current.children;

        gsap.fromTo(
            children,
            {
                y: 40,
                opacity: 0,
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: staggerDelay,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: ref.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                },
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, [staggerDelay]);

    return ref;
};

export const useCountUp = (
    endValue: number,
    duration: number = 2,
    suffix: string = ''
) => {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (!ref.current) return;

        const element = ref.current;
        let triggered = false;

        ScrollTrigger.create({
            trigger: element,
            start: 'top 85%',
            onEnter: () => {
                if (triggered) return;
                triggered = true;

                gsap.to(element, {
                    innerText: endValue,
                    duration: duration,
                    snap: { innerText: 1 },
                    ease: 'power2.out',
                    onUpdate: function () {
                        element.innerText = Math.floor(parseFloat(element.innerText)) + suffix;
                    },
                });
            },
        });

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, [endValue, duration, suffix]);

    return ref;
};
