// The opening and the curtain between pages (PageTransition.jsx) cover the
// screen while a page loads. While they do, <html> has the `is-covered` class,
// which holds CSS hero animations (PageTransition.css). JavaScript animations
// can wait for the page to show with whenRevealed().

const COVERED = 'is-covered';
const REVEALED = 'page-revealed';

export function coverPage() {
    document.documentElement.classList.add(COVERED);
}

export function revealPage() {
    document.documentElement.classList.remove(COVERED);
    window.dispatchEvent(new Event(REVEALED));
}

// Runs the callback once the page can be seen. Returns a function to cancel.
export function whenRevealed(callback) {
    if (!document.documentElement.classList.contains(COVERED)) {
        callback();
        return () => { };
    }
    window.addEventListener(REVEALED, callback, { once: true });
    return () => window.removeEventListener(REVEALED, callback);
}
