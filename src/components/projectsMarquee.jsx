import React, { useEffect, useRef, useState } from 'react'
import '../css/ProjectMarquee.css'

//IMAGES
import CompanyShowcase from '../img/client_imgs/Millworx-1.jpg'
import EventTwo from '../img/client_imgs/Yoga.jpg'
import EventThree from '../img/client_imgs/Event.jpg'
import CGR from '../img/client_imgs/cgr_cover.jpg'
import NBO from '../img/client_imgs/nbo_cover.jpg'

//VIDEOS
import MillworxVideo from '../img/videos/millworx_video.mp4'
import FPVideo from '../img/videos/fp_video.mp4'
import CGRVideo from '../img/videos/cgr_video_2.mp4'
import PYCVideo from '../img/videos/pyc_video.mp4'
import NBOVideo from '../img/videos/nbo_video.mp4'


export default function ProjectsMarquee() {
    const projects = [
        {
            href: "/projects/custom-glass-railings",
            image: CGR,
            video: CGRVideo,
            alt: "Custom Glass Railings",
            title: "Custom Glass Railings",
            category: "Commercial feature"
        },
        {
            href: "/projects/millworx",
            image: CompanyShowcase,
            video: MillworxVideo,
            alt: "Millworx",
            title: "Millworx",
            category: "Brand story"
        },
        {
            href: "/projects/national-bank-open",
            image: NBO,
            video: NBOVideo,
            alt: "National Bank Open",
            title: "National Bank Open",
            category: "Event coverage"
        },
        {
            href: "/projects/facility-plus",
            image: EventThree,
            video: FPVideo,
            alt: "Facility Plus",
            title: "Facility Plus",
            category: "Service showcase"
        },
        {
            href: "/projects/power-yoga-canada",
            image: EventTwo,
            video: PYCVideo,
            alt: "Power Yoga Canada",
            title: "Power Yoga Canada",
            category: "Performance campaign"
        }
    ];

    const videoRefs = useRef([]);
    const hoverTimerRef = useRef(null);
    const switchTimerRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(2);
    const [isSwitching, setIsSwitching] = useState(false);

    const changeProject = (index) => {
        if (index === activeIndex) {
            return;
        }

        setIsSwitching(true);
        setActiveIndex(index);

        window.clearTimeout(switchTimerRef.current);
        switchTimerRef.current = window.setTimeout(() => {
            setIsSwitching(false);
        }, 620);
    };

    const activateProject = (index) => {
        if (isSwitching || index === activeIndex) {
            return;
        }

        window.clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = window.setTimeout(() => {
            changeProject(index);
        }, 110);
    };

    const setProjectImmediately = (index) => {
        window.clearTimeout(hoverTimerRef.current);
        changeProject(index);
    };

    useEffect(() => {
        videoRefs.current.forEach((video, index) => {
            if (!video) {
                return;
            }

            if (index === activeIndex) {
                video.play().catch(() => { });
                return;
            }

            video.pause();
            video.currentTime = 0;
        });
    }, [activeIndex]);

    useEffect(() => {
        return () => {
            window.clearTimeout(hoverTimerRef.current);
            window.clearTimeout(switchTimerRef.current);
        };
    }, []);

    return (
        <section className={`pm-showcase ${isSwitching ? 'is-switching' : ''}`}>
            <div className='pm-rail' role='list' aria-label='Featured projects'>
                {projects.map((project, index) => {
                    const isActive = index === activeIndex;

                    return (
                        <a
                            key={project.href}
                            href={project.href}
                            className={`pm-item ${isActive ? 'is-active' : ''}`}
                            onClick={(event) => {
                                if (!isActive) {
                                    event.preventDefault();
                                    setProjectImmediately(index);
                                }
                            }}
                            onPointerEnter={() => activateProject(index)}
                            onFocus={() => setProjectImmediately(index)}
                            aria-current={isActive ? 'true' : undefined}
                        >
                            <div className="pm-media">
                                <img
                                    src={project.image}
                                    alt={project.alt}
                                    className="pm-image"
                                />

                                <video
                                    ref={(el) => (videoRefs.current[index] = el)}
                                    src={project.video}
                                    muted
                                    loop
                                    playsInline
                                    preload='metadata'
                                    className="pm-video"
                                />
                            </div>

                            <div className="pm-scrim"></div>

                            <div className='pm-content'>
                                <h3 className='pm-title'>{project.title}</h3>
                                <span className='pm-meta'>{project.category}</span>
                                <span className='pm-link'>View project <span aria-hidden='true'>→</span></span>
                            </div>
                        </a>
                    );
                })}
            </div>
        </section>
    )
}
