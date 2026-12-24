import React from 'react';
import { Link } from 'react-router-dom';
import { useForm, ValidationError } from '@formspree/react';
import '../css/Work.css';
import '../css/Contact.css';

import Footer from '../components/Footer';

const BOOKING_URL = 'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1SqVFfx3zs2lGoBdVfsfDYqdxb9QiF8-bwpy_992TauerAHMR2DVrSyq_glCfMfW4jpCErrDog';

const SERVICES = ['Videography', 'Photography', 'Website Development', 'Social Media Management', 'General Marketing', 'SEO'];

function ContactForm() {
    const [state, handleSubmit] = useForm('xpqknrjj');

    if (state.succeeded) {
        return (
            <div className="contact-sent" role="status">
                <h2>Thanks, we got your message.</h2>
                <p>We'll read it and reply by email.</p>
                <Link to="/projects">See our work <span aria-hidden="true">→</span></Link>
            </div>
        );
    }

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" type="text" name="name" autoComplete="name" required />
                <ValidationError prefix="Name" field="name" errors={state.errors} className="contact-error" role="alert" />
            </div>
            <div className="contact-field">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" type="email" name="email" autoComplete="email" required />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="contact-error" role="alert" />
            </div>
            <div className="contact-field is-full">
                <label htmlFor="contact-organization">Business or organization (optional)</label>
                <input id="contact-organization" type="text" name="organization" autoComplete="organization" />
                <ValidationError prefix="Organization" field="organization" errors={state.errors} className="contact-error" role="alert" />
            </div>
            <fieldset className="contact-services is-full">
                <legend>What do you need? Pick any that fit.</legend>
                <div>
                    {SERVICES.map((service) => (
                        <label key={service}>
                            <input type="checkbox" name="services" value={service} />
                            <span>{service}</span>
                        </label>
                    ))}
                </div>
            </fieldset>
            <div className="contact-field is-full">
                <label htmlFor="contact-message">About your project</label>
                <textarea id="contact-message" name="message" rows="4" required />
                <ValidationError prefix="Message" field="message" errors={state.errors} className="contact-error" role="alert" />
            </div>
            <ValidationError errors={state.errors} className="contact-error is-full" role="alert" />
            <div className="contact-actions is-full">
                <button type="submit" disabled={state.submitting}>
                    {state.submitting ? 'Sending' : 'Send message'} <span aria-hidden="true">→</span>
                </button>
                <Link to="/terms#privacy">How we handle your details</Link>
            </div>
        </form>
    );
}

export default function Contact() {
    return (
        <div className="work-page contact-page">
            <main data-navbar-theme="dark">
                <h1 className="contact-title">
                    <span>Let's start</span>{' '}
                    <span className="contact-line" aria-hidden="true" />
                    <span>something</span>
                </h1>
                <div className="contact-layout">
                    <div className="contact-info">
                        <p className="contact-lede">Tell us what you're making, who it's for and when you need it.</p>
                        <ul className="contact-direct">
                            <li>
                                <span>Rather email?</span>
                                <a href="mailto:oliver@kmixc.com">oliver@kmixc.com</a>
                            </li>
                            <li>
                                <span>Rather talk?</span>
                                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a call <span aria-hidden="true">↗</span></a>
                            </li>
                        </ul>
                    </div>
                    <div className="contact-card" data-navbar-theme="light">
                        <ContactForm />
                    </div>
                </div>
            </main>
            <Footer dark />
        </div>
    );
}
