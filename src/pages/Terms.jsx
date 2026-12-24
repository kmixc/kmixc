import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../css/Work.css';
import '../css/Terms.css';

import Footer from '../components/Footer.jsx';

// Keep this true to what the site does. If you add analytics, ads, a new form
// or another outside service, update the privacy half and the date.
const UPDATED = 'December 24, 2026';
const EMAIL = <a href="mailto:oliver@kmixc.com">oliver@kmixc.com</a>;

const TERMS = [
    {
        title: 'Using this site',
        body: <p>This site shows our work and lets you get in touch. You're welcome to browse it and share links to it. Please don't try to break it, get into parts that aren't public, or use the forms to send spam.</p>,
    },
    {
        title: 'Photos, films and other content',
        body: <p>The photos, films, designs and writing here belong to Kmixc Studio, our clients or the people who licensed them to us. Client names and logos belong to their owners. Please ask before you copy, edit or republish anything. Email {EMAIL} and we'll tell you if we can say yes.</p>,
    },
    {
        title: 'Working with us',
        body: <p>What you read here is general information, not a quote. Sending a form or booking a call doesn't commit either of us to a project. Price, schedule, deliverables and usage rights are set out in the agreement for each project, and that agreement comes first if it differs from this page.</p>,
    },
    {
        title: 'Links to other sites',
        body: <p>We link to client websites, social media and booking pages that we don't run. Their own terms and privacy policies apply once you're there.</p>,
    },
    {
        title: 'No guarantees',
        body: <p>We try to keep the site accurate and online, but it's provided as is and we can't promise it will always be available or free of mistakes. As far as the law allows, we aren't responsible for losses that come from using it.</p>,
    },
    {
        title: 'Governing law',
        body: <p>We work with clients anywhere, but the studio is based in Ontario, Canada. These terms follow the laws of Ontario and the laws of Canada that apply there.</p>,
    },
];

const PRIVACY = [
    {
        title: 'What you send us',
        body: (
            <>
                <p>Our contact form asks for your name, email, business name, the services you need and a message.</p>
                <p>The Portrait Studio form asks for your name, email, phone number and event details, such as the date, venue and guest count.</p>
                <p>If you email us or book a call, we also get whatever you include there.</p>
            </>
        ),
    },
    {
        title: 'How we use it',
        body: <p>We use it to reply, prepare a quote, plan your project and keep normal business records. We don't sell it.</p>,
    },
    {
        title: 'Who else handles it',
        body: <p>We use outside companies to host the site, deliver our forms, take call bookings and play videos. They handle your information, including technical details like your IP address, to provide those services. Some of them store it outside Canada, including in the United States.</p>,
    },
    {
        title: 'Cookies and tracking',
        body: <p>We don't run analytics or advertising trackers on this site. Your browser remembers whether you prefer the grid or list view on the Work page, and that stays on your device. The video players on some project pages may set their own cookies.</p>,
    },
    {
        title: 'How long we keep it',
        body: <p>We keep your details for as long as we need them to answer you, finish your project and meet legal or tax requirements.</p>,
    },
    {
        title: 'Your choices',
        body: <p>You can ask to see, correct or delete the personal information we have about you by emailing {EMAIL}. We may need to keep some records where the law requires it. If you aren't happy with our answer, you can contact the Office of the Privacy Commissioner of Canada.</p>,
    },
];

function Part({ id, title, intro, items }) {
    return (
        <section id={id} className="terms-part" aria-labelledby={`${id}-title`}>
            <div className="terms-part-head">
                <h2 id={`${id}-title`}>{title}</h2>
                <p>{intro}</p>
            </div>
            <div className="terms-items">
                {items.map((item) => (
                    <div key={item.title} className="terms-item">
                        <h3>{item.title}</h3>
                        <div className="terms-copy">{item.body}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default function Terms() {
    const { hash } = useLocation();

    // The footer links to /terms#privacy. Wait a frame so this lands after
    // ScrollToTop, which runs on the same navigation.
    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            if (hash === '#privacy') document.getElementById('privacy')?.scrollIntoView({ behavior: 'instant' });
            else window.scrollTo({ top: 0, behavior: 'instant' });
        });
        return () => cancelAnimationFrame(frame);
    }, [hash]);

    return (
        <div className="work-page terms-page">
            <main data-navbar-theme="dark">
                <header className="terms-head">
                    <h1>Terms <span className="terms-line" aria-hidden="true" /> <span>&amp; privacy</span></h1>
                    <p>The rules for using this site, and what happens to the information you send us. Last updated {UPDATED}.</p>
                </header>
                <Part id="terms" title="Terms" intro="By using this site, you agree to these terms." items={TERMS} />
                <Part id="privacy" title="Privacy" intro="We only collect what you choose to send us, plus the technical details any website needs to load." items={PRIVACY} />
                <p className="terms-contact">Questions about any of this? Email {EMAIL} or use the <Link to="/contact">contact page</Link>.</p>
            </main>
            <Footer dark />
        </div>
    );
}
