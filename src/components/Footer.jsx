import React from 'react'
import '../css/Footer.css'
import { Link } from 'react-router-dom'

// Cream by default; `dark` is for pages that end on a dark section.
export default function Footer({ dark }) {
    return (
        <footer
            className={`footer${dark ? ' footer--dark' : ''}`}
            data-navbar-theme={dark ? 'light' : 'dark'}
        >
            <div className="footer-top">
                <div className="footer-lead">
                    <h2 className="footer-title">
                        We collaborate with ambitious brands and people to create, capture, and grow.
                    </h2>
                    <Link to="/contact" className="footer-cta">Start a project <span aria-hidden="true">→</span></Link>
                </div>

                <div className="footer-cols">
                    <nav className="footer-col" aria-label="Footer">
                        <Link to="/projects">Projects</Link>
                        <Link to="/about">About</Link>
                        <Link to="/visual-content">Visual Content</Link>
                        <Link to="/website-development">Web Design</Link>
                    </nav>

                    <div className="footer-col">
                        <a href="https://instagram.com/kmixcvisuals" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="https://www.linkedin.com/in/oliver-kmiec-5b601b1b0/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href="https://www.youtube.com/@kmixc" target="_blank" rel="noopener noreferrer">YouTube</a>
                    </div>

                    <div className="footer-col footer-col--muted">
                        <p>Strategy</p>
                        <p>Social media</p>
                        <p>Marketing</p>
                    </div>
                </div>
            </div>

            {/* The heroes' split title, signing off the page */}
            <div className="footer-sign" aria-hidden="true">
                <span>Kmixc</span>
                <span className="footer-sign-line" />
                <span>Studio</span>
            </div>

            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Kmixc Visuals</span>
                <span className="footer-motto">In good marketing we trust</span>
                <div className="footer-legal">
                    <Link to="/terms">Terms</Link>
                    <Link to="/terms#privacy">Privacy</Link>
                </div>
            </div>
        </footer>
    )
}
