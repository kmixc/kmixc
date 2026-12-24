import { useLayoutEffect } from "react";

// Starts each new page at the top. Instant, because the site scrolls smoothly
// by default and the new page would otherwise arrive mid-scroll.
const ScrollToTop = ({ pathname }) => {
    useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [pathname]);

    return null;
};

export default ScrollToTop;
