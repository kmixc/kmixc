// The Work page's projects, in grid order, with their category and cover.
// Shared by the Work page and the project detail page (for "Next project").
//IMAGES (lightweight copies, used for the Work grid, its hero and Next project links)
import MillworxImg from '../img/work_thumbs/Millworx-1.webp'
import LzImg from '../img/work_thumbs/Event-3.webp'
import YogaImg from '../img/work_thumbs/Yoga.webp'
import FacilityImg from '../img/work_thumbs/Event.webp'
import CopernicusImg from '../img/work_thumbs/Event-4.webp'
import JdrfImg from '../img/work_thumbs/Event-5.webp'
import LululemonImg from '../img/work_thumbs/Event-6.webp'
import SlammedImg from '../img/work_thumbs/Event-7.webp'
import ChamberImg from '../img/work_thumbs/chamberofcommerce1.webp'
import BmwImg from '../img/work_thumbs/brilliantmindedwomen11.webp'
import CgrImg from '../img/work_thumbs/cgr_cover.webp'
import TommyImg from '../img/work_thumbs/Special_Event_1.webp'
import MikeImg from '../img/work_thumbs/Special_Event_2.webp'
import JanineImg from '../img/work_thumbs/Special_Event_3.webp'
import RobertoImg from '../img/work_thumbs/Special_Event_4.webp'
import QueenImg from '../img/work_thumbs/Dental_1.webp'
import NorthYorkImg from '../img/work_thumbs/Dental_2.webp'
import LukaImg from '../img/work_thumbs/Dental_3.webp'
import WaterlooImg from '../img/work_thumbs/Dental_4.webp'
import LawrenceImg from '../img/work_thumbs/Dental_5.webp'
import DoorsImg from '../img/work_thumbs/thedoorsltd1.webp'
import FinkleImg from '../img/work_thumbs/Finkle.webp'
import ShipImg from '../img/work_thumbs/shipandzach14.webp'
import NboImg from '../img/work_thumbs/nbo-cover.webp'
import RwbImg from '../img/work_thumbs/rwb-cover.webp'
import PasNormalImg from '../img/work_thumbs/pasnormalstudios-cover.webp'
import GrindhouseImg from '../img/work_thumbs/grindhouse-cover.webp'
import HyroxImg from '../img/work_thumbs/hyrox-cover.webp'
import L5Img from '../img/work_thumbs/l5health-cover.webp'
import GolfImg from '../img/work_thumbs/golf-cover.webp'
import RunningImg from '../img/work_thumbs/running-cover.webp'
import HiteckImg from '../img/work_thumbs/hiteck-cover.webp'
import IrangeImg from '../img/work_thumbs/irange-cover.webp'
import TheLabImg from '../img/work_thumbs/thelab-cover.webp'
import OdinImg from '../img/work_thumbs/odin-cover.webp'
import TdcImg from '../img/work_thumbs/tdc-cover.webp'
import CopernicusLodgeImg from '../img/work_thumbs/copernicus-cover.webp'
import DanielleNickImg from '../img/work_thumbs/danielle-nick-cover.webp'
import BrickroomImg from '../img/work_thumbs/brickroom-cover.webp'
import StarcommImg from '../img/work_thumbs/starcomm-cover.webp'

export const CATEGORY_LABEL = {
    commercial: "Commercial",
    events: "Event",
    weddings: "Wedding",
    construction: "Construction",
    social: "Social",
};

