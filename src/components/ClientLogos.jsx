import { CLIENT_LOGOS, logoWidth } from '../data/clientLogos';
import '../css/ClientLogos.css';

// The client logo wall, white on dark, shared by the home and About pages.
export default function ClientLogos() {
    return (
        <ul className="client-grid">
            {CLIENT_LOGOS.map((logo) => (
                <li key={logo.name}>
                    <img
                        src={logo.src}
                        alt={logo.name}
                        className="client-logo"
                        style={{ '--w': logoWidth(logo.aspect) }}
                        loading="lazy"
                        decoding="async"
                    />
                </li>
            ))}
        </ul>
    );
}
