import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import projectsData from "../data/projects.json";
import { allProjects, categoryLabel, getNextProject } from "../data/workProjects";
import "../css/ProjectDetail.css";
import Preloader from "../components/Preloader";
import Footer from "../components/Footer";
import { usePageMeta, SITE_NAME } from "../components/usePageMeta";

// What the details row says for each kicker label.
const TYPE_BY_LABEL = {
    "Client": "Client work",
    "Spec for": "Spec ad",
    "Spec": "Spec ad",
    "Event": "Event coverage",
    "Social media management": "Social media management",
    "Social content": "Social content",
};

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// A vertical reel that plays muted on loop only while it is on screen.
function Reel({ reel, index, title, onOpen }) {
    const ref = useRef(null);

    useEffect(() => {
        const video = ref.current;
        if (!video || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) video.play().catch(() => {});
            else video.pause();
        }, { threshold: 0.35 });
        io.observe(video);
        return () => io.disconnect();
    }, []);

    return (
        <button type="button" className="pd-reel" onClick={onOpen} aria-label={`Play ${title} reel ${index + 1} with sound`}>
            <video ref={ref} src={reel.src} poster={reel.poster} muted loop playsInline preload="none" />
        </button>
    );
}

// Films sit in a full-width 16:9 frame on desktop; a tall film (like 5:4)
// shows Vimeo's black bars at the sides. On phones the frame takes the
// film's own shape so the picture isn't tiny.
const filmStyle = (ratio = "16 / 9") => ({ "--film-ratio": ratio });

