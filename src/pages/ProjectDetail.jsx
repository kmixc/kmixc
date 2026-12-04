import React, { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import projectsData from "../data/projects.json";
import { allProjects, CATEGORY_LABEL, getNextProject } from "../data/workProjects";
import "../css/ProjectDetail.css";
import Preloader from "../components/Preloader";
import Footer from "../components/Footer";

// What the details row says for each kicker label.
const TYPE_BY_LABEL = {
    "Client": "Client work",
    "Spec for": "Spec ad",
    "Event": "Event coverage",
};

// Films run full width. A tall one (narrower than 16:9, like 5:4) is capped
// at 85% of the screen height and centred, so the whole frame fits on screen.
const filmStyle = (ratio = "16 / 9") => {
    const [w, h] = ratio.split("/").map(Number);
    if (w / h >= 16 / 9) return { aspectRatio: ratio, width: "100%" };
    return { aspectRatio: ratio, width: `min(100%, calc(85vh * ${w / h}))` };
};

const ProjectDetail = () => {
    const { projectId } = useParams();
    const project = projectsData.find((p) => p.id === projectId);
    const route = `/projects/${projectId}`;

    const images = (project?.images || []).map((image) => ({
        src: require(`../assets/img/projects/${image}`)
    }));

    const [lightboxIndex, setLightboxIndex] = useState(null);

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

    if (!project) {
        return <h1>Project Not Found</h1>;
    }

    const videos = project.videos || [];
    const label = project.metaLabel || (project.spec ? "Spec for" : "Client");
    const category = allProjects.find((p) => p.route === route)?.category;
    const next = getNextProject(route);
    const hasFrames = images.length > 0;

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
                            <dd>{CATEGORY_LABEL[category]}</dd>
                        </div>
                    )}
                </dl>
            </header>

            {videos.length > 0 && (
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
                </section>
            )}

            {hasFrames ? (
                <section className="pd-body pd-body--split">
                    <aside className="pd-aside">
                        <h2 className="pd-aside-title">{project.title}</h2>
                        {text}
                        <Link to="/work" className="pd-all">All work <span aria-hidden="true">→</span></Link>
                    </aside>
                    <div className="pd-frames">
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

            <Footer dark />
        </div>
    );
};

export default ProjectDetail;
