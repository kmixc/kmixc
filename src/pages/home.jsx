import React from 'react';
import '../css/Work.css';
import '../css/ServiceSections.css';
import '../css/Home.css';

// VIDEOS
import Video from '../img/backgrounds/Website_Banner_2026.mp4';

// IMAGE
import TeamFeatureImage from '../img/team/bts_1.jpg';

// COMPONENTS
import VideoHero from '../components/VideoHero.jsx';
import ClientLogos from '../components/ClientLogos.jsx';
import ProjectsMarquee from '../components/projectsMarquee.jsx';
import RevealFrame from '../components/RevealFrame.jsx';
import ProjectCase from '../components/ProjectCase.jsx';
import Footer from '../components/Footer.jsx';

const Home = () => (
    <div className="work-page sp-page home-page">
        <VideoHero src={Video} words={['Made', 'to perform']} framed>
            <p className="home-hero-lede">Video, photography and websites. Based in the GTA, working wherever the project is.</p>
            <a href="/contact" className="home-hero-link">Start a project <span aria-hidden="true">→</span></a>
        </VideoHero>

        <section className="home-clients is-light" data-navbar-theme="dark" aria-labelledby="home-clients-title">
            <div className="home-clients-head">
                <h2 id="home-clients-title">Brands we've worked with</h2>
                <p>From lululemon and the National Bank Open to local gyms, studios, clinics and builders.</p>
            </div>
            <ClientLogos />
        </section>

        <section className="projects-section-home" data-navbar-theme="light" aria-labelledby="home-work-title">
            <div className="best-work-head">
                <h2 id="home-work-title">Selected work</h2>
                <p>Brand films, event coverage and campaigns, shot and cut by the same small team. <a href="/projects">All projects <span aria-hidden="true">→</span></a></p>
            </div>
            <ProjectsMarquee />
        </section>

        <section className="home-story is-light" data-navbar-theme="dark" aria-labelledby="home-story-title">
            <div className="best-work-head">
                <h2 id="home-story-title">Founded by filmmakers. Driven by story.</h2>
                <p>We blend production instincts with marketing strategy to make work that feels intentional and cinematic, and that moves brands forward.</p>
            </div>
            <RevealFrame src={TeamFeatureImage} alt="Kmixc Visuals founders on set" className="home-story-frame" />
            <div className="home-foot">
                <a href="/about" className="home-foot-link">About the studio <span aria-hidden="true">→</span></a>
            </div>
        </section>

        <ProjectCase />

        <section className="sp-section home-cta-wrap" data-navbar-theme="light">
            <a href="/contact" className="sp-cta">
                <h2>Have a project in mind?</h2>
                <p>Tell us what you're making and where it needs to show up. We'll plan the video, photos or site around it.</p>
                <span className="sp-cta-link">Book a consult <span aria-hidden="true">→</span></span>
            </a>
        </section>

        <Footer />
    </div>
);

export default Home;