const ProjectDetail = () => {
    const { projectId } = useParams();
    const project = projectsData.find((p) => p.id === projectId);
    const route = `/projects/${projectId}`;

    // Each project gets its own title and description in search results.
    usePageMeta({
        title: project ? `${project.title} | ${SITE_NAME}` : undefined,
        description: project?.description,
        path: route,
    });

    const images = (project?.images || []).map((image) => ({
        src: require(`../assets/img/projects/${image}`)
    }));

    const reels = (project?.reels || []).map((reel) => ({
        src: require(`../assets/reels/${reel}`),
        poster: require(`../assets/reels/${reel.replace(/\.mp4$/, ".jpg")}`)
    }));

    const [lightboxIndex, setLightboxIndex] = useState(null);
    const [reelIndex, setReelIndex] = useState(null);

    const closeLightbox = useCallback(() => setLightboxIndex(null), []);
    const prevImage = useCallback(() => setLightboxIndex(i => (i - 1 + images.length) % images.length), [images.length]);
    const nextImage = useCallback(() => setLightboxIndex(i => (i + 1) % images.length), [images.length]);

    useEffect(() => {
        if (lightboxIndex === null) return;
        const onKey = (e) => {
            if (e.key === "ArrowLeft") prevImage();
            else if (e.key === "ArrowRight") nextImage();
            else if (e.key === "Escape") closeLightbox();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [lightboxIndex, prevImage, nextImage, closeLightbox]);

    useEffect(() => {
        if (reelIndex === null) return;
        const onKey = (e) => {
            if (e.key === "Escape") setReelIndex(null);
            else if (e.key === "ArrowLeft") setReelIndex(i => (i - 1 + reels.length) % reels.length);
            else if (e.key === "ArrowRight") setReelIndex(i => (i + 1) % reels.length);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [reelIndex, reels.length]);

    if (!project) {
        return <h1>Project Not Found</h1>;
    }

    const videos = project.videos || [];
    const label = project.metaLabel || (project.spec ? "Spec for" : "Client");
    const workEntry = allProjects.find((p) => p.route === route);
    const category = workEntry && categoryLabel(workEntry);
    const next = getNextProject(route);
    const hasFrames = images.length > 0;
    const isSocial = reels.length > 0;

    const text = (
        <>
            {project.about && (
                <div className="pd-text-block">
                    <p className="pd-label">About</p>
                    <p className="pd-text">{project.about}</p>
                </div>
            )}
            {project.approach && (
                <div className="pd-text-block">
                    <p className="pd-label">Approach</p>
                    <p className="pd-text">{project.approach}</p>
                </div>
            )}
        </>
    );

    return (
        <div className="pd" data-navbar-theme="light">
            <Preloader />

            <header className="pd-head">
                <p className="pd-kicker">{label}</p>
                <h1 className="pd-title">{project.title}</h1>
                <dl className="pd-details">
                    <div>
                        <dt>Type</dt>
                        <dd>{TYPE_BY_LABEL[label] || "Client work"}</dd>
                    </div>
                    {category && (
                        <div>
                            <dt>Category</dt>
                            <dd>{category}</dd>
                        </div>
                    )}
                </dl>
            </header>

            {(videos.length > 0 || project.localFilm) && (
                <section className="pd-films" aria-label="Film">
                    {videos.map((video, index) => (
                        <div className="pd-film" key={`video-${index}`}>
                            <iframe
                                src={video}
                                title={`${project.title} film ${index + 1}`}
                                frameBorder="0"
                                allow="autoplay; fullscreen; picture-in-picture"
                                allowFullScreen
                                style={filmStyle(project.videoAspectRatio)}
                            />
                        </div>
                    ))}
                    {/* A film kept with the site instead of on Vimeo. */}
                    {project.localFilm && (
                        <div className="pd-film">
                            <video
                                src={require(`../assets/films/${project.localFilm}`)}
                                controls
                                autoPlay
                                muted
                                loop
                                playsInline
                                style={filmStyle(project.videoAspectRatio)}
                            />
                        </div>
                    )}
                </section>
            )}

            {isSocial && (
                <section className="pd-reels" aria-label="Reels" style={{ "--reel-count": Math.min(reels.length, 4) }}>
                    {reels.map((reel, index) => (
                        <Reel key={`reel-${index}`} reel={reel} index={index} title={project.title} onOpen={() => setReelIndex(index)} />
                    ))}
                </section>
            )}

            {hasFrames ? (
                <section className="pd-body pd-body--split">
                    <aside className="pd-aside">
                        <h2 className="pd-aside-title">{project.title}</h2>
                        {text}
                        <Link to="/projects" className="pd-all">All work <span aria-hidden="true">→</span></Link>
                    </aside>
                    <div className={`pd-frames${isSocial || project.portraitFrames ? " pd-frames--portrait" : ""}`}>
                        {images.map((item, index) => (
                            <button
                                type="button"
                                className="pd-frame"
                                key={`image-${index}`}
                                onClick={() => setLightboxIndex(index)}
                                aria-label={`Open frame ${index + 1}`}
                            >
                                <img src={item.src} alt={`${project.title}, frame ${index + 1}`} loading="lazy" />
                            </button>
                        ))}
                    </div>
                </section>
            ) : (
                <section className="pd-body pd-body--plain">{text}</section>
            )}

            <Link to={next.route} className="pd-next">
                <div>
                    <p className="pd-kicker">Next project</p>
                    <p className="pd-next-title">{next.title} <span aria-hidden="true">→</span></p>
                </div>
                <img className="pd-next-thumb" src={next.img} alt="" loading="lazy" />
            </Link>

            {lightboxIndex !== null && (
                <div className="lightbox-overlay" onClick={closeLightbox}>
                    <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">&#x2715;</button>
                    <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }} aria-label="Previous frame">&#8249;</button>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <img src={images[lightboxIndex].src} alt={`Frame ${lightboxIndex + 1}`} />
                    </div>
                    <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); nextImage(); }} aria-label="Next frame">&#8250;</button>
                </div>
            )}

            {reelIndex !== null && (
                <div className="lightbox-overlay" onClick={() => setReelIndex(null)}>
                    <button className="lightbox-close" onClick={() => setReelIndex(null)} aria-label="Close">&#x2715;</button>
                    {reels.length > 1 && (
                        <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); setReelIndex(i => (i - 1 + reels.length) % reels.length); }} aria-label="Previous reel">&#8249;</button>
                    )}
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <video key={reelIndex} className="pd-reel-player" src={reels[reelIndex].src} poster={reels[reelIndex].poster} controls autoPlay playsInline />
                    </div>
                    {reels.length > 1 && (
                        <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); setReelIndex(i => (i + 1) % reels.length); }} aria-label="Next reel">&#8250;</button>
                    )}
                </div>
            )}

            <Footer dark />
        </div>
    );
};

export default ProjectDetail;
