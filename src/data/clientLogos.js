// Client logos, cropped to their artwork (no built-in padding) so they can
// be sized evenly. Each logo's width scales with the square root of its
// aspect ratio, which gives every mark roughly the same visual area:
// a wide wordmark ends up shorter, a round badge taller.
import PycLogo from '../img/client_logos/trimmed/pyc_logo.png'
import FPLogo from '../img/client_logos/trimmed/facilityplus_logo.png'
import LululemonLogo from '../img/client_logos/trimmed/lululemon_logo.png'
import MillworxLogo from '../img/client_logos/trimmed/millworx_logo.png'
import CGRLogo from '../img/client_logos/trimmed/customglassrailings_logo.png'
import RoundLogo from '../img/client_logos/trimmed/9round_kickboxing_logo.png'
import OdinLogo from '../img/client_logos/trimmed/odin_logo.png'
import NBOLogo from '../img/client_logos/trimmed/NBO_logo.png'
import ImportFestLogo from '../img/client_logos/trimmed/importfest_logo.png'
import RWBLogo from '../img/client_logos/trimmed/rwb_logo.png'
import MckillansLogo from '../img/client_logos/trimmed/mckillans_logo.png'
import UndergroundLogo from '../img/client_logos/trimmed/underground_logo.png'
import CPCCLogo from '../img/client_logos/trimmed/CPCC_logo.png'
import OrbisLogo from '../img/client_logos/trimmed/orbis_logo.png'

export const CLIENT_LOGOS = [
    { src: PycLogo, name: "Power Yoga Canada", aspect: 4.36 },
    { src: FPLogo, name: "Facility Plus", aspect: 5.86 },
    { src: LululemonLogo, name: "Lululemon", aspect: 4.26 },
    { src: MillworxLogo, name: "Millworx", aspect: 4.04 },
    { src: CGRLogo, name: "Custom Glass Railings", aspect: 3.68 },
    { src: RoundLogo, name: "9Round Kickboxing", aspect: 3.83 },
    { src: OdinLogo, name: "Ontario Dental Implant Network", aspect: 2.91 },
    { src: NBOLogo, name: "National Bank Open", aspect: 2.42 },
    { src: ImportFestLogo, name: "Import Fest", aspect: 2.65 },
    { src: RWBLogo, name: "RAUH-Welt Begriff", aspect: 5.44 },
    { src: MckillansLogo, name: "McKillan's", aspect: 1.32 },
    { src: UndergroundLogo, name: "Underground", aspect: 1.82 },
    { src: CPCCLogo, name: "Canada Poland Chamber of Commerce", aspect: 4.92 },
    { src: OrbisLogo, name: "Orbis Mortgage Group", aspect: 4.03 },
];

// Width, as a multiple of the logo's base size, for equal visual area.
export const logoWidth = (aspect) => Math.sqrt(aspect).toFixed(3);
