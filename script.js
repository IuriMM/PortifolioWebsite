window.addEventListener("load", () => {
    document.body.classList.add("js-enhanced");

    const video = document.getElementById("bg-video-element");

    if (video) {
        document.body.classList.add("is-media-ready");

        const startPlayback = () => {
            video.play().catch(() => {});
        };

        if (video.readyState >= 3) {
            startPlayback();
        } else {
            video.addEventListener("canplay", startPlayback, { once: true });
        }
    }

    if (typeof gsap === "undefined") {
        return;
    }

    if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }

    const aboutSection = document.querySelector(".about");

    const splitChars = (selector) => {
        const elements = document.querySelectorAll(selector);

        elements.forEach((element) => {
            const original = element.textContent || "";
            const fragment = document.createDocumentFragment();
            element.textContent = "";

            for (const char of original) {
                const span = document.createElement("span");
                span.className = "char";
                span.textContent = char === " " ? "\u00A0" : char;
                fragment.appendChild(span);
            }

            element.appendChild(fragment);
        });
    };

    splitChars(".animate-chars");

    gsap.from(".hero .top-nav", {
        y: -28,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
    });

    gsap.from(".animate-line", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.15,
    });

    gsap.from(".hero .char", {
        yPercent: 110,
        opacity: 0,
        filter: "blur(8px)",
        duration: 0.8,
        ease: "power4.out",
        stagger: {
            amount: 0.55,
            from: "start",
        },
        delay: 0.25,
    });

    if (typeof ScrollTrigger === "undefined") {
        return;
    }

    if (aboutSection) {
        gsap.set(aboutSection, {
            autoAlpha: 0,
            y: 40,
        });

        gsap.set([".about .top-nav-light", ".about-left", ".about-center", ".about-name", ".about-right"], {
            autoAlpha: 0,
            y: 46,
        });
    }

    gsap.set(".projects", {
        autoAlpha: 0,
        y: 28,
    });

    const transitionTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "+=850",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            onEnter: () => {
                gsap.set(".transition-bars", { autoAlpha: 1 });
            },
            onLeave: () => {
                gsap.set(".transition-bars", { autoAlpha: 0 });
                if (aboutSection) {
                    gsap.to(aboutSection, {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.35,
                        ease: "power2.out",
                        overwrite: true,
                    });
                }
            },
            onEnterBack: () => {
                gsap.set(".transition-bars", { autoAlpha: 1 });
            },
            onLeaveBack: () => {
                gsap.set(".transition-bars", { autoAlpha: 0 });
                if (aboutSection) {
                    gsap.set(aboutSection, { autoAlpha: 0, y: 40 });
                    gsap.set([".about .top-nav-light", ".about-left", ".about-center", ".about-name", ".about-right"], {
                        autoAlpha: 0,
                        y: 46,
                    });
                    gsap.set(".projects", { autoAlpha: 0, y: 28 });
                }
            },
        },
    });

    transitionTimeline
        .fromTo(".transition-bars div", {
            yPercent: -104,
        }, {
            yPercent: 0,
            duration: 0.45,
            stagger: {
                each: 0.04,
                from: "start",
            },
            ease: "none",
        })
        .to(".transition-bars div", {
            yPercent: 104,
            duration: 0.45,
            stagger: {
                each: 0.03,
                from: "end",
            },
            ease: "none",
        }, ">0.04");

    if (aboutSection) {
        const aboutTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: ".about",
                start: "top top",
                end: "+=1200",
                scrub: true,
                pin: true,
                anticipatePin: 1,
            },
        });

        aboutTimeline
            .to(".about .top-nav-light", {
                autoAlpha: 1,
                y: 0,
                duration: 0.18,
                ease: "none",
            })
            .to(".about-left", {
                autoAlpha: 1,
                y: 0,
                duration: 0.2,
                ease: "none",
            })
            .to(".about-center", {
                autoAlpha: 1,
                y: 0,
                duration: 0.22,
                ease: "none",
            })
            .to(".about-name", {
                autoAlpha: 1,
                y: 0,
                duration: 0.2,
                ease: "none",
            })
            .to(".about-right", {
                autoAlpha: 1,
                y: 0,
                duration: 0.2,
                ease: "none",
            })
            .to(".projects", {
                autoAlpha: 1,
                y: 0,
                duration: 0.24,
                ease: "none",
            });
    }
});