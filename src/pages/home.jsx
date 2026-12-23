import React, { useState } from 'react';

//VIDEOS
import Video from '../img/backgrounds/Website_Banner_2026.mp4'

//COMPONENTS
import ProjectsMarquee from '../components/projectsMarquee.jsx'
import Footer from '../components/Footer.jsx'
import Preloader from '../components/Preloader.jsx';
import ProjectCase from '../components/ProjectCase.jsx';

//IMAGES
import TeamFeatureImage from '../img/team/bts_1.jpg'

//CLIENT LOGOS
import { CLIENT_LOGOS, logoWidth } from '../data/clientLogos';
import '../css/ClientLogos.css';

const Home = () => {
    const [videoLoaded, setVideoLoaded] = useState(false);

    return (
        <div>
            <Preloader />
            <div className="home">
                <div className="hero-section" data-navbar-theme="light">

                    {!videoLoaded && <div className="banner-placeholder"></div>}

                    {/* Video Element */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className={`background-video ${videoLoaded ? "loaded" : ""}`}
                        onLoadedData={() => setVideoLoaded(true)}
                    >
                        <source src={Video} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

                    <div className="banner-overlay"></div>
                    <div className="hero-text">
                        <h1 className='hero-title'>
                            VISUALS THAT MOVE BRANDS FORWARD
                        </h1>
                        <h2 className='hero-subtitle'>Made to <span className='hero-font-change'>perform</span>.</h2>
                        <a href="/contact" className="hero-button">Let's Create</a>
                    </div>
                </div>
            </div>

            <div className="trusted-section" data-navbar-theme="dark">
                <p className="trusted-statement">
                    Crafting meaningful visual stories through thoughtful strategy and creative execution.</p>

                <p className="trusted-label">SUPPORTED BY</p>

                <div className="trusted-logos">
                    {CLIENT_LOGOS.map((logo) => (
                        <img
                            key={logo.name}
                            src={logo.src}
                            alt={logo.name}
                            className="client-logo"
                            style={{ '--w': logoWidth(logo.aspect) }}
                            loading="lazy"
                        />
                    ))}
                </div>
            </div>

            <div className="projects-section-home" data-navbar-theme="light">
                <ProjectsMarquee></ProjectsMarquee>
            </div>

            <section className="home-story-section" data-navbar-theme="light">
                <div className="home-story-media">
                    <img src={TeamFeatureImage} alt="Kmixc Visuals founders on set" loading="lazy" />
                </div>

                <div className="home-story-content">
                    <p className="home-story-kicker">About Kmixc</p>
                    <h2>
                        Founded by <span>filmmakers</span>.<br />
                        Driven by <span>story</span>.
                    </h2>
                    <p className="home-story-copy">
                        We blend production instincts with marketing strategy to create visual work that feels intentional, cinematic, and built to move brands forward.
                    </p>
                    <a href="/about" className="hero-button home-story-button">About Us</a>
                </div>
            </section>

            <ProjectCase />


            <div className="contact-section" data-navbar-theme="light">
                {/* Background Image */}
                <div className="contact-image"></div>

                {/* Dark Overlay */}
                <div className="contact-overlay"></div>

                {/* Content */}
                <div className="content">
                    <h2>&emsp;&emsp;UNLOCK VISUALS THAT<br />ELEVATE YOUR BRAND</h2>
                    <div className='content-text'>
                        <p>
                            Have a project in mind? We’re here to help bring your vision to life with high-quality videography, photography, and marketing solutions tailored to your brand. Whether you’re looking to elevate your business or create something truly unique, let’s make it happen. Get in touch today and let’s get started!
                        </p>

                        <a href="/contact" className="contact-button">
                            BOOK A CONSULT
                        </a>
                    </div>
                </div>
            </div>

            <Footer></Footer>
        </div >
    )
}

export default Home;