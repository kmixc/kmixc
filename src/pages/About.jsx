import React from 'react';
import '../css/Work.css';
import '../css/About.css';

//IMAGES & VIDEO
import Video from '../img/videos/about_website.mp4';
import Headshot from '../img/team/headshot-min.jpg';
import TeamFeatureImage from '../img/team/bts_2.jpg';

//CLIENT LOGOS
import ClientLogos from '../components/ClientLogos.jsx';
import VideoHero from '../components/VideoHero.jsx';
import RevealFrame from '../components/RevealFrame.jsx';

//COMPONENTS
import Footer from '../components/Footer.jsx';
import ProjectCase from '../components/ProjectCase.jsx';

const SOCIALS = [
    { label: 'Instagram', href: 'https://instagram.com/kmixcvisuals' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/oliver-kmiec-5b601b1b0/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@kmixc' },
];

export default function About() {
    return (
        <div className='work-page about-page'>
            <VideoHero src={Video} words={["About", "the studio"]} />

            <section className="about-founder" data-navbar-theme="light">
                <RevealFrame src={Headshot} alt="Oliver Kmiec" className="about-founder-frame" />
                <div className="about-founder-info">
                    <h2>Oliver Kmiec</h2>
                    <p className="about-founder-role">Founder &amp; Creative Director</p>
                    <p className="about-founder-bio">
                        I believe the best stories aren't just seen, they're felt. As a filmmaker and creative director, I'm committed to turning ideas into visuals that spark imagination, emotion, and meaning. For years I've been immersed in filmmaking, working with brands, businesses, and individuals to craft compelling videos that connect, inspire, and leave a lasting impact. From concept development to final edit, I love every part of the process, blending storytelling, cinematography, and post-production to create work that truly resonates.
                    </p>
                    <ul className="about-links">
                        {SOCIALS.map((social) => (
                            <li key={social.label}>
                                <a href={social.href} target="_blank" rel="noopener noreferrer">
                                    {social.label} <span aria-hidden="true">↗</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="about-story" data-navbar-theme="light">
                <div className="best-work-head">
                    <h2>Built from passion. Driven by purpose.</h2>
                    <p>Kmixc was born out of a shared obsession with great filmmaking and a frustration with content that felt forgettable. We started because we believed brands deserved more than generic visuals. They deserved stories worth watching. Every project we take on is a chance to do something that actually means something.</p>
                </div>
                <RevealFrame src={TeamFeatureImage} alt="Kmixc Visuals founders on set" className="about-story-frame" />
                <div className="about-foot">
                    <a href="/contact" className="about-foot-link">Work with us <span aria-hidden="true">→</span></a>
                </div>
            </section>

            <ProjectCase project="starcomm" />

            <section className="about-clients" data-navbar-theme="light" aria-labelledby="about-clients-title">
                <h2 id="about-clients-title">Who we've worked with</h2>
                <ClientLogos />
            </section>

            <Footer dark />
        </div>
    );
}
