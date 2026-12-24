import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import Logo from "../img/logos/logo-white_2.svg";
import "../css/Navbar.css";

const NAV_LINKS = [
    { name: "Projects", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Visual Content", path: "/visual-content" },
    { name: "Web Design", path: "/website-development" },
    { name: "Contact", path: "/contact" }
];

const TRANSPARENT_COLOR = "rgba(0, 0, 0, 0)";

function isTransparentColor(color) {
    return !color || color === "transparent" || color === TRANSPARENT_COLOR;
}

function getBackgroundColor(element) {
    let currentElement = element;

    while (currentElement) {
        const backgroundColor = window.getComputedStyle(currentElement).backgroundColor;

        if (!isTransparentColor(backgroundColor)) {
            return backgroundColor;
        }

        currentElement = currentElement.parentElement;
    }

    const bodyBackground = window.getComputedStyle(document.body).backgroundColor;

    if (!isTransparentColor(bodyBackground)) {
        return bodyBackground;
    }

    const documentBackground = window.getComputedStyle(document.documentElement).backgroundColor;

    if (!isTransparentColor(documentBackground)) {
        return documentBackground;
    }

    return "rgb(255, 255, 255)";
}

function getLuminance(color) {
    const matches = color.match(/[\d.]+/g);

    if (!matches || matches.length < 3) {
        return 255;
    }

    const [red, green, blue] = matches.slice(0, 3).map(Number);
    return (red * 0.299) + (green * 0.587) + (blue * 0.114);
}

function getExplicitNavbarTheme(elements) {
    for (const element of elements) {
        if (element.closest(".navbar")) {
            continue;
        }

        const themedElement = element.closest("[data-navbar-theme]");
        const theme = themedElement?.getAttribute("data-navbar-theme");

        if (theme === "light" || theme === "dark") {
            return theme;
        }
    }

    return null;
}

function getNavbarTheme() {
    const samplePoints = [0.25, 0.5, 0.75].map(position => ({
        x: Math.round(window.innerWidth * position),
        y: 48
    }));

    const themeSamples = samplePoints.map(({ x, y }) => {
        const elements = document.elementsFromPoint(x, y);
        const explicitTheme = getExplicitNavbarTheme(elements);

        if (explicitTheme) {
            return explicitTheme;
        }

        const targetElement = elements.find(element => !element.closest(".navbar"));
        const backgroundColor = getBackgroundColor(targetElement || document.body);

        return getLuminance(backgroundColor) > 170 ? "dark" : "light";
    });

    const darkVotes = themeSamples.filter(theme => theme === "dark").length;

    return darkVotes >= Math.ceil(themeSamples.length / 2) ? "dark" : "light";
}

// `pathname` is the page on screen, which trails the address while the page
// curtain closes, so an open menu stays put until it's covered.
export default function Navbar({ pathname }) {
    const currentIndex = NAV_LINKS.findIndex(link => link.path === pathname);
    const [menuOpen, setMenuOpen] = useState(false);
    const [menuVisible, setMenuVisible] = useState(false);
    const [navTheme, setNavTheme] = useState("light");
    const triggerRef = useRef(null);
    const menuRef = useRef(null);
    const closeRef = useRef(null);
    const timelineRef = useRef(null);

    // The new page is in place behind the curtain, so drop the menu at once.
    useLayoutEffect(() => {
        setMenuOpen(false);
        setMenuVisible(false);
    }, [pathname]);

    useEffect(() => {
        document.body.style.overflow = menuVisible ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuVisible]);

    useEffect(() => {
        if (menuVisible) {
            return undefined;
        }

        let frameId = null;

        const updateTheme = () => {
            frameId = null;
            setNavTheme(getNavbarTheme());
        };

        const requestThemeUpdate = () => {
            if (frameId !== null) {
                return;
            }

            frameId = window.requestAnimationFrame(updateTheme);
        };

        requestThemeUpdate();
        window.addEventListener("scroll", requestThemeUpdate, { passive: true });
        window.addEventListener("resize", requestThemeUpdate);
        window.addEventListener("page-revealed", requestThemeUpdate);

        const bodyObserver = new MutationObserver(requestThemeUpdate);
        bodyObserver.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener("scroll", requestThemeUpdate);
            window.removeEventListener("resize", requestThemeUpdate);
            window.removeEventListener("page-revealed", requestThemeUpdate);
            bodyObserver.disconnect();

            if (frameId !== null) {
                window.cancelAnimationFrame(frameId);
            }
        };
    }, [pathname, menuVisible]);

    // Build the opening once the menu is on the page; closing plays it back.
    useLayoutEffect(() => {
        if (!menuVisible) {
            return undefined;
        }

        const menu = menuRef.current;
        const trigger = triggerRef.current;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const timeline = gsap.timeline({
            onReverseComplete: () => {
                setMenuVisible(false);
                trigger?.focus({ preventScroll: true });
            }
        });

        if (reduced) {
            timeline.fromTo(menu, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 });
        } else {
            timeline
                .fromTo(menu, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.65, ease: "power3.inOut" })
                .fromTo(menu.querySelectorAll(".menu-word > span"), { yPercent: 130 }, { yPercent: 0, duration: 0.8, stagger: 0.05, ease: "expo.out" }, 0.3)
                .fromTo(menu.querySelectorAll(".menu-line, .menu-foot"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.5);
        }
        timelineRef.current = timeline;
        closeRef.current?.focus({ preventScroll: true });

        return () => timeline.kill();
    }, [menuVisible]);

    const openMenu = () => {
        setMenuVisible(true);
        setMenuOpen(true);
    };

    const closeMenu = () => {
        setMenuOpen(false);
        timelineRef.current?.timeScale(1.6).reverse();
    };

    // Other pages: leave the menu for the curtain to cover. This page: close it.
    const followLink = path => {
        if (path === pathname) {
            closeMenu();
        }
    };

    const handleMenuKeys = event => {
        if (event.key === "Escape") {
            closeMenu();
            return;
        }

        if (event.key !== "Tab") {
            return;
        }

        // Keep the keyboard inside the menu while it covers the page.
        const items = menuRef.current.querySelectorAll("a, button");
        const first = items[0];
        const last = items[items.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    };

    return (
        <div className={`navbar navbar--${navTheme}`}>
            <div className="navbar__bar">
                <Link to="/" className="navbar__brand" aria-label="Kmixc Studio home">
                    <img src={Logo} alt="" className="navbar__logo" />
                </Link>

                <button
                    ref={triggerRef}
                    type="button"
                    className="menu-btn"
                    aria-label="Open menu"
                    aria-expanded={menuOpen}
                    onClick={openMenu}
                >
                    <span className="menu-btn__lines" aria-hidden="true" />
                </button>
            </div>

            {menuVisible && (
                <div ref={menuRef} className="menu" role="dialog" aria-modal="true" aria-label="Menu" onKeyDown={handleMenuKeys}>
                    <div className="navbar__bar menu-top">
                        <Link to="/" className="navbar__brand" aria-label="Kmixc Studio home" onClick={() => followLink("/")}>
                            <img src={Logo} alt="" className="navbar__logo" />
                        </Link>

                        <button ref={closeRef} type="button" className="menu-close" onClick={closeMenu}>
                            Close <span className="menu-close__icon" aria-hidden="true" />
                        </button>
                    </div>

                    <nav className="menu-links" aria-label="Main">
                        {NAV_LINKS.map((link, i) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="menu-link"
                                aria-current={i === currentIndex ? "page" : undefined}
                                onClick={() => followLink(link.path)}
                            >
                                <span className="menu-word"><span>{link.name}</span></span>
                                <span className="menu-line" aria-hidden="true" />
                            </Link>
                        ))}
                    </nav>

                    <div className="menu-foot">
                        <a href="mailto:oliver@kmixc.com">oliver@kmixc.com</a>
                        <div>
                            <a href="https://instagram.com/kmixcvisuals" target="_blank" rel="noopener noreferrer">Instagram</a>
                            <a href="https://www.linkedin.com/in/oliver-kmiec-5b601b1b0/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                            <a href="https://www.youtube.com/@kmixc" target="_blank" rel="noopener noreferrer">YouTube</a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