export const allProjects = [
    { id: 4, title: "Facility Plus", img: FacilityImg, category: "events", route: "/projects/facility-plus" },
    { id: 29, title: "National Bank Open", img: NboImg, category: "events", route: "/projects/national-bank-open" },
    { id: 27, title: "HYROX Toronto", img: HyroxImg, category: "events", route: "/projects/hyrox-toronto" },
    { id: 30, title: "RWB Kansha", img: RwbImg, category: "commercial", route: "/projects/rwb-kansha" },
    { id: 25, title: "Pas Normal Studios", img: PasNormalImg, category: "commercial", route: "/projects/pas-normal-studios" },
    { id: 31, title: "Golf Spec", img: GolfImg, category: "commercial", route: "/projects/golf-spec" },
    { id: 32, title: "Last Lap", img: RunningImg, category: "commercial", route: "/projects/last-lap" },
    { id: 26, title: "Grindhouse", img: GrindhouseImg, category: "commercial", route: "/projects/grindhouse" },
    { id: 33, title: "HiTeck Medical", img: HiteckImg, category: "commercial", route: "/projects/hiteck-medical" },
    { id: 34, title: "iRange Toronto", img: IrangeImg, category: "commercial", route: "/projects/irange" },
    { id: 38, title: "Copernicus Lodge", img: CopernicusLodgeImg, category: "commercial", route: "/projects/copernicus-lodge" },
    { id: 40, title: "Brickroom", img: BrickroomImg, category: "commercial", route: "/projects/brickroom" },
    { id: 41, title: "Starcomm Technologies", img: StarcommImg, category: "commercial", route: "/projects/starcomm" },
    { id: 35, title: "The Lab", img: TheLabImg, category: "social", route: "/projects/the-lab" },
    { id: 36, title: "ODIN", img: OdinImg, category: ["social", "events"], route: "/projects/odin" },
    { id: 37, title: "The Dental Clinic", img: TdcImg, category: "social", route: "/projects/the-dental-clinic" },
    { id: 3, title: "Custom Glass Railings", img: CgrImg, category: "construction", route: "/projects/custom-glass-railings" },
    { id: 24, title: "Ship & Zach", img: ShipImg, category: "weddings", route: "/projects/ship-&-zach" },
    { id: 39, title: "Danielle & Nick", img: DanielleNickImg, category: "weddings", route: "/projects/danielle-&-nick" },
    { id: 28, title: "L5 Health & Fitness", img: L5Img, category: "commercial", route: "/projects/l5-health" },
    { id: 2, title: "LZ World Tour", img: LzImg, category: "events", route: "/projects/lz-world-tour" },
    { id: 5, title: "Power Yoga Canada", img: YogaImg, category: "commercial", route: "/projects/power-yoga-canada" },
    { id: 6, title: "Tommy & Victoria", img: TommyImg, category: "weddings", route: "/projects/tommy-&-victoria" },
    { id: 7, title: "Mike & Brittany", img: MikeImg, category: "weddings", route: "/projects/mike-&-brittany" },
    { id: 16, title: "Finkle Street Tap & Grill", img: FinkleImg, category: "commercial", route: "/projects/finkle-street-tap-&-grill" },
    { id: 17, title: "Slammedenuff Sevierville", img: SlammedImg, category: "events", route: "/projects/slammedenuff-sevierville-2024" },
    { id: 20, title: "Lululemon Madness", img: LululemonImg, category: "events", route: "/projects/lululemon-madness" },
    { id: 22, title: "Chamber of Commerce", img: ChamberImg, category: "events", route: "/projects/chamber-of-commerce" },
    { id: 1, title: "Millworx", img: MillworxImg, category: "construction", route: "/projects/millworx" },
    // Older work, kept at the end.
    { id: 8, title: "Janine & Lucas", img: JanineImg, category: "weddings", route: "/projects/janine-&-lucas" },
    { id: 9, title: "Roberto & Lorena", img: RobertoImg, category: "weddings", route: "/projects/roberto-&-lorena" },
    { id: 11, title: "Queen Street Dental", img: QueenImg, category: "commercial", route: "/projects/queen-street-dental" },
    { id: 10, title: "Luka Dental Care", img: LukaImg, category: "commercial", route: "/projects/luka-dental-care" },
    { id: 12, title: "North York Dental", img: NorthYorkImg, category: "commercial", route: "/projects/north-york-dental" },
    { id: 13, title: "Waterloo Family Dental", img: WaterlooImg, category: "commercial", route: "/projects/waterloo-family-dental" },
    { id: 14, title: "Dentistry On Lawrence", img: LawrenceImg, category: "commercial", route: "/projects/dentistry-on-lawrence" },
    { id: 18, title: "The Doors Ltd", img: DoorsImg, category: "construction", route: "/projects/the-doors-ltd" },
    { id: 19, title: "Copernicus Lodge Galaxy Ball", img: CopernicusImg, category: "events", route: "/projects/copernicus-lodge-galaxy-ball" },
    { id: 21, title: "JDRF Walk", img: JdrfImg, category: "events", route: "/projects/JDRF-walk" },
    { id: 23, title: "Brilliant Minded Women", img: BmwImg, category: "events", route: "/projects/brilliant-minded-women" },
];

// The project after `route` in grid order; the last loops to the first.
// A route that isn't on the Work page also points to the first.
// A project can sit in one category or several (a list).
export function inCategory(project, key) {
    return [].concat(project.category).includes(key);
}

export function categoryLabel(project) {
    return [].concat(project.category).map(c => CATEGORY_LABEL[c]).join(" & ");
}

export function getNextProject(route) {
    const i = allProjects.findIndex(p => p.route === route);
    return allProjects[(i + 1) % allProjects.length];
}
