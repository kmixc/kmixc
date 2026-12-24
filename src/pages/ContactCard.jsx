import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Work.css';
import '../css/ContactCard.css';

import Headshot from '../img/team/headshot-card.jpg';
import VCF from '../assets/kmixc-contact.vcf';
import Footer from '../components/Footer.jsx';

// Opened by tapping Oliver's NFC card, so it's built for a phone: who this is,
// one button to save the contact, and everything else a tap away.
// The saved details live in src/assets/kmixc-contact.vcf; keep the two in step.
export default function ContactCard() {
    return (
        <div className="work-page card-page">
            <main className="card-main" data-navbar-theme="dark">
                <div className="card-photo">
                    <img src={Headshot} alt="Oliver Kmiec" />
                    <div className="card-name">
                        <h1>Oliver Kmiec</h1>
                        <p>Founder &amp; Creative Director, Kmixc Studio</p>
                    </div>
                </div>

                <div className="card-details">
                    <p className="card-lede">Video, photography and websites, made to perform.</p>

                    <a href={VCF} download="Oliver Kmiec.vcf" className="card-save">
                        Save my contact <span aria-hidden="true">+</span>
                    </a>

                    <ul className="card-list">
                        <li><a href="tel:+16474017166"><span>Call</span> 647-401-7166</a></li>
                        <li><a href="mailto:oliver@kmixc.com"><span>Email</span> oliver@kmixc.com</a></li>
                        <li><a href="https://instagram.com/kmixcstudio" target="_blank" rel="noopener noreferrer"><span>Instagram</span> @kmixcstudio</a></li>
                        <li><a href="https://instagram.com/kmixcvisuals" target="_blank" rel="noopener noreferrer"><span>Instagram</span> @kmixcvisuals</a></li>
                        <li><Link to="/projects"><span>Work</span> See our projects</Link></li>
                    </ul>
                </div>
            </main>
            <Footer dark />
        </div>
    );
}
