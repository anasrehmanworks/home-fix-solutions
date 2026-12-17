/* Dedicated city service pages (Master Plan §5).
   Coverage figures come ONLY from the owner's verified ZIP files
   (~/workspace/hfs-seo/COVERAGE.md): garage list for garage pages, the
   chimney/duct list for duct, chimney and dryer vent pages. Area names are neighbourhoods
   inside the verified ZIP ranges for each city — checked ZIP by ZIP against
   the coverage CSVs on 2026-12-08. Never add a city, ZIP count, review,
   price or claim that is not backed by those files or lib/reviews.ts. */
import type { ServiceCategory } from "@/lib/site";

export type CityProblem = { title: string; text: string };
export type CityFaq = { question: string; answer: string };

export type CityPageData = {
  stateSlug: string;
  stateName: string;
  stateAbbr: string;
  citySlug: string;
  cityName: string;
  /** Parent service slug — also this page's final URL segment. */
  serviceSlug: string;
  serviceTitle: string;
  category: ServiceCategory;
  title: string;
  description: string;
  heroImage: string;
  intro: string[];
  areas: string[];
  zipSummary: string;
  problemsHeading: string;
  problemsIntro: string;
  problems: CityProblem[];
  servicesIntro: string;
  services: string[];
  localHeading: string;
  localParagraphs: string[];
  /** Exact `service` label of a genuine review in lib/reviews.ts. */
  reviewService: string;
  faqs: CityFaq[];
};

const garageImage = "/site-images/garage-door-repair.jpg";
const ductImage = "/site-images/air-duct-cleaning.jpg";
const chimneyImage = "/site-images/chimney-cleaning.jpg";
const dryerImage = "/site-images/dryer-vent-cleaning.jpg";

const ductServices = [
  "Supply vent cleaning throughout the home",
  "Return duct cleaning",
  "Register and grille cleaning",
  "System review on completion",
  "Vent sanitizing options — see our Air Vent Sanitizing service",
  "Dryer vent cleaning can be requested on the same visit"
];

const chimneyServices = [
  "Chimney sweeping and flue cleaning",
  "Soot and creosote removal",
  "Firebox cleaning and care",
  "Draft and smoke observations",
  "Chimney inspection",
  "Fireplace cleaning",
  "Chimney cap checks",
  "Moisture and blockage observations"
];

const dryerServices = [
  "Full dryer vent line clearing",
  "Lint removal from the vent run",
  "Exterior vent hood check and clearing",
  "Airflow review after cleaning",
  "Dryer duct connector check",
  "Air duct cleaning can be requested on the same visit"
];

const garageServices = [
  "Broken garage door springs",
  "Snapped or frayed cables",
  "Worn rollers and hinges",
  "Bent or misaligned tracks",
  "Garage door opener repair",
  "Damaged panels and sections",
  "Doors stuck open or closed",
  "Doors that have come off their tracks",
  "Noisy, shaking or uneven doors",
  "Safety sensor checks and alignment",
  "Hardware tightening and replacement",
  "Garage door tune-ups and adjustments"
];

const bookingFaq = (city: string, service: string): CityFaq => ({
  question: `How do I book ${service.toLowerCase()} in ${city}?`,
  answer:
    "Call (737) 347-0061 or use the booking form on this page. Choose your service, add your address and ZIP, and pick a two-hour appointment slot — we are open Monday to Saturday, 8 AM to 7 PM, and we will call you within 10 minutes to confirm your booking."
});

const couponFaq: CityFaq = {
  question: "Can I save money on my garage door repair?",
  answer:
    "Yes. Mention code HFSREPAIR10 when you book to save $10 on garage door repairs up to $150. The offer details are on our coupons page, and the code can be added when you request your appointment."
};

const ductCouponFaq = (city: string): CityFaq => ({
  question: `Can I save money on air duct cleaning in ${city}?`,
  answer:
    "Yes. Mention code HFSDUCT10 when you book to save $10 on air duct cleaning service. The offer details are on our coupons page, and the code can be added when you request your appointment."
});

const chimneyCouponFaq = (city: string): CityFaq => ({
  question: `Can I save money on chimney cleaning in ${city}?`,
  answer:
    "Yes. Mention code HFSCHIMNEY10 when you book to save $10 on chimney cleaning service. The offer details are on our coupons page, and the code can be added when you request your appointment."
});

export const cityPages: CityPageData[] = [
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "houston",
    cityName: "Houston",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Houston, TX",
    description:
      "Garage door repair in Houston, TX — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "In most Houston homes the garage door is the real front door — it opens and closes several times a day, in Gulf heat and humidity that quietly wear on every spring, cable and circuit board in the system. When it fails, it rarely fails at a convenient moment: a snapped spring at 7 AM can trap your car and stall the whole day.",
      "Home Fix Solution provides garage door repair across 98 Houston ZIP codes, from Downtown and the Heights out to the Energy Corridor and Alief. Our technicians diagnose the actual failure — springs, cables, rollers, tracks, panels or the opener — explain your options clearly, and repair the system so it runs safely and evenly again.",
      "Whether your door is stuck shut, hanging crooked, grinding through every cycle or simply refusing to respond to the opener, you can book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown Houston",
      "Midtown",
      "Montrose",
      "The Heights",
      "River Oaks",
      "Upper Kirby & Greenway Plaza",
      "Uptown & the Galleria",
      "Memorial",
      "Energy Corridor",
      "Spring Branch",
      "Westchase",
      "Alief",
      "Sharpstown",
      "Gulfton",
      "Greenspoint",
      "Acres Homes",
      "Third Ward",
      "The East End",
      "Near Northside",
      "Garden Oaks & Oak Forest",
      "Meyerland",
      "Texas Medical Center area",
      "West University Place"
    ],
    zipSummary: "98 ZIP codes across Houston",
    problemsHeading: "Garage Door Problems We Repair in Houston",
    problemsIntro:
      "Most Houston garage door failures trace back to a handful of hard-working parts. These are the problems our technicians are called to diagnose most often in Houston homes:",
    problems: [
      {
        title: "Broken Springs",
        text: "Torsion and extension springs lift most of your door's weight, and Houston's heat cycles plus daily use wear them out. A snapped spring makes the door feel impossibly heavy or stops it moving at all — and because springs are under high tension, replacing them is a professional job, not a DIY one."
      },
      {
        title: "Opener Failures",
        text: "Summer heat and storm-season power surges strain opener motors, logic boards and safety sensors. If your opener hums but will not lift, reverses for no reason, or ignores the remote, a technician can pinpoint whether the fault is electrical, mechanical or in the door itself."
      },
      {
        title: "Frayed Cables & Worn Rollers",
        text: "Cables work with the springs to lift the door evenly; rollers guide it along the tracks. Gulf humidity accelerates rust and wear on both. Frayed cables or flattened rollers make doors crooked, noisy and jerky — and they overload the parts around them."
      },
      {
        title: "Bent Tracks & Damaged Panels",
        text: "A bumped track, a backed-into panel or wind-blown debris during storm season can bend sections out of alignment. Even a small bend makes the door bind, shake or jump its tracks, so alignment problems are best corrected before they damage the opener."
      },
      {
        title: "Doors Off Track or Stuck",
        text: "A door that has come off its tracks, is stuck open, or will not close fully is both a security problem and a safety problem. Our emergency repair service covers stuck and off-track doors, broken springs and other failures that cannot wait."
      }
    ],
    servicesIntro:
      "Every Houston visit starts with a full-system inspection, so the repair fixes the cause — not just the symptom. Garage door services available in Houston include:",
    services: garageServices,
    localHeading: "Serving Houston Homeowners, Neighbourhood to Neighbourhood",
    localParagraphs: [
      "Houston's housing stock is built around the garage: single-family homes with two- and three-car garages stretch from the Inner Loop out through Spring Branch, the Energy Corridor and Alief. That means big, heavy sectional doors cycling many times a day — exactly the use pattern that wears springs, cables and openers fastest.",
      "Our Houston coverage spans 98 ZIP codes, the deepest single-city coverage in our garage door network. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      {
        question: "Which parts of Houston do you cover for garage door repair?",
        answer:
          "We cover 98 Houston ZIP codes, including Downtown, Midtown, Montrose, the Heights, River Oaks, Uptown and the Galleria area, Memorial, the Energy Corridor, Spring Branch, Westchase, Alief, Greenspoint, Third Ward, the East End and West University Place. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back."
      },
      {
        question: "My garage door will not open and my car is inside. What should I do?",
        answer:
          "Do not try to force the door or lift it by hand — a broken spring or cable is the most likely cause, and both are under tension. Book an emergency appointment on this page or call (737) 347-0061. Our booking form includes an Emergency Service option for doors that are stuck, off track or will not close."
      },
      couponFaq,
      bookingFaq("Houston", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "dallas",
    cityName: "Dallas",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Dallas, TX",
    description:
      "Garage door repair in Dallas, TX — broken springs, openers, cables, tracks and panels repaired for homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Across Dallas–Fort Worth, the garage is where the day starts and ends — and North Texas weather works a garage door hard. Summer heat bakes opener electronics in uninsulated garages, and spring storm season sends wind and hail against panels and tracks. When something gives, it is usually the hardest-working part in the system: a spring, a cable or the opener.",
      "Home Fix Solution covers the Dallas–Fort Worth metro with 90 verified ZIP codes — 54 in Dallas and 36 in Fort Worth. Our technicians inspect the full system, explain what failed and what it means, and repair springs, cables, rollers, tracks, panels and openers for homeowners across the metroplex.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. If your door is stuck, off track or will not close, the booking form also offers an Emergency Service option."
    ],
    areas: [
      "Downtown Dallas",
      "Uptown",
      "Deep Ellum",
      "Highland Park",
      "University Park",
      "Lower Greenville & the M Streets",
      "Lakewood",
      "White Rock & Forest Hills",
      "Lake Highlands",
      "Preston Hollow",
      "North Dallas",
      "Oak Cliff & Bishop Arts",
      "West Dallas",
      "Pleasant Grove",
      "Downtown Fort Worth",
      "Fort Worth Near Southside",
      "West 7th & the Cultural District",
      "TCU area",
      "North Fort Worth"
    ],
    zipSummary: "90 ZIP codes across Dallas–Fort Worth (54 in Dallas, 36 in Fort Worth)",
    problemsHeading: "Garage Door Problems We Repair in Dallas–Fort Worth",
    problemsIntro:
      "From Highland Park to Fort Worth's Near Southside, DFW garage doors fail in predictable ways. These are the repairs our technicians handle most across the metroplex:",
    problems: [
      {
        title: "Broken Springs",
        text: "Springs carry the door's weight every cycle, and high daily use in busy DFW households wears them to a predictable breaking point. A door that suddenly feels twice as heavy, or will not lift more than a few inches, usually has a broken spring — a repair that should always be handled professionally because of the tension involved."
      },
      {
        title: "Storm-Damaged Panels",
        text: "North Texas hail and straight-line winds dent, crack and rack door sections. A damaged panel is more than cosmetic: it can unbalance the door, strain the opener and let the section bind in the tracks. We repair or replace damaged sections and re-check the whole system's balance."
      },
      {
        title: "Opener Problems",
        text: "Garages in Dallas summers run hot, and that heat — plus storm-season power surges — shortens the life of opener motors, gears and circuit boards. Intermittent remotes, reversing doors and grinding openers are all diagnosable, and often repairable without full replacement."
      },
      {
        title: "Cables, Rollers & Tracks",
        text: "Frayed cables, worn nylon or steel rollers, and tracks knocked out of alignment by a vehicle bump make doors loud, crooked and uneven. Correcting these parts early prevents the secondary damage they cause to springs and openers."
      },
      {
        title: "Stuck & Off-Track Doors",
        text: "A door off its tracks or stuck halfway is an emergency for any household that parks inside. Our technicians secure the door, correct the underlying cause, and test the full system — balance, sensors and auto-reverse — before leaving."
      }
    ],
    servicesIntro:
      "Every Dallas–Fort Worth appointment begins with a complete inspection of the door system. Garage door services available across the metroplex include:",
    services: garageServices,
    localHeading: "One Metroplex, 90 ZIP Codes of Coverage",
    localParagraphs: [
      "Dallas–Fort Worth is really one sprawling hometown: our coverage runs from Downtown Dallas and the Park Cities through Lakewood and Oak Cliff, and west to Downtown Fort Worth, the Near Southside and the TCU area — 90 ZIP codes in total, the largest two-city cluster in our Texas network.",
      "Most DFW homes rely on their garage as the main entrance, so a broken door is not an inconvenience you can schedule around. When you book, your ZIP and address come first, so we can match your request to the right service path and confirm your slot when we call you back."
    ],
    reviewService: "Emergency Garage Door Repair",
    faqs: [
      {
        question: "Do you cover both Dallas and Fort Worth?",
        answer:
          "Yes. Our Dallas–Fort Worth coverage spans 90 ZIP codes — 54 in Dallas and 36 in Fort Worth — including Uptown, Highland Park, University Park, Lakewood, Lake Highlands, Preston Hollow, Oak Cliff, Downtown Fort Worth, the Near Southside and the TCU area. Enter your ZIP in the booking form and we will confirm coverage for your address."
      },
      {
        question: "A hail storm dented my garage door panels. Can that be repaired?",
        answer:
          "In many cases, yes. A technician can inspect the damaged sections, check whether the door still runs true in its tracks, and explain whether section repair or replacement is the right fix. Storm damage that looks cosmetic can unbalance the door, so it is worth having it checked before it strains the opener."
      },
      couponFaq,
      bookingFaq("Dallas", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "florida",
    stateName: "Florida",
    stateAbbr: "FL",
    citySlug: "miami",
    cityName: "Miami",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Miami, FL",
    description:
      "Garage door repair in Miami, FL — storm-damaged panels, broken springs, openers and tracks repaired for homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Miami is tough on garage doors. Salt air corrodes springs, cables and hardware faster than almost anywhere in the country, humidity works on every moving part, and hurricane season tests every panel and track with wind and flying debris. A door that was fine in spring can be grinding, rusting or hanging crooked by fall.",
      "Home Fix Solution provides garage door repair across 63 Miami ZIP codes, from Miami Beach and Brickell to Coral Gables, Doral and Kendall. Our technicians inspect the whole system — springs, cables, rollers, tracks, panels, opener and safety sensors — explain the options in plain language, and repair what's needed to get your door running safely again.",
      "Book online in a two-hour slot or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. Stuck, off-track and storm-damaged doors can be requested as Emergency Service in the booking form."
    ],
    areas: [
      "Miami Beach",
      "Downtown & Brickell",
      "Coral Gables",
      "Coconut Grove",
      "Little Havana",
      "Wynwood & the Design District",
      "Little Haiti",
      "Doral",
      "Fontainebleau",
      "Westchester",
      "South Miami",
      "Kendall",
      "The Hammocks & Country Walk",
      "North Miami",
      "Aventura"
    ],
    zipSummary: "63 ZIP codes across Miami",
    problemsHeading: "Garage Door Problems We Repair in Miami",
    problemsIntro:
      "Coastal weather writes its own repair list. These are the garage door problems Miami homeowners call us about most:",
    problems: [
      {
        title: "Corroded Springs & Hardware",
        text: "Salt air and year-round humidity rust springs, cables, hinges and rollers far faster than inland. A rust-weakened spring can snap without warning, and corroded cables fray strand by strand. Replacing worn hardware before it fails is the cheapest repair there is — the one you schedule instead of the emergency."
      },
      {
        title: "Storm-Damaged Panels & Sections",
        text: "Hurricane-season wind and debris dent, crack and rack door sections. Beyond the appearance, a damaged section can throw the door out of balance and strain the opener. We inspect the full system after panel damage and explain whether section repair or replacement is the sensible fix."
      },
      {
        title: "Opener & Sensor Failures",
        text: "Heat, humidity and storm-season power surges are hard on opener motors, logic boards and photo-eye sensors. Doors that reverse on their own, ignore remotes or stop mid-travel usually have a diagnosable electrical or sensor fault — not necessarily a dead opener."
      },
      {
        title: "Bent Tracks & Crooked Doors",
        text: "A door that runs crooked, binds or pops is often running in a bent or misaligned track. Left alone, it chews through rollers and cables. Track alignment and hardware correction restore smooth, even travel."
      },
      {
        title: "Doors Stuck or Off Track",
        text: "A door stuck open leaves your home exposed; a door stuck shut traps your car. Our emergency repair service covers off-track, stuck and storm-damaged doors that cannot wait for a routine slot."
      }
    ],
    servicesIntro:
      "Every Miami visit includes a full-system inspection so corrosion and wear are caught wherever they are hiding. Garage door services available in Miami include:",
    services: garageServices,
    localHeading: "Garage Door Care in a Coastal City",
    localParagraphs: [
      "In Miami, a garage door is part of the home's weather defences as well as its daily entrance. Keeping springs, cables and hardware ahead of salt-air corrosion matters here in a way it simply doesn't in drier climates — small rust spots on a spring or cable are an early warning worth acting on, not a cosmetic detail.",
      "Our Miami coverage spans 63 ZIP codes across the city and its western suburbs — Miami Beach, Brickell, Coral Gables, Coconut Grove, Doral, Kendall and beyond. When you book, we confirm coverage for your exact ZIP and address before your appointment."
    ],
    reviewService: "Garage Door Cable Repair",
    faqs: [
      {
        question: "Which parts of Miami do you cover for garage door repair?",
        answer:
          "We cover 63 Miami ZIP codes, including Miami Beach, Downtown and Brickell, Coral Gables, Coconut Grove, Little Havana, Wynwood, Doral, Westchester, South Miami, Kendall, North Miami and Aventura. Add your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "The springs and cables on my door are rusting. Should I replace them before they break?",
        answer:
          "It is worth having them inspected. In Miami's salt air, rust weakens springs and cables until they fail suddenly, and a failed spring can leave the door immovable. A technician can assess the corrosion and tell you honestly whether replacement now or monitoring is the right call."
      },
      couponFaq,
      bookingFaq("Miami", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "san-antonio",
    cityName: "San Antonio",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in San Antonio, TX",
    description:
      "Garage door repair in San Antonio, TX — broken springs, openers, cables and tracks repaired for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "San Antonio garages take a beating from the Texas sun. Months of triple-digit heat build up inside closed garages, ageing opener electronics, drying out lubricants and cycling springs through the hottest conditions in the country — and San Antonio's sprawling single-family neighbourhoods mean most homes depend on that door several times a day.",
      "Home Fix Solution provides garage door repair across 65 San Antonio ZIP codes, from Alamo Heights and Monte Vista out to Stone Oak, the Medical Center area and Leon Valley. Our technicians inspect the complete system, explain what failed in plain terms, and repair springs, cables, rollers, tracks, panels and openers.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. Doors that are stuck, off track or will not close can be booked as Emergency Service."
    ],
    areas: [
      "Downtown San Antonio",
      "King William",
      "Monte Vista",
      "Alamo Heights",
      "Olmos Park",
      "Terrell Hills",
      "Balcones Heights",
      "Stone Oak",
      "The Medical Center area",
      "Northwest Side",
      "West Side",
      "South Side",
      "East Side & Kirby",
      "Windcrest",
      "Leon Valley",
      "Live Oak"
    ],
    zipSummary: "65 ZIP codes across San Antonio",
    problemsHeading: "Garage Door Problems We Repair in San Antonio",
    problemsIntro:
      "Heat and heavy daily use shape San Antonio's repair list. These are the problems our technicians see most in local homes:",
    problems: [
      {
        title: "Broken Springs",
        text: "Springs do the heavy lifting on every cycle, and San Antonio's long, hot summers add thermal stress to metal already fatigued by daily use. The classic sign is a door that suddenly feels far too heavy to lift or stops a few inches off the ground. Spring replacement is a professional repair — the tension involved makes DIY genuinely dangerous."
      },
      {
        title: "Heat-Stressed Openers",
        text: "An opener motor and logic board baking in a 120-degree garage ages fast. Doors that work in the morning and quit by afternoon, remotes that respond intermittently, and openers that hum without lifting are typical heat-related faults a technician can diagnose properly."
      },
      {
        title: "Worn Rollers & Dry Hardware",
        text: "Heat and dust dry out lubrication and wear rollers down, turning a quiet door into a rattling one. Fresh rollers and correctly lubricated hardware restore smooth travel and take strain off the opener and springs."
      },
      {
        title: "Tracks & Panels",
        text: "Settling, bumps and everyday knocks bend tracks and dent panels, making doors bind, shake or run crooked. Correcting alignment early prevents the cable and spring damage that follows."
      },
      {
        title: "Stuck & Off-Track Doors",
        text: "A door that will not open traps your vehicle; a door that will not close leaves the house open. Our emergency service covers stuck, off-track and suddenly failed doors across San Antonio."
      }
    ],
    servicesIntro:
      "Every San Antonio appointment starts with a full inspection of the door and opener system. Garage door services available in San Antonio include:",
    services: garageServices,
    localHeading: "From Alamo Heights to Stone Oak — One Service Standard",
    localParagraphs: [
      "San Antonio's homes range from historic properties in Monte Vista and King William to newer builds in Stone Oak and the Northwest Side — but the garage door hardware is much the same, and so is the enemy: heat. Heavy sectional doors cycling in hot garages wear their springs, cables and openers on a predictable schedule.",
      "Our coverage spans 65 San Antonio ZIP codes. When you book, we ask for your ZIP and address first so your request is matched to the right service path, and we confirm your appointment slot when we call you back."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      {
        question: "Which parts of San Antonio do you cover for garage door repair?",
        answer:
          "We cover 65 San Antonio ZIP codes, including Downtown, King William, Monte Vista, Alamo Heights, Olmos Park, Terrell Hills, Stone Oak, the Medical Center area, the Northwest, West, South and East Sides, Leon Valley, Windcrest and Live Oak. Enter your ZIP in the booking form and we will confirm coverage for your address."
      },
      {
        question: "Why did my garage door suddenly get so heavy to lift?",
        answer:
          "A door that feels dramatically heavier almost always has a broken or failing spring — the spring, not the opener, does most of the lifting. Stop using the opener so it is not damaged by the extra load, and book a repair. Spring work involves high tension and should be done by a technician."
      },
      couponFaq,
      bookingFaq("San Antonio", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "california",
    stateName: "California",
    stateAbbr: "CA",
    citySlug: "los-angeles",
    cityName: "Los Angeles",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Los Angeles, CA",
    description:
      "Garage door repair in Los Angeles, CA — springs, openers, cables, tracks and panels repaired for homeowners across the city. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Los Angeles homes carry garage doors of every era: heavy wooden doors on 1920s craftsman garages, mid-century doors in the Valley-facing neighbourhoods, modern sectional doors on hillside builds. Older doors and older openers fail in older ways — fatigued springs, stretched cables, motors that have simply run their last cycle.",
      "Home Fix Solution provides garage door repair across 67 Los Angeles ZIP codes, from Downtown and Hollywood through Silver Lake, Koreatown and Highland Park to Culver City. Our technicians inspect the entire system, explain the options honestly — repair, or replacement when a door is genuinely at the end of its life — and complete the work with a full safety check.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. Stuck and off-track doors can be requested as Emergency Service."
    ],
    areas: [
      "Downtown Los Angeles",
      "Hollywood",
      "Silver Lake",
      "Echo Park",
      "Los Feliz",
      "Atwater Village",
      "Koreatown",
      "Mid-Wilshire & Hancock Park",
      "West Los Angeles",
      "Brentwood",
      "Mar Vista & Palms",
      "Culver City",
      "Highland Park",
      "Eagle Rock",
      "Boyle Heights",
      "West Adams",
      "Leimert Park & Baldwin Hills",
      "South Los Angeles"
    ],
    zipSummary: "67 ZIP codes across Los Angeles",
    problemsHeading: "Garage Door Problems We Repair in Los Angeles",
    problemsIntro:
      "LA's older housing stock gives its garage doors a distinctive repair profile. These are the problems our technicians handle most in Los Angeles homes:",
    problems: [
      {
        title: "Springs on Older, Heavier Doors",
        text: "Many Los Angeles garages still carry heavy one-piece or wooden sectional doors whose springs work far harder than modern hardware expects. A tired spring on a heavy door shows up as slow, strained lifting long before it snaps — catching it at that stage is the inexpensive repair."
      },
      {
        title: "Ageing Openers",
        text: "Openers installed decades ago lose remotes, wear their drive gears and fail their safety sensors. A technician can determine whether an older opener is worth repairing or whether the door system around it — springs, cables, balance — is the real cause of the symptoms."
      },
      {
        title: "Cables, Rollers & Tracks",
        text: "Detached garages and alley-access garages, common across LA, collect dust and grit in tracks and rollers. Worn rollers and frayed cables make doors loud, crooked and uneven; correcting them restores the smooth travel the opener was designed for."
      },
      {
        title: "Panel & Section Damage",
        text: "Tight LA driveways and alley entries make panel bumps a fact of life. A bent section can bind the door and unbalance the whole system, so damaged panels are assessed together with tracks and springs, not in isolation."
      },
      {
        title: "Stuck & Off-Track Doors",
        text: "A door stuck shut on a workday morning — or hanging open on a hillside street — cannot wait. Our emergency repair service covers doors that are off track, jammed or suddenly inoperable."
      }
    ],
    servicesIntro:
      "Every Los Angeles visit starts with an inspection of the complete door system, old or new. Garage door services available in Los Angeles include:",
    services: garageServices,
    localHeading: "Honest Coverage: Los Angeles ZIP Codes, Not County Promises",
    localParagraphs: [
      "Our Los Angeles coverage is specific: 67 ZIP codes within the city and its immediate neighbourhoods — Downtown, Hollywood, Silver Lake, Echo Park, Los Feliz, Koreatown, Highland Park, Eagle Rock, Culver City and South Los Angeles among them. We would rather publish the exact ZIP codes we serve than claim a county we cannot cover.",
      "When you book, your ZIP and address are the first things we ask for, so coverage for your home is confirmed before your appointment slot is set."
    ],
    reviewService: "Garage Door Opener Installation",
    faqs: [
      {
        question: "Which parts of Los Angeles do you cover for garage door repair?",
        answer:
          "We cover 67 Los Angeles ZIP codes, including Downtown, Hollywood, Silver Lake, Echo Park, Los Feliz, Atwater Village, Koreatown, Mid-Wilshire, West Los Angeles, Brentwood, Culver City, Highland Park, Eagle Rock, Boyle Heights, West Adams, Leimert Park and South Los Angeles. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "My garage door is an older wooden door. Can it still be repaired?",
        answer:
          "Usually, yes. Springs, cables, rollers, tracks and openers can be serviced on older and heavier doors, and a technician can assess the door's condition honestly. If the door itself is beyond sensible repair, we will explain why and talk through replacement options instead of selling you parts that will not last."
      },
      couponFaq,
      bookingFaq("Los Angeles", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "arizona",
    stateName: "Arizona",
    stateAbbr: "AZ",
    citySlug: "phoenix",
    cityName: "Phoenix",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Phoenix, AZ",
    description:
      "Garage door repair in Phoenix, AZ — heat-worn springs, openers, cables and tracks repaired for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "A Phoenix garage in July is the hottest room in the house — and everything in it suffers. Opener circuit boards and backup batteries cook, lubricants thin and dry out, springs cycle-fatigue faster, and rubber seals bake hard. It is no surprise that Phoenix garage doors so often quit in the middle of summer, exactly when nobody wants to park outside.",
      "Home Fix Solution provides garage door repair across 51 Phoenix ZIP codes, from Downtown and Arcadia through North Phoenix and Desert Ridge to Ahwatukee and Laveen. Our technicians inspect the complete system, explain the failure and your options, and repair springs, cables, rollers, tracks, panels and openers.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. Doors stuck open or shut can be booked as Emergency Service."
    ],
    areas: [
      "Downtown Phoenix",
      "Encanto",
      "Arcadia",
      "The Biltmore area",
      "Camelback East",
      "North Phoenix",
      "Moon Valley",
      "Sunnyslope",
      "Desert Ridge",
      "Deer Valley",
      "Maryvale",
      "Laveen",
      "Ahwatukee Foothills",
      "South Phoenix",
      "Estrella"
    ],
    zipSummary: "51 ZIP codes across Phoenix",
    problemsHeading: "Garage Door Problems We Repair in Phoenix",
    problemsIntro:
      "Desert heat writes the Phoenix repair list. These are the failures our technicians see most in Valley homes:",
    problems: [
      {
        title: "Heat-Killed Openers",
        text: "Opener motors, logic boards and battery backups degrade fast in garages that sit above 110 degrees for months. Doors that work at dawn and refuse by mid-afternoon, dead remotes and openers that hum without moving are classic Phoenix symptoms — and they are diagnosable before you replace the whole unit."
      },
      {
        title: "Fatigued Springs",
        text: "Springs are rated in cycles, and heat plus the heavy daily use of a main-entrance garage burns through them. A broken spring leaves the door dead on the floor or hanging crooked; because of the stored tension, replacement belongs to a technician."
      },
      {
        title: "Dried-Out Rollers & Hardware",
        text: "Heat and desert dust destroy lubrication. Dry, worn rollers make a door shriek and shudder, and the extra friction loads the opener and springs. Fresh rollers and proper high-temperature lubrication quiet the door and extend the whole system's life."
      },
      {
        title: "Sun-Damaged Panels & Seals",
        text: "Relentless sun fades and cracks panel finishes and bakes bottom seals hard, letting dust and heat pour in. Replacing worn seals and assessing damaged sections keeps the garage cleaner and the door running true."
      },
      {
        title: "Stuck & Off-Track Doors",
        text: "A door stuck open in a Phoenix summer is a security problem and a heat problem at once. Emergency repair covers stuck, off-track and suddenly failed doors across the city."
      }
    ],
    servicesIntro:
      "Every Phoenix appointment begins with a full-system inspection, including the opener's heat-sensitive electronics. Garage door services available in Phoenix include:",
    services: garageServices,
    localHeading: "Phoenix Metro Coverage — the City Itself, Done Properly",
    localParagraphs: [
      "Our Phoenix coverage spans 51 ZIP codes inside the city — Arcadia, the Biltmore area, North Phoenix, Desert Ridge, Deer Valley, Maryvale, Laveen, Ahwatukee Foothills and South Phoenix. Phoenix garages are almost all attached and almost all used as the main entrance, which is why this page exists: the failure patterns here are specific, and so is the service.",
      "When you book, we ask for your ZIP and address first, confirm coverage for your home, and set your appointment slot when we call you back."
    ],
    reviewService: "Garage Door Installation",
    faqs: [
      {
        question: "Which parts of Phoenix do you cover for garage door repair?",
        answer:
          "We cover 51 Phoenix ZIP codes, including Downtown, Encanto, Arcadia, the Biltmore area, Camelback East, North Phoenix, Moon Valley, Sunnyslope, Desert Ridge, Deer Valley, Maryvale, Laveen, Ahwatukee Foothills and South Phoenix. Enter your ZIP in the booking form and we will confirm coverage for your address."
      },
      {
        question: "Why does my garage door opener keep failing in the summer?",
        answer:
          "Phoenix garages reach temperatures that degrade opener circuit boards, motors and backup batteries, and dry out the lubrication the whole system depends on. A technician can test whether the opener itself is failing or whether heat-stressed springs and hardware are overloading it — the fix is different, and so is the cost."
      },
      couponFaq,
      bookingFaq("Phoenix", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "illinois",
    stateName: "Illinois",
    stateAbbr: "IL",
    citySlug: "chicago",
    cityName: "Chicago",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Chicago, IL",
    description:
      "Garage door repair in Chicago, IL — cold-snapped springs, frozen, stuck or off-track doors repaired for homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Chicago winters are a garage door's hardest season. Deep cold makes spring steel brittle, so springs snap on the coldest mornings of the year — often with a bang, and often with your car trapped inside. Doors freeze to their thresholds, road salt corrodes cables and bottom hardware, and openers strain against all of it.",
      "Home Fix Solution provides garage door repair across 64 Chicago ZIP codes, from the Loop and Lincoln Park through Logan Square and Hyde Park to Beverly and Edison Park. Our technicians inspect the full system, explain what the cold has done to it, and repair springs, cables, rollers, tracks, panels and openers.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. A door that will not open on a January morning can be requested as Emergency Service."
    ],
    areas: [
      "The Loop & River North",
      "Gold Coast",
      "Lincoln Park",
      "Lakeview",
      "Logan Square",
      "Wicker Park & Bucktown",
      "Albany Park & Lincoln Square",
      "Rogers Park",
      "Uptown & Andersonville",
      "Edison Park & Norwood Park",
      "Jefferson Park",
      "Avondale & Humboldt Park",
      "Pilsen & Bridgeport",
      "Bronzeville",
      "Hyde Park",
      "South Shore",
      "Chatham",
      "Beverly & Morgan Park",
      "Austin",
      "Brighton Park"
    ],
    zipSummary: "64 ZIP codes across Chicago",
    problemsHeading: "Garage Door Problems We Repair in Chicago",
    problemsIntro:
      "Cold, salt and age shape Chicago's repair list. These are the problems our technicians handle most in Chicago homes:",
    problems: [
      {
        title: "Cold-Snapped Springs",
        text: "Spring steel loses flexibility in deep cold, and a fatigued spring that survived autumn can snap on the first bitter morning of winter. The signs are a loud bang from the garage, a door that lifts a few inches and stops, or a visible gap in the spring coil. It is a professional repair — and one of the most urgent, since the car is usually trapped."
      },
      {
        title: "Frozen & Stuck Doors",
        text: "Meltwater refreezes at the threshold and bonds the bottom seal to the concrete; ice and packed snow jam tracks. Forcing a frozen door with the opener can strip gears or bend sections. A technician can free the door safely and address the seal and drainage issues behind it."
      },
      {
        title: "Salt-Corroded Cables & Hardware",
        text: "Chicago winters track road salt into every garage, and salt eats cables, springs and bottom brackets from the outside in. Corrosion-weakened cables can fray and fail without much warning, so winter inspections pay attention to the hardware closest to the floor."
      },
      {
        title: "Straining Openers",
        text: "Cold-thickened lubricant, heavier-feeling doors and ice resistance all load the opener. An opener that labours, reverses or stops mid-travel in winter is often reporting a door problem, not dying itself — proper diagnosis separates the two."
      },
      {
        title: "Off-Track & Damaged Doors",
        text: "Alley garages and tight city parking make bumps common, and a bent track or panel in winter quickly becomes an off-track door. We secure the door, correct the damage and test the complete system before leaving."
      }
    ],
    servicesIntro:
      "Every Chicago appointment includes a full inspection of the door system, with particular attention to cold- and salt-worn hardware. Garage door services available in Chicago include:",
    services: garageServices,
    localHeading: "Built for Chicago Winters — Live Before the February Snap",
    localParagraphs: [
      "Garage door searches in northern cities spike when cold snaps break springs — February is historically the cruellest month for Chicago doors. Having your springs, cables and bottom hardware inspected before the deepest cold is the cheapest insurance against the most common winter breakdown there is.",
      "Our Chicago coverage spans 64 ZIP codes across the city's neighbourhoods — the deepest single-city footprint in our Illinois network. When you book, your ZIP and address come first, so coverage is confirmed for your home before your slot is set."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      {
        question: "Which parts of Chicago do you cover for garage door repair?",
        answer:
          "We cover 64 Chicago ZIP codes, including the Loop, River North, Lincoln Park, Lakeview, Logan Square, Wicker Park, Rogers Park, Uptown, Edison Park, Norwood Park, Albany Park, Avondale, Pilsen, Bridgeport, Bronzeville, Hyde Park, South Shore, Chatham, Beverly and Austin. Enter your ZIP in the booking form and we will confirm coverage for your address."
      },
      {
        question: "My garage door spring broke in the cold. Can it be fixed quickly?",
        answer:
          "Yes — a broken spring is one of the most common winter repairs, and doors that will not open can be booked as Emergency Service in our booking form or by calling (737) 347-0061. Do not keep running the opener against a broken spring; it can damage the motor. Spring replacement involves high tension and is handled by a technician."
      },
      couponFaq,
      bookingFaq("Chicago", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "houston",
    cityName: "Houston",
    serviceSlug: "air-duct-cleaning",
    serviceTitle: "Air Duct Cleaning",
    category: "Air Duct Cleaning",
    title: "Air Duct Cleaning in Houston, TX",
    description:
      "Air duct cleaning in Houston, TX — supply and return ducts, vents and registers cleaned for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: ductImage,
    intro: [
      "In Houston, your air conditioner — and the ductwork that carries its air — runs for most of the year. Every hour it runs, the system pulls household dust, pollen tracked in from outside, pet dander and renovation debris through returns and along duct walls. Over the years that buildup collects where you cannot see it: inside supply runs, return ducts and behind registers.",
      "Home Fix Solution provides air duct cleaning across the same 98 Houston ZIP codes we cover for chimney and dryer vent services, from Downtown and the Heights to the Energy Corridor and Alief. A visit covers your supply vents, return ducts and registers, and finishes with a review of the system — so you know exactly what was cleaned and what condition it is in.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. If you are booking garage door repair in Houston as well, you can request both services and we will coordinate them when we call to confirm."
    ],
    areas: [
      "Downtown Houston",
      "Midtown",
      "Montrose",
      "The Heights",
      "River Oaks",
      "Upper Kirby & Greenway Plaza",
      "Uptown & the Galleria",
      "Memorial",
      "Energy Corridor",
      "Spring Branch",
      "Westchase",
      "Alief",
      "Sharpstown",
      "Gulfton",
      "Greenspoint",
      "Acres Homes",
      "Third Ward",
      "The East End",
      "Near Northside",
      "Garden Oaks & Oak Forest",
      "Meyerland",
      "Texas Medical Center area",
      "West University Place"
    ],
    zipSummary: "98 ZIP codes across Houston",
    problemsHeading: "Signs Your Houston Home's Ducts Need Cleaning",
    problemsIntro:
      "Duct buildup announces itself in everyday ways. Houston homeowners usually call us after noticing one or more of these:",
    problems: [
      {
        title: "Dust That Comes Straight Back",
        text: "If surfaces dust over again within days of cleaning, or you see dust puff from a register when the system starts, the ductwork itself is likely holding a reservoir of dust that housekeeping cannot reach."
      },
      {
        title: "Weak or Uneven Airflow",
        text: "Rooms that never quite cool down while others freeze can point to buildup restricting supply runs or returns. A cleaning visit includes a system review, so airflow problems are looked at as part of the appointment rather than guessed at."
      },
      {
        title: "Musty Odours When the AC Runs",
        text: "Houston humidity is relentless, and ducts running through hot attics sweat and collect damp dust. A stale, musty smell that appears when the air conditioning kicks on is a common reason Houston homeowners schedule a cleaning."
      },
      {
        title: "Visible Buildup at Registers",
        text: "Dark, fuzzy buildup around vent covers and return grilles is the visible edge of what is inside the ducts. If the registers look dirty, the runs behind them almost certainly are too."
      },
      {
        title: "After Renovations or Moving In",
        text: "Remodelling dust, drywall sanding and years of a previous owner's living all end up in ductwork. A cleaning after renovation work — or when you move into a home whose ducts have no known history — resets the system to a known-clean starting point."
      }
    ],
    servicesIntro:
      "A Houston air duct cleaning appointment follows the same scope as our main air duct cleaning service:",
    services: [
      "Supply vent cleaning throughout the home",
      "Return duct cleaning",
      "Register and grille cleaning",
      "System review on completion",
      "Vent sanitizing options — see our Air Vent Sanitizing service",
      "Dryer vent cleaning can be requested on the same visit"
    ],
    localHeading: "Houston Air Runs Almost All Year — So Do Houston Ducts",
    localParagraphs: [
      "Few American cities ask as much of their ductwork as Houston. A cooling season that stretches across most of the calendar means the system moves air — and everything floating in it — through the ducts far more hours per year than in cooler climates. Buildup simply accumulates faster here.",
      "Our Houston duct coverage spans 98 ZIP codes, the deepest single-city coverage in our chimney and duct network, and it is the same coverage we publish for Houston chimney and dryer vent services. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Air Duct Cleaning",
    faqs: [
      {
        question: "Which parts of Houston do you cover for air duct cleaning?",
        answer:
          "We cover 98 Houston ZIP codes, including Downtown, Midtown, Montrose, the Heights, River Oaks, Uptown and the Galleria area, Memorial, the Energy Corridor, Spring Branch, Westchase, Alief, Greenspoint, Third Ward, the East End and West University Place. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "What does an air duct cleaning appointment include?",
        answer:
          "The service covers your supply vents, return ducts and register cleaning, and finishes with a review of the system. When you book, the form asks how many units your home has and what is happening with your ductwork, so the technician arrives knowing your setup. Vent sanitizing and dryer vent cleaning can also be requested."
      },
      {
        question: "Can I save money on air duct cleaning in Houston?",
        answer:
          "Yes. Mention code HFSDUCT10 when you book to save $10 on air duct cleaning service. The offer details are on our coupons page, and the code can be added when you request your appointment."
      },
      bookingFaq("Houston", "Air Duct Cleaning")
    ]
  },
  {
    stateSlug: "colorado",
    stateName: "Colorado",
    stateAbbr: "CO",
    citySlug: "denver",
    cityName: "Denver",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Denver, CO",
    description:
      "Garage door repair in Denver, CO — cold-snapped springs, hail-damaged panels, openers and tracks repaired for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Denver's weather runs a garage door through all four seasons — sometimes in the same week. Freeze-thaw cycles work on springs and hardware all winter, spring cold snaps make tired spring steel brittle, and summer hail season arrives with dents. At a mile high, intense sun and dry air age seals, panels and lubricants the rest of the year.",
      "Home Fix Solution provides garage door repair across 52 Denver ZIP codes, from Downtown and Capitol Hill through Park Hill and Washington Park to Aurora, Lakewood and Westminster. Our technicians inspect the complete system, explain what the weather has done to it, and repair springs, cables, rollers, tracks, panels and openers for homeowners across the metro.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. Doors that are stuck, frozen or off track can be requested as Emergency Service in the booking form."
    ],
    areas: [
      "Downtown & LoDo",
      "Capitol Hill",
      "Lincoln Park",
      "Five Points",
      "City Park",
      "Park Hill",
      "Washington Park",
      "University Park & the DU area",
      "The Highland & LoHi",
      "Berkeley",
      "Montclair & Lowry",
      "Hilltop",
      "Central Park",
      "Green Valley Ranch",
      "Hampden & University Hills",
      "Aurora",
      "Lakewood",
      "Wheat Ridge",
      "Westminster",
      "Thornton & Northglenn",
      "Commerce City",
      "Littleton"
    ],
    zipSummary: "52 ZIP codes across Denver",
    problemsHeading: "Garage Door Problems We Repair in Denver",
    problemsIntro:
      "Altitude, freeze-thaw and hail shape Denver's repair list. These are the problems our technicians handle most in Denver homes:",
    problems: [
      {
        title: "Cold-Snapped Springs",
        text: "Spring steel loses flexibility in deep cold, and Denver's freeze-thaw pattern — a warm afternoon followed by a bitter night — fatigues springs faster than steady cold does. The classic failure is a loud bang on a cold morning and a door that lifts a few inches and stops. Spring replacement is a professional repair because of the tension involved."
      },
      {
        title: "Hail-Damaged Panels",
        text: "Denver sits in hail alley, and spring and summer storms dent and crack door sections. A damaged panel is not just cosmetic: it can unbalance the door, strain the opener and make sections bind in the tracks. We inspect the full system after hail damage and explain whether section repair or replacement is the sensible fix."
      },
      {
        title: "Dry Rollers, Seals & Hardware",
        text: "Mile-high sun and dry air bake bottom seals hard and dry out lubrication, while wind-blown dust works into rollers and tracks. The result is a door that shrieks, shudders and lets weather in at the edges. Fresh seals, rollers and proper lubrication restore quiet, even travel."
      },
      {
        title: "Openers Straining in the Cold",
        text: "On the coldest mornings, thickened lubricant and a heavier-feeling door load the opener hard. An opener that labours, reverses or stops mid-travel in winter is often reporting a door problem rather than dying itself — a proper diagnosis separates the two before you pay for the wrong fix."
      },
      {
        title: "Frozen, Stuck & Off-Track Doors",
        text: "Meltwater refreezes at the threshold and bonds the bottom seal to the concrete, and a door forced against ice can bend sections or jump its tracks. Our emergency repair service covers frozen, stuck and off-track doors across Denver."
      }
    ],
    servicesIntro:
      "Every Denver visit starts with a full-system inspection, with particular attention to cold- and hail-worn parts. Garage door services available in Denver include:",
    services: garageServices,
    localHeading: "Denver Coverage — the Metro, Plus Colorado Springs",
    localParagraphs: [
      "Our Denver coverage spans 52 ZIP codes across the city and its nearest metro neighbours — Aurora, Lakewood, Wheat Ridge, Westminster, Thornton, Commerce City and Littleton among them. Colorado Springs, with 31 covered ZIP codes, is the only other Colorado metro in our garage door network, and Denver homeowners booking with us are covered by the same service standard there.",
      "Most Denver homes use the garage as the main entrance, so a broken door in a cold snap is not something that can wait for the weekend. When you book, your ZIP and address come first, so coverage for your home is confirmed before your appointment slot is set."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      {
        question: "Which parts of Denver do you cover for garage door repair?",
        answer:
          "We cover 52 Denver ZIP codes, including Downtown and LoDo, Capitol Hill, Lincoln Park, Five Points, City Park, Park Hill, Washington Park, University Park, the Highland, Berkeley, Lowry, Central Park, Green Valley Ranch, Aurora, Lakewood, Wheat Ridge, Westminster, Thornton, Commerce City and Littleton. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "Why do garage door springs break more often in Denver winters?",
        answer:
          "Cold makes spring steel brittle, and Denver's freeze-thaw swings fatigue the metal further with every cycle. A spring that survived autumn can snap on the first bitter morning. If your door suddenly feels far too heavy or will not lift, stop running the opener and book a repair — spring work involves high tension and is handled by a technician."
      },
      couponFaq,
      bookingFaq("Denver", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "georgia",
    stateName: "Georgia",
    stateAbbr: "GA",
    citySlug: "atlanta",
    cityName: "Atlanta",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Atlanta, GA",
    description:
      "Garage door repair in Atlanta, GA — broken springs, storm-damaged panels, openers, cables and tracks repaired for homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Atlanta's garage doors work in Southern humidity and under a canopy of tall trees — a combination that rusts springs and cables, swells and strains hardware, and drops limbs on panels during the region's frequent thunderstorms. Add the heavy daily use of the suburban ring, where the garage is the main entrance for most homes, and wear arrives on a predictable schedule.",
      "Home Fix Solution provides garage door repair across 45 Atlanta ZIP codes, from Downtown and Midtown through Buckhead and Virginia-Highland to Sandy Springs, Dunwoody and East Point. Our technicians inspect the whole system — springs, cables, rollers, tracks, panels, opener and safety sensors — explain your options in plain language, and repair what is needed.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. Stuck, off-track and storm-damaged doors can be requested as Emergency Service in the booking form."
    ],
    areas: [
      "Downtown Atlanta",
      "Midtown",
      "Buckhead",
      "Virginia-Highland & Morningside",
      "Inman Park & Edgewood",
      "Grant Park",
      "Old Fourth Ward",
      "West Midtown",
      "Vine City",
      "West End & Adair Park",
      "East Atlanta",
      "Kirkwood",
      "Cascade Heights",
      "Druid Hills",
      "Brookhaven",
      "Sandy Springs",
      "Dunwoody",
      "Chamblee & Doraville",
      "Vinings",
      "East Point & College Park"
    ],
    zipSummary: "45 ZIP codes across Atlanta",
    problemsHeading: "Garage Door Problems We Repair in Atlanta",
    problemsIntro:
      "Humidity, storms and heavy daily use write Atlanta's repair list. These are the problems our technicians are called to diagnose most often in Atlanta homes:",
    problems: [
      {
        title: "Broken Springs",
        text: "Springs lift most of the door's weight on every cycle, and Atlanta households cycle their doors hard — the garage is the front door in most of the metro. A snapped spring leaves the door feeling impossibly heavy or stops it a few inches off the ground. Because springs are under high tension, replacement is a professional job, not a DIY one."
      },
      {
        title: "Storm-Damaged Panels",
        text: "Atlanta thunderstorms bring straight-line winds and falling limbs, and a mature tree canopy hangs over much of the city's housing stock. Dented or racked sections can unbalance the door and strain the opener, so storm damage is assessed together with the tracks, springs and balance — not just the visible dent."
      },
      {
        title: "Opener & Sensor Failures",
        text: "Humidity and lightning-season power surges are hard on opener motors, logic boards and photo-eye sensors. Doors that reverse for no reason, ignore remotes or stop mid-travel usually have a diagnosable electrical or sensor fault — not necessarily a dead opener."
      },
      {
        title: "Rusted Cables & Worn Rollers",
        text: "Year-round humidity rusts cables strand by strand and corrodes hinges and rollers. Frayed cables and worn rollers make doors crooked, noisy and jerky, and they overload the springs and opener around them. Replacing worn hardware early is the cheapest repair there is."
      },
      {
        title: "Stuck & Off-Track Doors",
        text: "A door off its tracks or stuck halfway is a security and safety problem for any household that parks inside. Our emergency repair service covers stuck, off-track and suddenly failed doors across Atlanta."
      }
    ],
    servicesIntro:
      "Every Atlanta appointment begins with a complete inspection of the door system, so the repair fixes the cause — not just the symptom. Garage door services available in Atlanta include:",
    services: garageServices,
    localHeading: "Atlanta's Suburban Ring Is Garage Country",
    localParagraphs: [
      "Atlanta's 45 covered ZIP codes run from the intown neighbourhoods — Midtown, Virginia-Highland, Inman Park, Grant Park — out through Buckhead to the suburban ring of Sandy Springs, Dunwoody, Brookhaven, Chamblee and Vinings. That ring is single-family, garage-first housing, which is exactly why this page exists: the failure patterns here are specific, and so is the service.",
      "Georgia coverage in our garage network spans 27 cities, most of them Atlanta suburbs, and Atlanta is its deepest city. When you book, we ask for your ZIP and address first, confirm coverage for your home, and set your appointment slot when we call you back."
    ],
    reviewService: "Garage Door Opener Installation",
    faqs: [
      {
        question: "Which parts of Atlanta do you cover for garage door repair?",
        answer:
          "We cover 45 Atlanta ZIP codes, including Downtown, Midtown, Buckhead, Virginia-Highland, Morningside, Inman Park, Grant Park, Old Fourth Ward, West Midtown, West End, East Atlanta, Kirkwood, Cascade Heights, Druid Hills, Brookhaven, Sandy Springs, Dunwoody, Chamblee, Doraville, Vinings, East Point and College Park. Enter your ZIP in the booking form and we will confirm coverage for your address."
      },
      {
        question: "A storm dented my garage door panel. Is it worth repairing?",
        answer:
          "Usually it is worth having it inspected. A technician can check whether the damaged section has thrown the door out of balance or begun to bind in the tracks, and explain whether section repair or replacement is the right fix. Damage that looks cosmetic can strain the opener if it is left to run crooked."
      },
      couponFaq,
      bookingFaq("Atlanta", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "florida",
    stateName: "Florida",
    stateAbbr: "FL",
    citySlug: "miami",
    cityName: "Miami",
    serviceSlug: "air-duct-cleaning",
    serviceTitle: "Air Duct Cleaning",
    category: "Air Duct Cleaning",
    title: "Air Duct Cleaning in Miami, FL",
    description:
      "Air duct cleaning in Miami, FL — supply and return ducts, vents and registers cleaned for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: ductImage,
    intro: [
      "In Miami the air conditioner is not a seasonal appliance — it runs nearly all year, and the ductwork that carries its air runs with it. Every hour the system runs, it moves household dust, outdoor particles carried in on the coastal air, pet dander and everyday debris through returns and along duct walls. Over the years that buildup collects where you cannot see it: inside supply runs, return ducts and behind registers.",
      "Home Fix Solution provides air duct cleaning across 63 Miami ZIP codes, from Miami Beach and Brickell to Coral Gables, Doral and Kendall — the same verified coverage we publish for Miami chimney and dryer vent services. A visit covers your supply vents, return ducts and registers, and finishes with a review of the system, so you know exactly what was cleaned and what condition it was left in.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, the form asks how many units your home has and what is happening with your ductwork, so the visit is planned around your setup."
    ],
    areas: [
      "Miami Beach",
      "Downtown & Brickell",
      "Coral Gables",
      "Coconut Grove",
      "Little Havana",
      "Wynwood & the Design District",
      "Little Haiti",
      "Doral",
      "Fontainebleau",
      "Westchester",
      "South Miami",
      "Kendall",
      "The Hammocks & Country Walk",
      "North Miami",
      "Aventura"
    ],
    zipSummary: "63 ZIP codes across Miami",
    problemsHeading: "Signs Your Miami Home's Ducts Need Cleaning",
    problemsIntro:
      "Duct buildup announces itself in everyday ways. Miami homeowners usually call us after noticing one or more of these:",
    problems: [
      {
        title: "Dust That Comes Straight Back",
        text: "If surfaces dust over again within days of cleaning, or you see dust puff from a register when the system starts, the ductwork itself is likely holding a reservoir of dust that housekeeping cannot reach."
      },
      {
        title: "Musty Odours When the AC Runs",
        text: "Miami humidity is relentless, and ductwork running through hot attics and wall cavities collects damp dust over time. A stale, musty smell that appears when the air conditioning kicks on — and fades when it stops — is one of the most common reasons Miami homeowners schedule a cleaning."
      },
      {
        title: "Weak or Uneven Airflow",
        text: "Rooms that never quite cool down while others feel fine can point to buildup restricting supply runs or returns. A cleaning visit includes a system review, so airflow problems are looked at as part of the appointment rather than guessed at."
      },
      {
        title: "Visible Buildup at Registers",
        text: "Dark, fuzzy buildup around vent covers and return grilles is the visible edge of what is inside the ducts. In a coastal city, registers also collect the fine grit the sea air carries in. If the registers look dirty, the runs behind them almost certainly are too."
      },
      {
        title: "After Renovations or Moving In",
        text: "Remodelling dust, drywall sanding and years of a previous occupant's living all end up in ductwork. A cleaning after renovation work — or when you move into a home whose ducts have no known history — resets the system to a known-clean starting point."
      }
    ],
    servicesIntro:
      "A Miami air duct cleaning appointment follows the same scope as our main air duct cleaning service:",
    services: ductServices,
    localHeading: "Year-Round AC Means Year-Round Ductwork",
    localParagraphs: [
      "Few American cities ask as much of their ductwork as Miami. A cooling season that stretches across nearly the whole calendar means the system moves air — and everything floating in it — through the ducts far more hours per year than in seasonal climates. Buildup simply accumulates faster here, and there is no off-season when the system rests.",
      "Our Miami duct coverage spans 63 ZIP codes across the city and its western suburbs — Miami Beach, Brickell, Coral Gables, Coconut Grove, Doral, Kendall and beyond. It is the same coverage we publish for Miami chimney and dryer vent services. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Air Duct Cleaning",
    faqs: [
      {
        question: "Which parts of Miami do you cover for air duct cleaning?",
        answer:
          "We cover 63 Miami ZIP codes, including Miami Beach, Downtown and Brickell, Coral Gables, Coconut Grove, Little Havana, Wynwood, Doral, Westchester, South Miami, Kendall, North Miami and Aventura. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "What does an air duct cleaning appointment include?",
        answer:
          "The service covers your supply vents, return ducts and register cleaning, and finishes with a review of the system. When you book, the form asks how many units your home has and what is happening with your ductwork, so the technician arrives knowing your setup. Vent sanitizing and dryer vent cleaning can also be requested."
      },
      ductCouponFaq("Miami"),
      bookingFaq("Miami", "Air Duct Cleaning")
    ]
  },
  {
    stateSlug: "north-carolina",
    stateName: "North Carolina",
    stateAbbr: "NC",
    citySlug: "charlotte",
    cityName: "Charlotte",
    serviceSlug: "air-duct-cleaning",
    serviceTitle: "Air Duct Cleaning",
    category: "Air Duct Cleaning",
    title: "Air Duct Cleaning in Charlotte, NC",
    description:
      "Air duct cleaning in Charlotte, NC — supply and return ducts, vents and registers cleaned for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: ductImage,
    intro: [
      "Charlotte homes run their heating and cooling hard in both directions — humid summers push the air conditioning for months, and winter heating keeps the same ductwork working through the cold. Every hour the system runs, in either mode, it pulls household dust, spring pollen tracked in from outside, pet dander and everyday debris through returns and along duct walls, where it builds up out of sight.",
      "Home Fix Solution provides air duct cleaning across 33 Charlotte ZIP codes, from Uptown and Dilworth through Plaza Midwood and University City to Steele Creek and Ballantyne — the same verified coverage we publish for Charlotte chimney and dryer vent services. A visit covers your supply vents, return ducts and registers, and finishes with a review of the system.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. Charlotte homeowners can also book our local garage door repair and chimney cleaning pages — all three services cover the same Charlotte neighbourhoods."
    ],
    areas: [
      "Uptown Charlotte",
      "Dilworth & South End",
      "Plaza Midwood",
      "NoDa",
      "Elizabeth & Chantilly",
      "Myers Park & Eastover",
      "Cotswold",
      "East Charlotte & Hickory Grove",
      "University City & the UNC Charlotte area",
      "Hidden Valley & Derita",
      "Steele Creek",
      "Ballantyne",
      "South Charlotte & Quail Hollow",
      "Providence & Carmel",
      "Mint Hill",
      "West Charlotte",
      "Mountain Island & Paw Creek"
    ],
    zipSummary: "33 ZIP codes across Charlotte",
    problemsHeading: "Signs Your Charlotte Home's Ducts Need Cleaning",
    problemsIntro:
      "Duct buildup announces itself in everyday ways. Charlotte homeowners usually call us after noticing one or more of these:",
    problems: [
      {
        title: "Dust That Comes Straight Back",
        text: "If surfaces dust over again within days of cleaning, or you see dust puff from a register when the system starts, the ductwork itself is likely holding a reservoir of dust that housekeeping cannot reach."
      },
      {
        title: "Uneven Temperatures Between Floors",
        text: "Many Charlotte homes are two-storey builds where the upstairs runs warm in summer and chilly in winter while the ground floor stays comfortable. Buildup restricting supply runs or returns can be part of that picture, and a cleaning visit includes a system review so airflow is looked at properly."
      },
      {
        title: "Musty Odours When the System Runs",
        text: "Charlotte's humid summers mean ducts — especially runs through crawl spaces and attics — collect damp dust over time. A stale, musty smell that appears when the heating or cooling kicks on is a common reason local homeowners schedule a cleaning."
      },
      {
        title: "Visible Buildup at Registers",
        text: "Dark, fuzzy buildup around vent covers and return grilles is the visible edge of what is inside the ducts. Charlotte's heavy spring pollen season adds its share — if the registers look dirty, the runs behind them almost certainly are too."
      },
      {
        title: "After Renovations or Moving In",
        text: "Remodelling dust, drywall sanding and years of a previous owner's living all end up in ductwork. A cleaning after renovation work — or when you move into a home whose ducts have no known history — resets the system to a known-clean starting point."
      }
    ],
    servicesIntro:
      "A Charlotte air duct cleaning appointment follows the same scope as our main air duct cleaning service:",
    services: ductServices,
    localHeading: "One Charlotte Cluster: Ducts, Chimney and Garage",
    localParagraphs: [
      "Charlotte is one of the deepest local markets in our network: the same 33 ZIP codes are verified for air duct cleaning, chimney cleaning and dryer vent services, and our dedicated Charlotte garage door repair page covers the city as well. Homeowners here can book all of them from local pages, with local FAQs and the same booking standard.",
      "Charlotte's housing stock mixes older intown homes in Dilworth, Plaza Midwood and NoDa with newer two-storey builds across Steele Creek, Ballantyne and University City — different ages of ductwork, the same steady accumulation of dust and debris inside it. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Air Duct Cleaning",
    faqs: [
      {
        question: "Which parts of Charlotte do you cover for air duct cleaning?",
        answer:
          "We cover 33 Charlotte ZIP codes, including Uptown, Dilworth, South End, Plaza Midwood, NoDa, Elizabeth, Myers Park, Cotswold, East Charlotte, University City, Steele Creek, Ballantyne, South Charlotte, Mint Hill and West Charlotte. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "What does an air duct cleaning appointment include?",
        answer:
          "The service covers your supply vents, return ducts and register cleaning, and finishes with a review of the system. When you book, the form asks how many units your home has and what is happening with your ductwork, so the technician arrives knowing your setup. Vent sanitizing and dryer vent cleaning can also be requested."
      },
      ductCouponFaq("Charlotte"),
      bookingFaq("Charlotte", "Air Duct Cleaning")
    ]
  },
  {
    stateSlug: "north-carolina",
    stateName: "North Carolina",
    stateAbbr: "NC",
    citySlug: "charlotte",
    cityName: "Charlotte",
    serviceSlug: "chimney-cleaning",
    serviceTitle: "Chimney Cleaning",
    category: "Chimney Cleaning",
    title: "Chimney Cleaning in Charlotte, NC",
    description:
      "Chimney cleaning in Charlotte, NC — sweeping, soot and creosote removal and fireplace care for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: chimneyImage,
    intro: [
      "Charlotte's heating season is long enough to matter: from the first cold nights of autumn through the last frosts of spring, fireplaces and wood stoves across the city are in regular use. Every fire leaves soot and creosote behind in the flue, and that buildup grows quietly, season after season, until it affects how the fireplace draws — and how cleanly it burns.",
      "Home Fix Solution provides chimney cleaning across 33 Charlotte ZIP codes, from Uptown and Dilworth through Plaza Midwood and University City to Steele Creek and Ballantyne — the same verified coverage we publish for Charlotte air duct and dryer vent services. A visit covers sweeping of the flue, soot and creosote removal, firebox care and draft observations, and finishes with clear notes on the condition of your chimney.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, the form asks when your chimney was last swept, so the visit is planned around your fireplace's history."
    ],
    areas: [
      "Uptown Charlotte",
      "Dilworth & South End",
      "Plaza Midwood",
      "NoDa",
      "Elizabeth & Chantilly",
      "Myers Park & Eastover",
      "Cotswold",
      "East Charlotte & Hickory Grove",
      "University City & the UNC Charlotte area",
      "Hidden Valley & Derita",
      "Steele Creek",
      "Ballantyne",
      "South Charlotte & Quail Hollow",
      "Providence & Carmel",
      "Mint Hill",
      "West Charlotte",
      "Mountain Island & Paw Creek"
    ],
    zipSummary: "33 ZIP codes across Charlotte",
    problemsHeading: "Chimney Problems We Handle in Charlotte",
    problemsIntro:
      "A working fireplace asks for a clean, clear flue. These are the chimney issues Charlotte homeowners call us about most:",
    problems: [
      {
        title: "Creosote & Soot Buildup",
        text: "Every wood fire deposits soot and creosote inside the flue, and regular heating-season use builds it up layer by layer. Sweeping removes that buildup so the fireplace draws properly and burns the way it should — it is the core of the service, and the reason a chimney that has not been swept in years needs attention before heavy use."
      },
      {
        title: "Smoky Fireplaces & Poor Draft",
        text: "Smoke that spills into the room instead of rising, fires that are hard to light, or a fireplace that only draws once the house warms up all point to a flue that needs cleaning or a draft problem that needs looking at. A cleaning visit includes draft observations, so you hear what the technician found."
      },
      {
        title: "Blockages & Debris",
        text: "Leaves, twigs, animal nests and fallen debris can partially block a flue — especially on chimneys without a sound cap. A blocked flue shows up as smoke problems and strange odours in warmer months, and it is cleared as part of a proper sweep."
      },
      {
        title: "Caps, Crowns & Moisture",
        text: "Charlotte's rain finds its way into chimneys with cracked crowns or missing caps, staining fireboxes and rusting dampers. A cleaning visit includes cap checks and moisture observations, so water entry is spotted while it is still a small fix."
      },
      {
        title: "Firebox Wear",
        text: "The firebox itself takes the heat of every fire: mortar joints crack and panels wear over years of use. Firebox care is part of the service, and the technician's notes flag anything that needs repair attention before the next season."
      }
    ],
    servicesIntro:
      "A Charlotte chimney cleaning appointment follows the same scope as our main chimney cleaning service:",
    services: chimneyServices,
    localHeading: "Heating Season in Charlotte Starts With a Clean Flue",
    localParagraphs: [
      "Charlotte homeowners tend to book chimney cleaning in two waves: before the heating season, and after the first smoky fire of autumn reminds them the flue was never swept. Booking ahead of the season is the calmer path — the form asks when your chimney was last swept, and a chimney with no known history is exactly the one that should be cleaned before regular fires begin.",
      "Charlotte is one of the deepest local markets in our network: the same 33 ZIP codes are verified for chimney cleaning, air duct cleaning and dryer vent services, and our dedicated Charlotte garage door repair page covers the city as well. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Chimney Cleaning",
    faqs: [
      {
        question: "Which parts of Charlotte do you cover for chimney cleaning?",
        answer:
          "We cover 33 Charlotte ZIP codes, including Uptown, Dilworth, South End, Plaza Midwood, NoDa, Elizabeth, Myers Park, Cotswold, East Charlotte, University City, Steele Creek, Ballantyne, South Charlotte, Mint Hill and West Charlotte. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "How often should a Charlotte chimney be swept?",
        answer:
          "If you use your fireplace regularly through the heating season, most homeowners schedule a sweep once a year, ideally before the season starts. If the fireplace is used only occasionally — or you have just moved into a home whose chimney history you do not know — a cleaning and inspection is the sensible starting point before regular use."
      },
      chimneyCouponFaq("Charlotte"),
      bookingFaq("Charlotte", "Chimney Cleaning")
    ]
  },
  {
    stateSlug: "tennessee",
    stateName: "Tennessee",
    stateAbbr: "TN",
    citySlug: "memphis",
    cityName: "Memphis",
    serviceSlug: "chimney-cleaning",
    serviceTitle: "Chimney Cleaning",
    category: "Chimney Cleaning",
    title: "Chimney Cleaning in Memphis, TN",
    description:
      "Chimney cleaning in Memphis, TN — sweeping, soot and creosote removal and fireplace care for local homeowners, including older homes. Call (737) 347-0061.",
    heroImage: chimneyImage,
    intro: [
      "Memphis has some of the oldest housing stock in our network — Midtown bungalows, East Memphis ranches and generations of homes where the fireplace or wood stove is a real part of how the house is heated through a Tennessee winter. Older chimneys work hard, and many of them have no recent service history: flues carry years of soot and creosote, firebox mortar has weathered decades of fires, and caps have come and gone.",
      "Home Fix Solution provides chimney cleaning across 31 Memphis ZIP codes, from Downtown and Midtown through Whitehaven and Hickory Hill to Germantown and Bartlett — verified coverage from our chimney and duct network. A visit covers sweeping of the flue, soot and creosote removal, firebox care and draft observations, and finishes with clear notes on the condition of your chimney.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, the form asks when your chimney was last swept — for many Memphis homes the honest answer is 'never, or not that we know of', and that is a perfectly good reason to book."
    ],
    areas: [
      "Downtown Memphis",
      "Midtown & Cooper-Young",
      "South Memphis",
      "North Memphis & Frayser",
      "Whitehaven",
      "The University of Memphis area",
      "East Memphis",
      "Colonial Acres & River Oaks",
      "Highland Heights",
      "Hickory Hill",
      "Raleigh",
      "Bartlett",
      "Germantown",
      "Southwind"
    ],
    zipSummary: "31 ZIP codes across Memphis",
    problemsHeading: "Chimney Problems We Handle in Memphis",
    problemsIntro:
      "Older housing stock and real wood heating give Memphis its own chimney profile. These are the issues our technicians are called about most in Memphis homes:",
    problems: [
      {
        title: "Creosote Buildup in Older Flues",
        text: "Homes that heat with wood — or burn regularly all winter — deposit soot and creosote in the flue with every fire, and older Memphis flues may carry years of it. Sweeping removes that buildup so the fireplace draws properly, and it is the essential first step for any chimney whose service history is unknown."
      },
      {
        title: "Ageing Fireboxes & Mortar",
        text: "The firebox takes the direct heat of every fire, and in older homes the mortar joints and firebrick have weathered decades of heating seasons. Firebox care is part of the service, and the technician's notes flag cracked joints or worn panels that need repair attention."
      },
      {
        title: "Smoky Rooms & Poor Draft",
        text: "Smoke spilling into the room, fires that struggle to light, or a fireplace that smokes until the flue warms up all point to buildup, a partial blockage or a draft problem. A cleaning visit includes draft observations, so the cause is looked at rather than guessed at."
      },
      {
        title: "Blockages, Nests & Debris",
        text: "Chimneys without a sound cap collect leaves, twigs and animal nests — a common find in older Memphis homes with tall, tree-covered lots. A blocked flue announces itself through smoke problems and off-season odours, and it is cleared as part of a proper sweep."
      },
      {
        title: "Moisture, Caps & Crowns",
        text: "Memphis rain enters through cracked crowns and missing caps, staining fireboxes, rusting dampers and damaging mortar over time. Cap checks and moisture observations are part of the visit, so water entry is caught while it is still a small fix."
      }
    ],
    servicesIntro:
      "A Memphis chimney cleaning appointment follows the same scope as our main chimney cleaning service:",
    services: chimneyServices,
    localHeading: "Memphis: the Deepest Chimney-Only Market in Our Network",
    localParagraphs: [
      "Memphis is unusual in our coverage: it is the deepest city that exists only in our chimney and duct network — 31 verified ZIP codes for chimney cleaning, air duct cleaning and dryer vent services. That coverage exists because the demand is real: cold winters, older homes and genuine wood heating make chimney care a working necessity here, not a cosmetic extra.",
      "Tennessee coverage in our chimney and duct network also includes Chattanooga, Knoxville and the Nashville area, and Memphis is its deepest western market. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Chimney Cleaning",
    faqs: [
      {
        question: "Which parts of Memphis do you cover for chimney cleaning?",
        answer:
          "We cover 31 Memphis ZIP codes, including Downtown, Midtown and Cooper-Young, South Memphis, North Memphis and Frayser, Whitehaven, the University of Memphis area, East Memphis, Colonial Acres, Highland Heights, Hickory Hill, Raleigh, Bartlett, Germantown and Southwind. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "My Memphis home is older and the chimney has not been swept in years. Where do we start?",
        answer:
          "With a cleaning and a proper look at the system. The visit covers sweeping of the flue, soot and creosote removal, firebox care and draft observations, and you receive clear notes on the chimney's condition — including anything, such as worn firebox mortar or a missing cap, that deserves repair attention before regular fires."
      },
      chimneyCouponFaq("Memphis"),
      bookingFaq("Memphis", "Chimney Cleaning")
    ]
  },
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "dallas",
    cityName: "Dallas",
    serviceSlug: "dryer-vent-cleaning",
    serviceTitle: "Dryer Vent Cleaning",
    category: "Air Duct Cleaning",
    title: "Dryer Vent Cleaning in Dallas, TX",
    description:
      "Dryer vent cleaning in Dallas, TX — lint cleared from the full vent run and exterior hood for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: dryerImage,
    intro: [
      "A dryer vent is easy to forget — it is hidden behind the machine and exits somewhere on a wall or roof — but it works on every load. Each cycle pushes hot, damp air and fine lint through the vent run, and lint that escapes the filter collects along the walls of that run, load after load. The first signs are ordinary: loads that need a second cycle, a laundry room that runs hot, lint gathering around the exterior hood.",
      "Home Fix Solution provides dryer vent cleaning across 54 Dallas ZIP codes, from Downtown and Uptown through Lakewood and Lake Highlands to Oak Cliff and Pleasant Grove — the same verified Dallas coverage we publish for air duct cleaning. A visit clears the full vent run and the exterior hood, and finishes with an airflow review so you can feel the difference at the dryer.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, the form asks how your dryer is behaving, so the visit is planned around the symptoms you have noticed."
    ],
    areas: [
      "Downtown Dallas",
      "Uptown",
      "Deep Ellum",
      "Highland Park",
      "University Park",
      "Lower Greenville & the M Streets",
      "Lakewood",
      "White Rock & Forest Hills",
      "Lake Highlands",
      "Preston Hollow",
      "North Dallas",
      "Oak Cliff & Bishop Arts",
      "West Dallas",
      "South Dallas",
      "Red Bird",
      "Pleasant Grove"
    ],
    zipSummary: "54 ZIP codes across Dallas",
    problemsHeading: "Signs Your Dallas Dryer Vent Needs Cleaning",
    problemsIntro:
      "A restricted dryer vent announces itself through the laundry first. Dallas homeowners usually call us after noticing one or more of these:",
    problems: [
      {
        title: "Clothes Take Too Long to Dry",
        text: "The classic sign. If loads that used to dry in one cycle now need two — especially heavy loads like towels and bedding — the vent run is the first place to look. Hot, damp air that cannot escape keeps clothes wet and makes the dryer work far longer than it should."
      },
      {
        title: "The Dryer & Laundry Room Run Hot",
        text: "A dryer that is hot to the touch, clothes that come out unusually hot, or a laundry room that heats up and feels humid during a cycle all point to air that is not exhausting properly. The heat has to go somewhere, and a restricted vent keeps it in the room."
      },
      {
        title: "Lint Where It Should Not Be",
        text: "Lint collecting behind the dryer, around the exterior vent hood, or a hood flap that barely opens when the dryer runs are visible signs the run is carrying more lint than it should. The lint you can see at the ends usually means there is more along the run between them."
      },
      {
        title: "Long Vent Runs in Newer Homes",
        text: "Many newer Dallas homes vent the dryer through the roof or across long runs to an outside wall — more distance means more places for lint to settle and more airflow lost along the way. Long runs benefit most from a full-line clearing rather than a quick clean at the dryer end."
      },
      {
        title: "The Vent Has Never Been Cleaned",
        text: "Dryer vents are out of sight, and many homes — especially purchases and rentals with no maintenance history — have simply never had the run cleaned. If you do not know when it was last done, a cleaning resets it to a known condition, and the airflow review confirms the result."
      }
    ],
    servicesIntro:
      "A Dallas dryer vent cleaning appointment follows the same scope as our main dryer vent cleaning service:",
    services: dryerServices,
    localHeading: "Dallas Homes, Dallas Vent Runs — and a Same-Visit Option",
    localParagraphs: [
      "Dallas coverage for dryer vent cleaning spans 54 ZIP codes and matches our Dallas air duct coverage exactly, which makes the same-visit combination easy: many homeowners book dryer vent cleaning together with air duct cleaning, and both can be requested in a single booking. Our Dallas garage door repair page covers the wider Dallas–Fort Worth metro for homeowners who need that service too.",
      "When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed. If your dryer is showing the classic signs — long cycles, excess heat, visible lint — mention them in the form's dryer question so the technician arrives knowing what to expect."
    ],
    reviewService: "Dryer Vent Cleaning",
    faqs: [
      {
        question: "Which parts of Dallas do you cover for dryer vent cleaning?",
        answer:
          "We cover 54 Dallas ZIP codes, including Downtown, Uptown, Deep Ellum, Highland Park, University Park, Lower Greenville, Lakewood, White Rock, Lake Highlands, Preston Hollow, North Dallas, Oak Cliff, West Dallas, South Dallas, Red Bird and Pleasant Grove. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "How often should a dryer vent be cleaned?",
        answer:
          "It depends on how much laundry the home does and how long the vent run is. Clear signs it is due: loads needing a second cycle, the dryer or laundry room running hot, or visible lint at the exterior hood. Many homeowners schedule a cleaning about once a year, and any vent with no known cleaning history is worth doing now."
      },
      {
        question: "Can I book air duct cleaning on the same visit?",
        answer:
          "Yes. Dryer vent cleaning and air duct cleaning share the same Dallas coverage, and both can be requested when you book — mention the duct cleaning in your request and we will coordinate the two when we call to confirm your appointment."
      },
      bookingFaq("Dallas", "Dryer Vent Cleaning")
    ]
  },
  {
    stateSlug: "new-york",
    stateName: "New York",
    stateAbbr: "NY",
    citySlug: "brooklyn",
    cityName: "Brooklyn",
    serviceSlug: "chimney-cleaning",
    serviceTitle: "Chimney Cleaning",
    category: "Chimney Cleaning",
    title: "Chimney Cleaning in Brooklyn, NY",
    description:
      "Chimney cleaning in Brooklyn, NY — sweeping, soot and creosote removal and fireplace care for brownstones and family homes. Call (737) 347-0061.",
    heroImage: chimneyImage,
    intro: [
      "Brooklyn is a borough of working fireplaces. Brownstones in Park Slope and Brooklyn Heights, brick rowhouses in Bay Ridge and Bensonhurst, and family homes across Flatbush and Midwood all carry chimneys that were built to be used — and in a New York winter, they are. But a chimney that burns regularly collects soot and creosote in the flue with every fire, and many Brooklyn flues have no recent service history at all.",
      "Home Fix Solution provides chimney cleaning across 44 Brooklyn ZIP codes, from Brooklyn Heights and Park Slope through Bay Ridge and Bensonhurst to Flatbush, Sheepshead Bay and Canarsie — verified coverage from our chimney and duct network. A visit covers sweeping of the flue, soot and creosote removal, firebox care and draft observations, and finishes with clear notes on the condition of your chimney.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, the form asks when your chimney was last swept — for many Brooklyn homes the honest answer is 'never, or not that we know of', and that is a perfectly good reason to book."
    ],
    areas: [
      "Brooklyn Heights & Downtown Brooklyn",
      "Park Slope",
      "Williamsburg",
      "Greenpoint",
      "Carroll Gardens & Red Hook",
      "Fort Greene & Clinton Hill",
      "Prospect Heights & Crown Heights",
      "Bedford-Stuyvesant",
      "Bushwick",
      "Bay Ridge",
      "Dyker Heights",
      "Bensonhurst",
      "Borough Park",
      "Sunset Park",
      "Windsor Terrace & Kensington",
      "Flatbush & Prospect Lefferts Gardens",
      "Midwood",
      "Sheepshead Bay",
      "Gravesend & Bath Beach",
      "Coney Island & Brighton Beach",
      "Canarsie",
      "East New York"
    ],
    zipSummary: "44 ZIP codes across Brooklyn",
    problemsHeading: "Chimney Problems We Handle in Brooklyn",
    problemsIntro:
      "Brownstones, brick rowhouses and older family homes give Brooklyn its own chimney profile. These are the issues our technicians are called about most in Brooklyn homes:",
    problems: [
      {
        title: "Creosote Buildup in Older Flues",
        text: "Homes that burn wood regularly deposit soot and creosote in the flue with every fire, and Brooklyn's older flues — some serving fireplaces for a century — may carry years of it. Sweeping removes that buildup so the fireplace draws properly, and it is the essential first step for any chimney whose service history is unknown."
      },
      {
        title: "Ageing Fireboxes & Mortar",
        text: "The firebox takes the direct heat of every fire, and in Brooklyn's brownstones and rowhouses the mortar joints and firebrick have weathered decades of heating seasons. Firebox care is part of the service, and the technician's notes flag cracked joints or worn panels that need repair attention."
      },
      {
        title: "Smoky Rooms & Poor Draft",
        text: "Smoke spilling into the room, fires that struggle to light, or a fireplace that smokes until the flue warms up all point to buildup, a partial blockage or a draft problem. Tall neighbouring buildings and shared party walls can complicate the draw, so a cleaning visit includes draft observations to look at the cause rather than guess at it."
      },
      {
        title: "Blockages, Nests & Debris",
        text: "Chimneys without a sound cap collect leaves, twigs and animal nests — a common find in Brooklyn, where street trees and rooftop pigeons are part of the neighbourhood. A blocked flue announces itself through smoke problems and off-season odours, and it is cleared as part of a proper sweep."
      },
      {
        title: "Moisture, Caps & Crowns",
        text: "Northeast winters and freeze-thaw cycles work on crowns and mortar, and rain enters through cracked crowns and missing caps, staining fireboxes, rusting dampers and damaging mortar over time. Cap checks and moisture observations are part of the visit, so water entry is caught while it is still a small fix."
      }
    ],
    servicesIntro:
      "A Brooklyn chimney cleaning appointment follows the same scope as our main chimney cleaning service:",
    services: chimneyServices,
    localHeading: "Brooklyn: the Homeowner-Aligned New York Entry Point",
    localParagraphs: [
      "New York City's five boroughs are dominated by apartments, co-ops and rentals, which is why Brooklyn — with its brownstones, rowhouses and single-family homes — is the borough where chimney cleaning is genuinely a homeowner service. Fireplaces here are not decorative: in Park Slope, Brooklyn Heights, Bay Ridge and Bensonhurst, a working fireplace is part of how the home heats through winter.",
      "Our Brooklyn coverage spans 44 ZIP codes, the deepest single-borough footprint in our chimney and duct network, and it is the same coverage we publish for Brooklyn garage door repair. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Chimney Cleaning",
    faqs: [
      {
        question: "Which parts of Brooklyn do you cover for chimney cleaning?",
        answer:
          "We cover 44 Brooklyn ZIP codes, including Brooklyn Heights and Downtown Brooklyn, Park Slope, Williamsburg, Greenpoint, Carroll Gardens, Fort Greene, Crown Heights, Bedford-Stuyvesant, Bay Ridge, Bensonhurst, Borough Park, Sunset Park, Flatbush, Midwood, Sheepshead Bay, Gravesend, Coney Island, Canarsie and East New York. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "My Brooklyn brownstone has a fireplace that has not been swept in years. Where do we start?",
        answer:
          "With a cleaning and a proper look at the system. The visit covers sweeping of the flue, soot and creosote removal, firebox care and draft observations, and you receive clear notes on the chimney's condition — including anything, such as worn firebox mortar or a missing cap, that deserves repair attention before regular fires."
      },
      chimneyCouponFaq("Brooklyn"),
      bookingFaq("Brooklyn", "Chimney Cleaning")
    ]
  },
  {
    stateSlug: "florida",
    stateName: "Florida",
    stateAbbr: "FL",
    citySlug: "orlando",
    cityName: "Orlando",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Orlando, FL",
    description:
      "Garage door repair in Orlando, FL — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "In most Orlando homes the garage door works harder than any other part of the house — it opens and closes several times a day, in Central Florida heat and humidity that quietly wear on every spring, cable and circuit board in the system. Afternoon storms add their own strain: wind-blown rain, power surges and debris that find the weakest point in the door.",
      "Home Fix Solution provides garage door repair across 32 Orlando ZIP codes, from Downtown and College Park out through Dr. Phillips and MetroWest to Lake Nona and Avalon Park. Our technicians diagnose the actual failure — springs, cables, rollers, tracks, panels or the opener — explain your options clearly, and repair the system so it runs safely and evenly again.",
      "Whether your door is stuck shut, hanging crooked, grinding through every cycle or simply refusing to respond to the opener, you can book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown Orlando",
      "Lake Eola & Thornton Park",
      "College Park",
      "Ivanhoe Village",
      "Delaney Park",
      "Conway & Belle Isle",
      "Azalea Park",
      "Pine Hills",
      "Rosemont",
      "Lockhart",
      "MetroWest",
      "Dr. Phillips & International Drive",
      "Millenia",
      "Holden Heights",
      "East Orlando & Union Park",
      "Waterford Lakes",
      "Avalon Park",
      "Lake Nona",
      "Southchase",
      "Hunters Creek",
      "Southwest Orlando"
    ],
    zipSummary: "32 ZIP codes across Orlando",
    problemsHeading: "Garage Door Problems We Repair in Orlando",
    problemsIntro:
      "Most Orlando garage door failures trace back to a handful of hard-working parts. These are the problems our technicians are called to diagnose most often in Orlando homes:",
    problems: [
      {
        title: "Broken Springs",
        text: "Torsion and extension springs lift most of your door's weight, and Central Florida's heat cycles plus daily use wear them out. A snapped spring makes the door feel impossibly heavy or stops it moving at all — and because springs are under high tension, replacing them is a professional job, not a DIY one."
      },
      {
        title: "Opener Failures",
        text: "Afternoon thunderstorms and hurricane-season power surges strain opener motors, logic boards and safety sensors. If your opener hums but will not lift, reverses for no reason, or ignores the remote, a technician can pinpoint whether the fault is electrical, mechanical or in the door itself."
      },
      {
        title: "Frayed Cables & Worn Rollers",
        text: "Cables work with the springs to lift the door evenly; rollers guide it along the tracks. Florida humidity accelerates rust and wear on both. Frayed cables or flattened rollers make doors crooked, noisy and jerky — and they overload the parts around them."
      },
      {
        title: "Bent Tracks & Damaged Panels",
        text: "A bumped track, a backed-into panel or wind-blown debris during storm season can bend sections out of alignment. Even a small bend makes the door bind, shake or jump its tracks, so alignment problems are best corrected before they damage the opener."
      },
      {
        title: "Doors Off Track or Stuck",
        text: "A door that has come off its tracks, is stuck open, or will not close fully is both a security problem and a safety problem. Our emergency repair service covers stuck and off-track doors, broken springs and other failures that cannot wait."
      }
    ],
    servicesIntro:
      "Every Orlando visit starts with a full-system inspection, so the repair fixes the cause — not just the symptom. Garage door services available in Orlando include:",
    services: garageServices,
    localHeading: "Orlando's New-Build Suburbs Are Garage Country",
    localParagraphs: [
      "Orlando's growth is written in garages: two- and three-car garages front most of the single-family homes in Lake Nona, Avalon Park, Hunters Creek and Dr. Phillips, and those big sectional doors cycle many times a day in heat and humidity that never really lets up. That is exactly the use pattern that wears springs, cables and openers fastest.",
      "Our Orlando coverage spans 32 ZIP codes across the city, and it is the same coverage we publish for Orlando air duct cleaning. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      {
        question: "Which parts of Orlando do you cover for garage door repair?",
        answer:
          "We cover 32 Orlando ZIP codes, including Downtown, Lake Eola, College Park, Ivanhoe Village, Delaney Park, Conway, Azalea Park, Pine Hills, MetroWest, Dr. Phillips, Millenia, East Orlando, Waterford Lakes, Avalon Park, Lake Nona, Southchase and Hunters Creek. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "My garage door will not open and my car is inside. What should I do?",
        answer:
          "Do not try to force the door or lift it by hand — a broken spring or cable is the most likely cause, and both are under tension. Book an emergency appointment on this page or call (737) 347-0061. Our booking form includes an Emergency Service option for doors that are stuck, off track or will not close."
      },
      couponFaq,
      bookingFaq("Orlando", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "florida",
    stateName: "Florida",
    stateAbbr: "FL",
    citySlug: "orlando",
    cityName: "Orlando",
    serviceSlug: "air-duct-cleaning",
    serviceTitle: "Air Duct Cleaning",
    category: "Air Duct Cleaning",
    title: "Air Duct Cleaning in Orlando, FL",
    description:
      "Air duct cleaning in Orlando, FL — supply and return ducts, vents and registers cleaned for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: ductImage,
    intro: [
      "In Orlando, your air conditioner — and the ductwork that carries its air — runs for most of the year. Every hour it runs, the system pulls household dust, pollen tracked in from outside, pet dander and renovation debris through returns and along duct walls. Over the years that buildup collects where you cannot see it: inside supply runs, return ducts and behind registers.",
      "Home Fix Solution provides air duct cleaning across the same 32 Orlando ZIP codes we cover for garage door repair, from Downtown and College Park to Dr. Phillips and MetroWest, Lake Nona and Avalon Park. A visit covers your supply vents, return ducts and registers, and finishes with a review of the system — so you know exactly what was cleaned and what condition it is in.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. If you are booking garage door repair in Orlando as well, you can request both services and we will coordinate them when we call to confirm."
    ],
    areas: [
      "Downtown Orlando",
      "Lake Eola & Thornton Park",
      "College Park",
      "Ivanhoe Village",
      "Delaney Park",
      "Conway & Belle Isle",
      "Azalea Park",
      "Pine Hills",
      "Rosemont",
      "Lockhart",
      "MetroWest",
      "Dr. Phillips & International Drive",
      "Millenia",
      "Holden Heights",
      "East Orlando & Union Park",
      "Waterford Lakes",
      "Avalon Park",
      "Lake Nona",
      "Southchase",
      "Hunters Creek",
      "Southwest Orlando"
    ],
    zipSummary: "32 ZIP codes across Orlando",
    problemsHeading: "Signs Your Orlando Home's Ducts Need Cleaning",
    problemsIntro:
      "Duct buildup announces itself in everyday ways. Orlando homeowners usually call us after noticing one or more of these:",
    problems: [
      {
        title: "Dust That Comes Straight Back",
        text: "If surfaces dust over again within days of cleaning, or you see dust puff from a register when the system starts, the ductwork itself is likely holding a reservoir of dust that housekeeping cannot reach."
      },
      {
        title: "Weak or Uneven Airflow",
        text: "Rooms that never quite cool down while others freeze can point to buildup restricting supply runs or returns. A cleaning visit includes a system review, so airflow problems are looked at as part of the appointment rather than guessed at."
      },
      {
        title: "Musty Odours When the AC Runs",
        text: "Orlando humidity is relentless, and ducts running through hot attics sweat and collect damp dust. A stale, musty smell that appears when the air conditioning kicks on is a common reason Orlando homeowners schedule a cleaning."
      },
      {
        title: "Visible Buildup at Registers",
        text: "Dark, fuzzy buildup around vent covers and return grilles is the visible edge of what is inside the ducts. If the registers look dirty, the runs behind them almost certainly are too."
      },
      {
        title: "After Renovations or Moving In",
        text: "Remodelling dust, drywall sanding and years of a previous owner's living all end up in ductwork. A cleaning after renovation work — or when you move into a home whose ducts have no known history — resets the system to a known-clean starting point."
      }
    ],
    servicesIntro:
      "An Orlando air duct cleaning appointment follows the same scope as our main air duct cleaning service:",
    services: ductServices,
    localHeading: "Year-Round AC Means Year-Round Ductwork",
    localParagraphs: [
      "Few American cities ask as much of their ductwork as Orlando. A cooling season that stretches across most of the calendar means the system moves air — and everything floating in it — through the ducts far more hours per year than in cooler climates, and the humidity means that dust often arrives damp. Buildup simply accumulates faster here.",
      "Our Orlando duct coverage spans 32 ZIP codes, the same coverage we publish for Orlando garage door repair, and it pairs with the same-visit dryer vent option. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Air Duct Cleaning",
    faqs: [
      {
        question: "Which parts of Orlando do you cover for air duct cleaning?",
        answer:
          "We cover 32 Orlando ZIP codes, including Downtown, Lake Eola, College Park, Ivanhoe Village, Delaney Park, Conway, Azalea Park, Pine Hills, MetroWest, Dr. Phillips, Millenia, East Orlando, Waterford Lakes, Avalon Park, Lake Nona, Southchase and Hunters Creek. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "What does an air duct cleaning appointment include?",
        answer:
          "The service covers your supply vents, return ducts and register cleaning, and finishes with a review of the system. When you book, the form asks how many units your home has and what is happening with your ductwork, so the technician arrives knowing your setup. Vent sanitizing and dryer vent cleaning can also be requested."
      },
      ductCouponFaq("Orlando"),
      bookingFaq("Orlando", "Air Duct Cleaning")
    ]
  },
  {
    stateSlug: "nevada",
    stateName: "Nevada",
    stateAbbr: "NV",
    citySlug: "las-vegas",
    cityName: "Las Vegas",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Las Vegas, NV",
    description:
      "Garage door repair in Las Vegas, NV — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "A Las Vegas garage door lives in extremes. Summer heat bakes the metal, dries out lubricants and strains opener motors and logic boards; winter nights drop fast enough to stiffen springs and grease; and monsoon-season wind and dust find every gap in the seal. A door that cycles several times a day through that range wears its springs, cables and rollers faster than the same door would in a mild climate.",
      "Home Fix Solution provides garage door repair across 48 Las Vegas ZIP codes, from Downtown and Paradise through Spring Valley and Summerlin to Centennial Hills and the northwest valley. Our technicians diagnose the actual failure — springs, cables, rollers, tracks, panels or the opener — explain your options clearly, and repair the system so it runs safely and evenly again.",
      "Whether your door is stuck shut, hanging crooked, grinding through every cycle or simply refusing to respond to the opener, you can book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown Las Vegas",
      "The Strip & Paradise",
      "East Las Vegas",
      "West Las Vegas",
      "Spring Valley",
      "Summerlin",
      "Southwest Las Vegas",
      "Southeast Las Vegas",
      "Northwest Las Vegas",
      "Centennial Hills",
      "Skye Canyon",
      "Southern Highlands",
      "South Las Vegas",
      "Mountains Edge",
      "Paradise",
      "The Lakes",
      "Desert Shores",
      "Sunrise Manor area"
    ],
    zipSummary: "48 ZIP codes across Las Vegas",
    problemsHeading: "Garage Door Problems We Repair in Las Vegas",
    problemsIntro:
      "Most Las Vegas garage door failures trace back to a handful of hard-working parts. These are the problems our technicians are called to diagnose most often in Las Vegas homes:",
    problems: [
      {
        title: "Broken Springs",
        text: "Torsion and extension springs lift most of your door's weight, and desert heat cycles plus daily use wear them out. A snapped spring makes the door feel impossibly heavy or stops it moving at all — and because springs are under high tension, replacing them is a professional job, not a DIY one."
      },
      {
        title: "Opener Failures",
        text: "Extreme summer heat and monsoon-season power surges strain opener motors, logic boards and safety sensors. If your opener hums but will not lift, reverses for no reason, or ignores the remote, a technician can pinpoint whether the fault is electrical, mechanical or in the door itself."
      },
      {
        title: "Frayed Cables & Worn Rollers",
        text: "Cables work with the springs to lift the door evenly; rollers guide it along the tracks. Desert dust and dry heat wear on both, and dried-out lubrication makes the wear worse. Frayed cables or flattened rollers make doors crooked, noisy and jerky — and they overload the parts around them."
      },
      {
        title: "Bent Tracks & Damaged Panels",
        text: "A bumped track, a backed-into panel or wind-blown debris during monsoon season can bend sections out of alignment. Even a small bend makes the door bind, shake or jump its tracks, so alignment problems are best corrected before they damage the opener."
      },
      {
        title: "Doors Off Track or Stuck",
        text: "A door that has come off its tracks, is stuck open, or will not close fully is both a security problem and a safety problem — and in Las Vegas heat, a stuck-open garage quickly becomes an unusable room. Our emergency repair service covers stuck and off-track doors, broken springs and other failures that cannot wait."
      }
    ],
    servicesIntro:
      "Every Las Vegas visit starts with a full-system inspection, so the repair fixes the cause — not just the symptom. Garage door services available in Las Vegas include:",
    services: garageServices,
    localHeading: "Desert Heat Is the Local Failure Pattern",
    localParagraphs: [
      "Las Vegas is one of the hottest major metros in our network, and heat is the honest local angle for garage doors here: metal expands and contracts through a huge daily range, lubricants dry out, opener electronics bake in garages that can top 120 degrees, and dust gets into everything. Springs and openers fail here for heat reasons as often as for age.",
      "Our Las Vegas coverage spans 48 ZIP codes across the valley — the deepest garage footprint in Nevada — from Downtown and the Strip through Summerlin and Spring Valley to Centennial Hills. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      {
        question: "Which parts of Las Vegas do you cover for garage door repair?",
        answer:
          "We cover 48 Las Vegas ZIP codes, including Downtown, the Strip and Paradise, East and West Las Vegas, Spring Valley, Summerlin, Southwest and Southeast Las Vegas, Northwest Las Vegas, Centennial Hills, Skye Canyon, Southern Highlands and South Las Vegas. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "My garage door will not open and my car is inside. What should I do?",
        answer:
          "Do not try to force the door or lift it by hand — a broken spring or cable is the most likely cause, and both are under tension. Book an emergency appointment on this page or call (737) 347-0061. Our booking form includes an Emergency Service option for doors that are stuck, off track or will not close."
      },
      couponFaq,
      bookingFaq("Las Vegas", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "ohio",
    stateName: "Ohio",
    stateAbbr: "OH",
    citySlug: "cincinnati",
    cityName: "Cincinnati",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Cincinnati, OH",
    description:
      "Garage door repair in Cincinnati, OH — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Cincinnati's garage doors work through real winters. Freeze-thaw cycles stiffen springs and grease, cold snaps snap weakened springs outright, and Ohio River valley humidity rusts cables, rollers and hardware in between. A door that cycles several times a day through that range — and through the city's many older homes with original or ageing doors — wears its springs, cables and openers faster than the same door would in a mild climate.",
      "Home Fix Solution provides garage door repair across 48 Cincinnati ZIP codes, from Downtown and Over-the-Rhine through Hyde Park and Clifton to Westwood, Anderson Township and Colerain Township. Our technicians diagnose the actual failure — springs, cables, rollers, tracks, panels or the opener — explain your options clearly, and repair the system so it runs safely and evenly again.",
      "Whether your door is stuck shut, hanging crooked, grinding through every cycle or simply refusing to respond to the opener, you can book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown Cincinnati",
      "Over-the-Rhine",
      "Hyde Park",
      "Oakley",
      "Mount Lookout",
      "Clifton",
      "Northside",
      "Westwood",
      "Price Hill",
      "Walnut Hills",
      "Avondale",
      "Evanston",
      "Mount Auburn & Corryville",
      "Madisonville",
      "Kennedy Heights",
      "Pleasant Ridge",
      "Mount Washington",
      "Anderson Township",
      "Sayler Park",
      "Delhi Township",
      "Monfort Heights",
      "Colerain Township",
      "Forest Park area"
    ],
    zipSummary: "48 ZIP codes across Cincinnati",
    problemsHeading: "Garage Door Problems We Repair in Cincinnati",
    problemsIntro:
      "Most Cincinnati garage door failures trace back to a handful of hard-working parts. These are the problems our technicians are called to diagnose most often in Cincinnati homes:",
    problems: [
      {
        title: "Broken Springs",
        text: "Torsion and extension springs lift most of your door's weight, and Cincinnati's cold snaps are the classic spring-killer: a spring weakened by years of use often snaps on the first hard freeze of the season. A snapped spring makes the door feel impossibly heavy or stops it moving at all — and because springs are under high tension, replacing them is a professional job, not a DIY one."
      },
      {
        title: "Opener Failures",
        text: "Cold weather stiffens grease and strains opener motors, while winter power fluctuations test logic boards and safety sensors. If your opener hums but will not lift, reverses for no reason, or ignores the remote, a technician can pinpoint whether the fault is electrical, mechanical or in the door itself."
      },
      {
        title: "Frayed Cables & Worn Rollers",
        text: "Cables work with the springs to lift the door evenly; rollers guide it along the tracks. Ohio River valley humidity accelerates rust and wear on both. Frayed cables or flattened rollers make doors crooked, noisy and jerky — and they overload the parts around them."
      },
      {
        title: "Bent Tracks & Damaged Panels",
        text: "A bumped track, a backed-into panel or ice and debris in winter can bend sections out of alignment. Even a small bend makes the door bind, shake or jump its tracks, so alignment problems are best corrected before they damage the opener."
      },
      {
        title: "Doors Off Track or Stuck",
        text: "A door that has come off its tracks, is stuck open, or will not close fully is both a security problem and a safety problem — and in a Cincinnati winter, a stuck-open garage lets the cold straight into the house. Our emergency repair service covers stuck and off-track doors, broken springs and other failures that cannot wait."
      }
    ],
    servicesIntro:
      "Every Cincinnati visit starts with a full-system inspection, so the repair fixes the cause — not just the symptom. Garage door services available in Cincinnati include:",
    services: garageServices,
    localHeading: "Built for Cincinnati Winters — Live Before the February Snap",
    localParagraphs: [
      "The near-me garage door term spikes in February on cold-snap spring failures, and Cincinnati is one of the coldest major metros in our shortlist — so this page is built to be live before that spike. Older housing stock across Hyde Park, Clifton, Northside and Price Hill means many doors are ageing systems, not new ones, and winter is when their weakest part gives out.",
      "Our Cincinnati coverage spans 48 ZIP codes across the city and its townships, the deepest garage footprint in Ohio in our network. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Emergency Garage Door Repair",
    faqs: [
      {
        question: "Which parts of Cincinnati do you cover for garage door repair?",
        answer:
          "We cover 48 Cincinnati ZIP codes, including Downtown, Over-the-Rhine, Hyde Park, Oakley, Clifton, Northside, Westwood, Price Hill, Walnut Hills, Avondale, Madisonville, Pleasant Ridge, Mount Washington, Anderson Township, Sayler Park, Delhi Township, Monfort Heights and Colerain Township. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "My garage door will not open and my car is inside. What should I do?",
        answer:
          "Do not try to force the door or lift it by hand — a broken spring or cable is the most likely cause, and both are under tension. Book an emergency appointment on this page or call (737) 347-0061. Our booking form includes an Emergency Service option for doors that are stuck, off track or will not close."
      },
      couponFaq,
      bookingFaq("Cincinnati", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "florida",
    stateName: "Florida",
    stateAbbr: "FL",
    citySlug: "tampa",
    cityName: "Tampa",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Tampa, FL",
    description:
      "Garage door repair in Tampa, FL — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "In most Tampa homes the garage door works harder than any other part of the house — it opens and closes several times a day, in Gulf Coast heat and humidity that quietly wear on every spring, cable and circuit board in the system, with salt air from the bay accelerating rust on every metal part. Hurricane season adds its own strain: wind-driven rain, power surges and debris that find the weakest point in the door.",
      "Home Fix Solution provides garage door repair across 27 Tampa ZIP codes, from Downtown and Ybor City through Hyde Park and Seminole Heights to Carrollwood, Westchase and New Tampa. Our technicians diagnose the actual failure — springs, cables, rollers, tracks, panels or the opener — explain your options clearly, and repair the system so it runs safely and evenly again.",
      "Whether your door is stuck shut, hanging crooked, grinding through every cycle or simply refusing to respond to the opener, you can book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown Tampa",
      "Ybor City",
      "Hyde Park",
      "Seminole Heights",
      "Tampa Heights",
      "West Tampa",
      "South Tampa & Bayshore",
      "Palma Ceia",
      "Ballast Point",
      "Sulphur Springs",
      "East Tampa",
      "University area & USF",
      "Forest Hills",
      "Temple Terrace area",
      "Palm River",
      "Carrollwood",
      "Westchase",
      "Citrus Park",
      "Town 'n' Country",
      "New Tampa"
    ],
    zipSummary: "27 ZIP codes across Tampa",
    problemsHeading: "Garage Door Problems We Repair in Tampa",
    problemsIntro:
      "Most Tampa garage door failures trace back to a handful of hard-working parts. These are the problems our technicians are called to diagnose most often in Tampa homes:",
    problems: [
      {
        title: "Broken Springs",
        text: "Torsion and extension springs lift most of your door's weight, and Gulf heat cycles plus daily use wear them out. A snapped spring makes the door feel impossibly heavy or stops it moving at all — and because springs are under high tension, replacing them is a professional job, not a DIY one."
      },
      {
        title: "Opener Failures",
        text: "Afternoon thunderstorms and hurricane-season power surges strain opener motors, logic boards and safety sensors. If your opener hums but will not lift, reverses for no reason, or ignores the remote, a technician can pinpoint whether the fault is electrical, mechanical or in the door itself."
      },
      {
        title: "Frayed Cables & Worn Rollers",
        text: "Cables work with the springs to lift the door evenly; rollers guide it along the tracks. Tampa's salt air and humidity accelerate rust and wear on both — faster than inland. Frayed cables or flattened rollers make doors crooked, noisy and jerky — and they overload the parts around them."
      },
      {
        title: "Bent Tracks & Damaged Panels",
        text: "A bumped track, a backed-into panel or wind-blown debris during storm season can bend sections out of alignment. Even a small bend makes the door bind, shake or jump its tracks, so alignment problems are best corrected before they damage the opener."
      },
      {
        title: "Doors Off Track or Stuck",
        text: "A door that has come off its tracks, is stuck open, or will not close fully is both a security problem and a safety problem. Our emergency repair service covers stuck and off-track doors, broken springs and other failures that cannot wait."
      }
    ],
    servicesIntro:
      "Every Tampa visit starts with a full-system inspection, so the repair fixes the cause — not just the symptom. Garage door services available in Tampa include:",
    services: garageServices,
    localHeading: "Garage Door Care in a Coastal City",
    localParagraphs: [
      "Tampa's garage doors live with salt air, and salt air is honest about what it does to steel: springs, cables, rollers and hardware corrode faster here than they do an hour inland, and the humidity keeps everything damp between storms. That is why Tampa doors tend to fail on hardware — cables, rollers, rusted fasteners — as often as on springs.",
      "Our Tampa coverage spans 27 ZIP codes across the city, and it pairs with our Miami garage and duct pages for a two-city Florida footprint. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Opener Installation",
    faqs: [
      {
        question: "Which parts of Tampa do you cover for garage door repair?",
        answer:
          "We cover 27 Tampa ZIP codes, including Downtown, Ybor City, Hyde Park, Seminole Heights, West Tampa, South Tampa and Bayshore, Palma Ceia, Ballast Point, East Tampa, the University area, Forest Hills, Carrollwood, Westchase, Citrus Park, Town 'n' Country and New Tampa. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "My garage door will not open and my car is inside. What should I do?",
        answer:
          "Do not try to force the door or lift it by hand — a broken spring or cable is the most likely cause, and both are under tension. Book an emergency appointment on this page or call (737) 347-0061. Our booking form includes an Emergency Service option for doors that are stuck, off track or will not close."
      },
      couponFaq,
      bookingFaq("Tampa", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "houston",
    cityName: "Houston",
    serviceSlug: "dryer-vent-cleaning",
    serviceTitle: "Dryer Vent Cleaning",
    category: "Air Duct Cleaning",
    title: "Dryer Vent Cleaning in Houston, TX",
    description:
      "Dryer vent cleaning in Houston, TX — lint cleared from the full vent run and exterior hood for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: dryerImage,
    intro: [
      "A dryer vent is easy to forget — it is hidden behind the machine and exits somewhere on a wall or roof — but it works on every load. Each cycle pushes hot, damp air and fine lint through the vent run, and lint that escapes the filter collects along the walls of that run, load after load. In Houston's humidity that damp lint settles and compacts, and the first signs are ordinary: loads that need a second cycle, a laundry room that runs hot, lint gathering around the exterior hood.",
      "Home Fix Solution provides dryer vent cleaning across 98 Houston ZIP codes, from Downtown and the Heights out to the Energy Corridor and Alief — the same verified Houston coverage we publish for air duct cleaning and chimney cleaning. A visit clears the full vent run and the exterior hood, and finishes with an airflow review so you can feel the difference at the dryer.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, the form asks how your dryer is behaving, so the visit is planned around the symptoms you have noticed."
    ],
    areas: [
      "Downtown Houston",
      "Midtown",
      "Montrose",
      "The Heights",
      "River Oaks",
      "Upper Kirby & Greenway Plaza",
      "Uptown & the Galleria",
      "Memorial",
      "Energy Corridor",
      "Spring Branch",
      "Westchase",
      "Alief",
      "Sharpstown",
      "Gulfton",
      "Greenspoint",
      "Acres Homes",
      "Third Ward",
      "The East End",
      "Near Northside",
      "Garden Oaks & Oak Forest",
      "Meyerland",
      "Texas Medical Center area",
      "West University Place"
    ],
    zipSummary: "98 ZIP codes across Houston",
    problemsHeading: "Signs Your Houston Dryer Vent Needs Cleaning",
    problemsIntro:
      "A restricted dryer vent announces itself through the laundry first. Houston homeowners usually call us after noticing one or more of these:",
    problems: [
      {
        title: "Clothes Take Too Long to Dry",
        text: "The classic sign. If loads that used to dry in one cycle now need two — especially heavy loads like towels and bedding — the vent run is the first place to look. Hot, damp air that cannot escape keeps clothes wet and makes the dryer work far longer than it should."
      },
      {
        title: "The Dryer & Laundry Room Run Hot",
        text: "A dryer that is hot to the touch, clothes that come out unusually hot, or a laundry room that heats up and feels humid during a cycle all point to air that is not exhausting properly. In a Houston home the humidity makes that trapped heat and moisture felt fast, and a restricted vent keeps it in the room."
      },
      {
        title: "Lint Where It Should Not Be",
        text: "Lint collecting behind the dryer, around the exterior vent hood, or a hood flap that barely opens when the dryer runs are visible signs the run is carrying more lint than it should. The lint you can see at the ends usually means there is more along the run between them."
      },
      {
        title: "Long Vent Runs in Newer Homes",
        text: "Many newer Houston homes vent the dryer through the roof or across long runs to an outside wall — more distance means more places for lint to settle and more airflow lost along the way. Long runs benefit most from a full-line clearing rather than a quick clean at the dryer end."
      },
      {
        title: "The Vent Has Never Been Cleaned",
        text: "Dryer vents are out of sight, and many homes — especially purchases and rentals with no maintenance history — have simply never had the run cleaned. If you do not know when it was last done, a cleaning resets it to a known condition, and the airflow review confirms the result."
      }
    ],
    servicesIntro:
      "A Houston dryer vent cleaning appointment follows the same scope as our main dryer vent cleaning service:",
    services: dryerServices,
    localHeading: "Houston Homes, Houston Vent Runs — and a Same-Visit Option",
    localParagraphs: [
      "Houston coverage for dryer vent cleaning spans 98 ZIP codes and matches our Houston air duct coverage exactly, which makes the same-visit combination easy: many homeowners book dryer vent cleaning together with air duct cleaning, and both can be requested in a single booking. Our Houston garage door repair page covers the same city for homeowners who need that service too.",
      "When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed. If your dryer is showing the classic signs — long cycles, excess heat, visible lint — mention them in the form's dryer question so the technician arrives knowing what to expect."
    ],
    reviewService: "Dryer Vent Cleaning",
    faqs: [
      {
        question: "Which parts of Houston do you cover for dryer vent cleaning?",
        answer:
          "We cover 98 Houston ZIP codes, including Downtown, Midtown, Montrose, the Heights, River Oaks, Uptown and the Galleria area, Memorial, the Energy Corridor, Spring Branch, Westchase, Alief, Greenspoint, Third Ward, the East End and West University Place. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "How often should a dryer vent be cleaned?",
        answer:
          "It depends on how much laundry the home does and how long the vent run is. Clear signs it is due: loads needing a second cycle, the dryer or laundry room running hot, or visible lint at the exterior hood. Many homeowners schedule a cleaning about once a year, and any vent with no known cleaning history is worth doing now."
      },
      {
        question: "Can I book air duct cleaning on the same visit?",
        answer:
          "Yes. Dryer vent cleaning and air duct cleaning share the same Houston coverage, and both can be requested when you book — mention the duct cleaning in your request and we will coordinate the two when we call to confirm your appointment."
      },
      bookingFaq("Houston", "Dryer Vent Cleaning")
    ]
  },
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "dallas",
    cityName: "Dallas",
    serviceSlug: "air-duct-cleaning",
    serviceTitle: "Air Duct Cleaning",
    category: "Air Duct Cleaning",
    title: "Air Duct Cleaning in Dallas, TX",
    description:
      "Air duct cleaning in Dallas, TX — supply and return ducts, vents and registers cleaned for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: ductImage,
    intro: [
      "In Dallas, your air conditioner — and the ductwork that carries its air — runs hard for most of the year. Every hour it runs, the system pulls household dust, pollen tracked in from outside, pet dander and renovation debris through returns and along duct walls. Over the years that buildup collects where you cannot see it: inside supply runs, return ducts and behind registers.",
      "Home Fix Solution provides air duct cleaning across the same 54 Dallas ZIP codes we cover for garage door repair and dryer vent cleaning, from Downtown and Uptown through Lakewood and Lake Highlands to Oak Cliff and Pleasant Grove. A visit covers your supply vents, return ducts and registers, and finishes with a review of the system — so you know exactly what was cleaned and what condition it is in.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. If you are booking garage door repair or dryer vent cleaning in Dallas as well, you can request those services and we will coordinate them when we call to confirm."
    ],
    areas: [
      "Downtown Dallas",
      "Uptown",
      "Deep Ellum",
      "Highland Park",
      "University Park",
      "Lower Greenville & the M Streets",
      "Lakewood",
      "White Rock & Forest Hills",
      "Lake Highlands",
      "Preston Hollow",
      "North Dallas",
      "Oak Cliff & Bishop Arts",
      "West Dallas",
      "South Dallas",
      "Red Bird",
      "Pleasant Grove"
    ],
    zipSummary: "54 ZIP codes across Dallas",
    problemsHeading: "Signs Your Dallas Home's Ducts Need Cleaning",
    problemsIntro:
      "Duct buildup announces itself in everyday ways. Dallas homeowners usually call us after noticing one or more of these:",
    problems: [
      {
        title: "Dust That Comes Straight Back",
        text: "If surfaces dust over again within days of cleaning, or you see dust puff from a register when the system starts, the ductwork itself is likely holding a reservoir of dust that housekeeping cannot reach."
      },
      {
        title: "Weak or Uneven Airflow",
        text: "Rooms that never quite cool down while others freeze can point to buildup restricting supply runs or returns. A cleaning visit includes a system review, so airflow problems are looked at as part of the appointment rather than guessed at."
      },
      {
        title: "Musty Odours When the AC Runs",
        text: "Dallas summers are long and the system runs hard, and ducts running through hot attics sweat and collect damp dust. A stale, musty smell that appears when the air conditioning kicks on is a common reason Dallas homeowners schedule a cleaning."
      },
      {
        title: "Visible Buildup at Registers",
        text: "Dark, fuzzy buildup around vent covers and return grilles is the visible edge of what is inside the ducts. If the registers look dirty, the runs behind them almost certainly are too."
      },
      {
        title: "After Renovations or Moving In",
        text: "Remodelling dust, drywall sanding and years of a previous owner's living all end up in ductwork. A cleaning after renovation work — or when you move into a home whose ducts have no known history — resets the system to a known-clean starting point."
      }
    ],
    servicesIntro:
      "A Dallas air duct cleaning appointment follows the same scope as our main air duct cleaning service:",
    services: ductServices,
    localHeading: "A Three-Page Dallas Cluster: Garage, Duct and Dryer Vent",
    localParagraphs: [
      "This page completes the Dallas cluster: garage door repair across the Dallas–Fort Worth metro, dryer vent cleaning across 54 Dallas ZIP codes, and now air duct cleaning on the same coverage. The three services share the same booking flow and the same same-visit option — dryer vent cleaning can be requested alongside duct cleaning in a single appointment.",
      "Our Dallas duct coverage spans 54 ZIP codes, the same coverage we publish for Dallas dryer vent services. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Air Duct Cleaning",
    faqs: [
      {
        question: "Which parts of Dallas do you cover for air duct cleaning?",
        answer:
          "We cover 54 Dallas ZIP codes, including Downtown, Uptown, Deep Ellum, Highland Park, University Park, Lower Greenville, Lakewood, White Rock, Lake Highlands, Preston Hollow, North Dallas, Oak Cliff, West Dallas, South Dallas, Red Bird and Pleasant Grove. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "What does an air duct cleaning appointment include?",
        answer:
          "The service covers your supply vents, return ducts and register cleaning, and finishes with a review of the system. When you book, the form asks how many units your home has and what is happening with your ductwork, so the technician arrives knowing your setup. Vent sanitizing and dryer vent cleaning can also be requested."
      },
      ductCouponFaq("Dallas"),
      bookingFaq("Dallas", "Air Duct Cleaning")
    ]
  },
{
    stateSlug: "california",
    stateName: "California",
    stateAbbr: "CA",
    citySlug: "los-angeles",
    cityName: "Los Angeles",
    serviceSlug: "air-duct-cleaning",
    serviceTitle: "Air Duct Cleaning",
    category: "Air Duct Cleaning",
    title: "Air Duct Cleaning in Los Angeles, CA",
    description:
      "Air duct cleaning in Los Angeles, CA — dust, pollen and smoke residue cleared from supply and return ducts for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: ductImage,
    intro: [
      "Los Angeles air has a way of getting indoors. Santa Ana winds push dry desert dust across the basin, freeway corridors shed fine road grime year-round, and during wildfire season smoke can settle into a home even with the windows shut. Once that material reaches your ductwork, every heating and cooling cycle can stir some of it back into the rooms you live in.",
      "Home Fix Solution provides air duct cleaning across 67 Los Angeles ZIP codes, from Downtown, Echo Park and Highland Park through Mid-Wilshire and West Adams to Venice, San Pedro and the San Fernando Valley. Our technicians clean supply vents and return ducts, wash registers and grilles, and review the system with you when the work is done.",
      "If dust reappears on furniture soon after cleaning, vents blow a musty smell when the system starts, or you have recently finished a remodel, a professional duct cleaning is a sensible next step. Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown Los Angeles",
      "Silver Lake",
      "Echo Park",
      "Los Feliz",
      "Highland Park",
      "Eagle Rock",
      "Boyle Heights",
      "Koreatown",
      "Mid-Wilshire",
      "Hancock Park",
      "West Adams",
      "Leimert Park",
      "Venice",
      "Mar Vista",
      "San Pedro",
      "Sherman Oaks",
      "North Hollywood",
      "Woodland Hills"
    ],
    zipSummary: "67 ZIP codes across Los Angeles",
    problemsHeading: "Why Los Angeles Homeowners Book Air Duct Cleaning",
    problemsIntro:
      "Ducts collect whatever a household and its surroundings produce. In Los Angeles, these are the build-ups our technicians are most often asked to clear:",
    problems: [
      {
        title: "Santa Ana Dust and Freeway Grime",
        text: "Homes near the 110, 405, 101 and 10 corridors, and neighbourhoods exposed to Santa Ana winds, take in a steady load of fine dust. It settles inside return ducts first, then works its way toward supply vents, so a whole-system cleaning matters more than wiping the registers you can see."
      },
      {
        title: "Wildfire Smoke Residue",
        text: "After a smoky week, the smell often lingers longest when the heating or air conditioning kicks on. Smoke particles and ash drawn into the return side can coat duct interiors; cleaning the supply and return runs helps remove that residue from the air path."
      },
      {
        title: "Construction and Remodel Debris",
        text: "Los Angeles homeowners renovate constantly — kitchen remodels in Sherman Oaks, additions in Mar Vista, restorations of older Craftsman and Spanish-style homes in Highland Park and West Adams. Drywall dust and sawdust travel through open registers and settle in the ducts, where they keep recirculating long after the builders leave."
      },
      {
        title: "Pollen and Pet Dander",
        text: "Tree pollen, hillside brush and year-round open-window weather mean allergens enter easily, and pet hair and dander collect around return grilles. Cleaning the duct system removes a reservoir of that material instead of letting the blower redistribute it room to room."
      },
      {
        title: "Musty Odours at Start-Up",
        text: "A stale or musty smell in the first minutes of a heating or cooling cycle often points to dust and debris sitting in the ductwork, especially in older homes where ducts may not have been cleaned in many years. A cleaning and system review can show you what has been accumulating."
      }
    ],
    servicesIntro:
      "Every Los Angeles visit covers the supply and return sides of your system, not just the vents nearest the door. Air duct cleaning services available in Los Angeles include:",
    services: ductServices,
    localHeading: "Serving Los Angeles Homeowners, Basin to Valley",
    localParagraphs: [
      "Los Angeles housing spans a century of building styles: 1920s bungalows in Echo Park, postwar ranch homes across the Valley, hillside houses in Los Feliz and Silver Lake, and newer construction from Downtown to Woodland Hills. Duct layouts differ in every one of them, so our technicians work through your home vent by vent rather than assuming a standard floor plan.",
      "Our Los Angeles coverage spans 67 ZIP codes. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Air Duct Cleaning",
    faqs: [
      {
        question: "Which parts of Los Angeles do you cover for air duct cleaning?",
        answer:
          "We cover 67 Los Angeles ZIP codes, including Downtown, Silver Lake, Echo Park, Los Feliz, Highland Park, Boyle Heights, Koreatown, Mid-Wilshire, Hancock Park, West Adams, Leimert Park, Venice, Mar Vista, San Pedro, Sherman Oaks, North Hollywood and Woodland Hills. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back."
      },
      {
        question: "We had smoke in the neighbourhood during fire season. Should we clean our ducts?",
        answer:
          "If your home took in noticeable smoke or ash, or the system smells smoky when it runs, duct cleaning is worth considering once the air outside has cleared. Cleaning the supply and return ducts and the registers removes residue sitting in the air path. If you also want vent sanitizing, that is available as a separate service — mention it when you book."
      },
      ductCouponFaq("Los Angeles"),
      bookingFaq("Los Angeles", "Air Duct Cleaning")
    ]
  },
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "san-antonio",
    cityName: "San Antonio",
    serviceSlug: "air-duct-cleaning",
    serviceTitle: "Air Duct Cleaning",
    category: "Air Duct Cleaning",
    title: "Air Duct Cleaning in San Antonio, TX",
    description:
      "Air duct cleaning in San Antonio, TX — cedar and oak pollen, dust and pet dander cleared from supply and return ducts. Call (737) 347-0061 or book online.",
    heroImage: ductImage,
    intro: [
      "San Antonio homeowners know the calendar by what is in the air: mountain cedar pollen in winter, oak pollen in spring, and a long, hot cooling season that keeps air conditioners — and the ducts feeding every room — working for months at a stretch. Whatever gets drawn into the return side of that system has plenty of chances to be blown back out.",
      "Home Fix Solution provides air duct cleaning across 65 San Antonio ZIP codes, from King William, Lavaca and Tobin Hill near Downtown out to Alamo Ranch, Westover Hills, the Medical Center area and Stone Oak. Our technicians clean supply vents and return ducts, clean registers and grilles, and review the system with you on completion.",
      "If allergy season hits harder indoors than it should, dust builds up quickly around vents, or you have just moved into a newly built home, book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown San Antonio",
      "King William",
      "Lavaca",
      "Southtown",
      "Tobin Hill",
      "Monte Vista",
      "Beacon Hill",
      "Woodlawn Lake",
      "West Side",
      "South Side",
      "Harlandale",
      "Alamo Ranch",
      "Westover Hills",
      "Medical Center area",
      "Stone Oak",
      "Encino Park",
      "Great Northwest"
    ],
    zipSummary: "65 ZIP codes across San Antonio",
    problemsHeading: "Why San Antonio Homeowners Book Air Duct Cleaning",
    problemsIntro:
      "Between Hill Country pollen and a cooling season that barely pauses, San Antonio ductwork collects more than most. These are the build-ups we are most often called to clear:",
    problems: [
      {
        title: "Cedar Fever Season Build-Up",
        text: "When mountain cedar pollen counts spike in winter, it finds its way indoors on clothes, hair and pets, then into return ducts. Homeowners who suffer through cedar season often book a cleaning to remove the pollen reservoir sitting inside their duct system."
      },
      {
        title: "Oak Pollen and Spring Dust",
        text: "Spring brings heavy oak pollen that coats cars, porches and window screens across the city — and settles inside ductwork too. Combined with wind-blown dust from open land on the city's edges, it can leave supply vents visibly dusty within weeks of a house cleaning."
      },
      {
        title: "Long Cooling Seasons",
        text: "San Antonio air conditioners run hard from spring into autumn, which means far more air moving through ducts than in cooler climates. More airflow means more dust, dander and debris deposited along duct walls, and more of it recirculated when the system starts."
      },
      {
        title: "New-Construction Debris",
        text: "Fast-growing areas such as Alamo Ranch, Stone Oak and the far West Side add new homes every year. Drywall dust, insulation fibres and sawdust from construction often sit in brand-new ductwork, so many owners schedule a cleaning soon after moving in."
      },
      {
        title: "Pet Hair Around Returns",
        text: "In homes with dogs and cats, return grilles act like magnets for hair and dander. That material builds up inside the return duct and can restrict airflow as well as recirculate. Cleaning the return side is a core part of every visit."
      }
    ],
    servicesIntro:
      "Every San Antonio visit covers supply vents, return ducts and the registers and grilles in between. Air duct cleaning services available in San Antonio include:",
    services: ductServices,
    localHeading: "Serving San Antonio Homeowners, Inside the Loop and Beyond",
    localParagraphs: [
      "San Antonio's housing ranges from historic homes in King William and Monte Vista, where ductwork may have been added decades after the house was built, to large newer two-storey homes in Stone Oak and Alamo Ranch with multiple systems and long duct runs. Our technicians work through the home vent by vent, whatever its age or layout.",
      "Our San Antonio coverage spans 65 ZIP codes. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Air Duct Cleaning",
    faqs: [
      {
        question: "Which parts of San Antonio do you cover for air duct cleaning?",
        answer:
          "We cover 65 San Antonio ZIP codes, including Downtown, King William, Lavaca, Southtown, Tobin Hill, Monte Vista, Beacon Hill, Woodlawn Lake, the West Side, the South Side, Harlandale, Alamo Ranch, Westover Hills, the Medical Center area, Stone Oak, Encino Park and Great Northwest. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back."
      },
      {
        question: "When is the best time of year to clean ducts in San Antonio?",
        answer:
          "Many homeowners book after cedar season in late winter or after the spring oak pollen drops, so the build-up from those seasons is cleared before the air conditioner starts running daily. That said, if vents look dusty or the system smells stale, there is no reason to wait for a particular month."
      },
      ductCouponFaq("San Antonio"),
      bookingFaq("San Antonio", "Air Duct Cleaning")
    ]
  },
  {
    stateSlug: "illinois",
    stateName: "Illinois",
    stateAbbr: "IL",
    citySlug: "chicago",
    cityName: "Chicago",
    serviceSlug: "chimney-cleaning",
    serviceTitle: "Chimney Cleaning",
    category: "Chimney Cleaning",
    title: "Chimney Cleaning in Chicago, IL",
    description:
      "Chimney cleaning in Chicago, IL — soot and creosote swept from flues and fireboxes before the long heating season. Call (737) 347-0061 or book online.",
    heroImage: chimneyImage,
    intro: [
      "A Chicago fireplace earns its keep. From the first cold snap off the lake to the last stubborn freeze in spring, wood fires run for months in brick two-flats, bungalows and single-family homes across the city — and every fire leaves soot and creosote behind in the flue. Left to build up, that coating is the fuel for chimney fires and a common cause of smoke backing into the room.",
      "Home Fix Solution provides chimney cleaning across 64 Chicago ZIP codes, from Lincoln Park, Logan Square and Pilsen to Beverly, Hyde Park, Portage Park and Edison Park. Our technicians sweep the flue, remove soot and creosote, clean the firebox, and check the cap, draft and any signs of moisture or blockage.",
      "Whether you burn wood every weekend or light the fireplace a few times a year, an annual sweep before heating season is the simplest way to start winter with a clean flue. Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "The Loop",
      "Lincoln Park",
      "Lake View",
      "Logan Square",
      "Wicker Park",
      "Bucktown",
      "Pilsen",
      "Bridgeport",
      "Hyde Park",
      "Kenwood",
      "Beverly",
      "Mount Greenwood",
      "Albany Park",
      "Rogers Park",
      "Lincoln Square",
      "Portage Park",
      "Edison Park"
    ],
    zipSummary: "64 ZIP codes across Chicago",
    problemsHeading: "Chimney Problems We Clean and Check in Chicago",
    problemsIntro:
      "Chicago winters are hard on masonry chimneys. These are the conditions our technicians most often find — and clean — in Chicago homes:",
    problems: [
      {
        title: "Creosote Build-Up",
        text: "Slow, smouldering fires and damp firewood leave tarry creosote coating the flue walls. It is highly flammable, and a thick build-up is the leading cause of chimney fires. Sweeping removes soot and creosote so the flue is clean before the next fire."
      },
      {
        title: "Soot and Smoke Staining",
        text: "Black staining above the fireplace opening usually means smoke is not drafting properly — often because soot has narrowed the flue or the smoke chamber. A thorough sweep and firebox cleaning, plus draft observations, can identify why smoke is spilling into the room."
      },
      {
        title: "Freeze-Thaw Moisture Damage",
        text: "Chicago's cycle of snow, thaw and deep freeze drives moisture into brick and mortar. Water entering through a damaged cap or cracked crown shows up as damp stains, white efflorescence or a musty smell from the fireplace in summer. Cap checks and moisture observations are part of every visit."
      },
      {
        title: "Blockages and Animal Nests",
        text: "Squirrels, birds and raccoons treat an uncapped Chicago chimney as shelter, and fallen leaves and debris collect on smoke shelves. Blockages restrict draft and can push smoke and gases back indoors, so clearing them is essential before the first fire of the season."
      },
      {
        title: "Heavy Ash and Firebox Build-Up",
        text: "A winter of regular fires leaves deep ash, charcoal and soot packed into the firebox and smoke chamber. Cleaning the firebox properly — not just shovelling ash — removes material that holds moisture against the masonry all summer."
      }
    ],
    servicesIntro:
      "Every Chicago visit combines a full sweep with checks of the parts winter damages most. Chimney cleaning services available in Chicago include:",
    services: chimneyServices,
    localHeading: "Serving Chicago Homeowners, North Side to South Side",
    localParagraphs: [
      "Chicago's housing stock is full of working chimneys: brick bungalows in Portage Park and Dunning, two- and three-flats in Logan Square and Pilsen, greystones in Hyde Park and Kenwood, and larger single-family homes in Beverly and Edison Park. Many of these chimneys are a century old, which makes regular sweeping and inspection more important, not less.",
      "Our Chicago coverage spans 64 ZIP codes. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Chimney Cleaning",
    faqs: [
      {
        question: "Which parts of Chicago do you cover for chimney cleaning?",
        answer:
          "We cover 64 Chicago ZIP codes, including the Loop, Lincoln Park, Lake View, Logan Square, Wicker Park, Bucktown, Pilsen, Bridgeport, Hyde Park, Kenwood, Beverly, Mount Greenwood, Albany Park, Rogers Park, Lincoln Square, Portage Park and Edison Park. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back."
      },
      {
        question: "How often should a Chicago chimney be swept?",
        answer:
          "If you burn wood regularly through a Chicago winter, plan on a sweep and inspection every year, ideally before heating season starts. Even occasional-use fireplaces benefit from an annual check, because blockages, moisture damage and animal nests can develop while the fireplace sits unused over summer."
      },
      chimneyCouponFaq("Chicago"),
      bookingFaq("Chicago", "Chimney Cleaning")
    ]
  },
  {
    stateSlug: "missouri",
    stateName: "Missouri",
    stateAbbr: "MO",
    citySlug: "kansas-city",
    cityName: "Kansas City",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Kansas City, MO",
    description:
      "Garage door repair in Kansas City, MO — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Kansas City weather puts garage doors through every season at full strength: ice storms and bitter cold snaps in winter, humid heat in summer, and storm season in between. Springs, cables and opener electronics all feel those swings, and a door that worked fine in October can refuse to move on the coldest morning of January.",
      "Home Fix Solution provides garage door repair across 53 Kansas City ZIP codes, from the River Market, Crossroads and Midtown through Brookside, Waldo and the Plaza area to South Kansas City, Martin City and the Northland. Our technicians diagnose the actual failure — springs, cables, rollers, tracks, panels or the opener — explain your options clearly, and repair the system so it runs safely and evenly again.",
      "Whether your door is stuck shut with the car inside, hanging crooked, or grinding through every cycle, you can book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown Kansas City",
      "River Market",
      "Crossroads",
      "Columbus Park",
      "Midtown",
      "Westport",
      "Country Club Plaza",
      "Brookside",
      "Waldo",
      "Hyde Park",
      "Armour Hills",
      "Historic Northeast",
      "East Side",
      "South Kansas City",
      "Red Bridge",
      "Martin City",
      "Northland",
      "Shoal Creek"
    ],
    zipSummary: "53 ZIP codes across Kansas City",
    problemsHeading: "Garage Door Problems We Repair in Kansas City",
    problemsIntro:
      "Freeze-thaw winters and humid summers wear on the same hard-working parts. These are the failures our technicians are called to diagnose most often in Kansas City homes:",
    problems: [
      {
        title: "Broken Springs in Cold Weather",
        text: "Springs carry most of your door's weight, and cold metal is less forgiving — Kansas City cold snaps are prime time for a fatigued spring to snap, often with a loud bang from the garage. The door then feels impossibly heavy or will not lift at all, and because springs are under high tension, replacement is a professional job."
      },
      {
        title: "Opener Failures",
        text: "Summer humidity, storm-season power surges and winter cold all strain opener motors, logic boards and safety sensors. If the opener hums but will not lift, reverses for no clear reason, or ignores the remote, a technician can pinpoint whether the fault is electrical, mechanical or in the door itself."
      },
      {
        title: "Frayed Cables and Worn Rollers",
        text: "Cables work with the springs to lift the door evenly, while rollers guide it along the tracks. Road salt tracked in during winter and humid summers accelerate rust and wear on both. Frayed cables or flattened rollers make doors crooked, noisy and jerky — and overload the parts around them."
      },
      {
        title: "Bent Tracks and Damaged Panels",
        text: "A bumped track, a backed-into panel or storm-blown debris can bend sections out of alignment. Older detached garages in neighbourhoods like Hyde Park and the Historic Northeast often have doors that have absorbed decades of small knocks. Even a small bend makes the door bind or shake, so alignment problems are best corrected before they damage the opener."
      },
      {
        title: "Doors Off Track or Stuck",
        text: "Ice sealing a door to the driveway, a roller jumping its track, or a door stuck open during a storm is both a security problem and a safety problem. Our emergency repair service covers stuck and off-track doors, broken springs and other failures that cannot wait."
      }
    ],
    servicesIntro:
      "Every Kansas City visit starts with a full-system inspection, so the repair fixes the cause — not just the symptom. Garage door services available in Kansas City include:",
    services: garageServices,
    localHeading: "Serving Kansas City Homeowners, River to Red Bridge",
    localParagraphs: [
      "Kansas City garages come in every form: narrow detached garages behind Craftsman and shirtwaist homes in Brookside, Waldo and Hyde Park, alley-access garages in the Historic Northeast, and wide attached two- and three-car garages across the Northland and South Kansas City. Heavy sectional doors cycling several times a day wear springs, cables and openers fastest, whatever the neighbourhood.",
      "Our Kansas City coverage spans 53 ZIP codes. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      {
        question: "Which parts of Kansas City do you cover for garage door repair?",
        answer:
          "We cover 53 Kansas City ZIP codes, including Downtown, the River Market, Crossroads, Columbus Park, Midtown, Westport, the Country Club Plaza area, Brookside, Waldo, Hyde Park, Armour Hills, the Historic Northeast, the East Side, South Kansas City, Red Bridge, Martin City, the Northland and Shoal Creek. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back."
      },
      {
        question: "My garage door will not open on a freezing morning. What should I do?",
        answer:
          "First check whether ice is sealing the bottom of the door to the driveway, but do not force the door or keep running the opener against it — a broken spring or cable is just as likely in cold weather, and both are under tension. Book an emergency appointment on this page or call (737) 347-0061. Our booking form includes an Emergency Service option for doors that are stuck, off track or will not close."
      },
      couponFaq,
      bookingFaq("Kansas City", "Garage Door Repair")
    ]
  },
{
    stateSlug: "minnesota",
    stateName: "Minnesota",
    stateAbbr: "MN",
    citySlug: "minneapolis",
    cityName: "Minneapolis",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Minneapolis, MN",
    description:
      "Garage door repair in Minneapolis, MN — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "A Minneapolis garage door earns its keep in winter. It has to lift through sub-zero mornings, seal out blowing snow, and keep working when meltwater refreezes along the bottom edge overnight. That cold is hard on metal and electronics alike: springs grow brittle, lubricant thickens, and a door that ran fine in October can groan, shudder or stop dead in January.",
      "Home Fix Solution provides garage door repair across 51 Minneapolis ZIP codes, from the North Loop and Northeast out to Linden Hills, Nokomis and Victory. Our technicians track down the real fault — a snapped spring, frayed cable, worn roller, bent track or a failing opener — explain the options in plain terms, and get the door moving safely and evenly again.",
      "If your door is frozen shut, hanging at an angle, or leaving a gap that lets the cold pour in, book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown Minneapolis",
      "North Loop",
      "Northeast Minneapolis",
      "Marcy-Holmes",
      "Prospect Park",
      "Seward",
      "Longfellow",
      "Standish",
      "Powderhorn",
      "Uptown",
      "Linden Hills",
      "Fulton",
      "Armatage",
      "Nokomis",
      "Hale",
      "Victory",
      "Webber-Camden",
      "Cedar-Riverside"
    ],
    zipSummary: "51 ZIP codes across Minneapolis",
    problemsHeading: "Garage Door Problems We Repair in Minneapolis",
    problemsIntro:
      "Minnesota winters put a particular strain on garage doors, and most Minneapolis call-outs come down to a few cold-weather failure points:",
    problems: [
      {
        title: "Springs That Snap in the Cold",
        text: "Torsion and extension springs carry most of your door's weight, and deep cold makes steel less forgiving. A spring that was near the end of its life often lets go on the coldest morning of the year, leaving the door too heavy to lift. Because springs are wound under high tension, replacement is a job for a technician, not a ladder and a wrench."
      },
      {
        title: "Doors Frozen or Sealed Shut",
        text: "Snowmelt that runs under the bottom seal during the day can refreeze overnight and glue the door to the slab. Forcing it with the opener can tear the seal, bend the bottom panel or strip the opener gear. A technician can free the door safely and check the seal and threshold so it is less likely to happen again."
      },
      {
        title: "Stiff Rollers, Cables and Tracks",
        text: "Cold-thickened lubricant, rust from road salt carried in on tyres, and worn rollers all make a door jerky and loud. Frayed cables are more serious: they lift the door evenly alongside the springs, and a cable that parts can drop one corner of the door without warning."
      },
      {
        title: "Openers Struggling in Winter",
        text: "Opener motors work harder when a door is stiff, icy or out of balance, and cold can also expose weak capacitors and tired logic boards. If the opener strains, reverses halfway, or ignores the remote, the fault may be in the opener — or the door may simply be asking more of it than it should."
      },
      {
        title: "Gaps, Worn Seals and Damaged Panels",
        text: "A flattened bottom seal or a dented panel lets wind-driven snow and cold air into the garage, which matters when the garage shares a wall with heated rooms. Replacing seals and repairing or replacing damaged sections restores the fit and helps the door close fully and squarely."
      }
    ],
    servicesIntro:
      "Every Minneapolis visit starts with a full-system inspection, so the repair addresses the cause rather than just the symptom. Garage door services available in Minneapolis include:",
    services: garageServices,
    localHeading: "Serving Minneapolis Homeowners Through Every Season",
    localParagraphs: [
      "Minneapolis housing runs from older detached garages off the alley in Longfellow, Seward and Northeast to larger attached garages in Fulton, Linden Hills and Nokomis. Older alley garages often have ageing hardware and doors that have absorbed decades of freeze-thaw cycles, while bigger modern doors put heavier loads on their springs and openers — either way, regular attention keeps them reliable.",
      "Our Minneapolis coverage spans 51 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      {
        question: "Which parts of Minneapolis do you cover for garage door repair?",
        answer:
          "We cover 51 Minneapolis ZIP codes, including Downtown, the North Loop, Northeast, Prospect Park, Seward, Longfellow, Powderhorn, Uptown, Linden Hills, Fulton, Nokomis, Hale and Victory. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back."
      },
      {
        question: "My garage door will not open on a freezing morning. Should I keep trying the opener?",
        answer:
          "No — repeated attempts can burn out the opener or damage the door if the cause is a broken spring or a door frozen to the slab. Look for a visible gap in the spring above the door and check whether ice is holding the bottom seal, but do not try to lift a heavy door by hand. Book an appointment on this page or call (737) 347-0061, and use the Emergency Service option if your car is trapped inside."
      },
      couponFaq,
      bookingFaq("Minneapolis", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "pennsylvania",
    stateName: "Pennsylvania",
    stateAbbr: "PA",
    citySlug: "philadelphia",
    cityName: "Philadelphia",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Philadelphia, PA",
    description:
      "Garage door repair in Philadelphia, PA — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Philadelphia garages come in every shape the city's history could produce: rear garages opening onto narrow alleys behind rowhouses in South Philadelphia and Fishtown, attached garages in the Northeast, and larger doors on the twin and single homes of Roxborough and Chestnut Hill. Many of those doors and their hardware have been in service for decades, through humid summers and freeze-thaw winters.",
      "Home Fix Solution provides garage door repair across 50 Philadelphia ZIP codes, from Center City and Queen Village out to Manayunk, Mount Airy and Mayfair. Our technicians diagnose the actual failure — springs, cables, rollers, tracks, panels or the opener — explain your options clearly, and repair the system so it runs safely and evenly again.",
      "Whether your door is stuck shut, scraping its frame, or refusing to respond when you press the remote, you can book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Center City",
      "Old City",
      "Society Hill",
      "Queen Village",
      "South Philadelphia",
      "Fishtown",
      "Northern Liberties",
      "Fairmount",
      "Brewerytown",
      "University City",
      "West Philadelphia",
      "Manayunk",
      "Roxborough",
      "Chestnut Hill",
      "Mount Airy",
      "Germantown",
      "Mayfair",
      "Northeast Philadelphia"
    ],
    zipSummary: "50 ZIP codes across Philadelphia",
    problemsHeading: "Garage Door Problems We Repair in Philadelphia",
    problemsIntro:
      "Ageing hardware, tight alley access and Pennsylvania's swing between humid heat and freezing nights produce a familiar set of failures in Philadelphia homes:",
    problems: [
      {
        title: "Worn-Out Springs on Older Doors",
        text: "Springs do the heavy lifting every time your door moves, and on older Philadelphia doors they may have cycled for years past their best. A broken spring leaves the door dead weight or stops it mid-travel. Springs are under high tension, so replacement belongs with a technician who can size and wind them correctly for your door."
      },
      {
        title: "Doors Binding in Tight Openings",
        text: "Rowhouse and alley garages often have openings that have settled or shifted slightly over the years, so a door that once cleared its frame now rubs, scrapes or hangs up on one side. Correcting track alignment and worn rollers usually restores smooth travel without forcing the opener to drag the door through."
      },
      {
        title: "Rust, Frayed Cables and Noisy Rollers",
        text: "Humidity and winter road salt accelerate rust on cables, hinges and roller stems. Frayed cables can let one side of the door drop, and flattened or seized rollers make the whole door shudder and grind. Replacing worn hardware early protects the tracks and opener from extra strain."
      },
      {
        title: "Opener and Sensor Faults",
        text: "An opener that hums without lifting, reverses for no clear reason, or only works from inches away may have a failing motor, logic board, safety sensor or remote issue. A technician can test each part of the system and tell you whether the opener needs repair or the door itself is the problem."
      },
      {
        title: "Bent Panels and Alley Bumps",
        text: "Tight turns into alley garages make low-speed bumps common, and a dented panel or bent track throws the whole door out of line. Even modest damage can make the door bind or jump its tracks, so it is worth having alignment checked before the opener is damaged too."
      }
    ],
    servicesIntro:
      "Every Philadelphia visit starts with a full-system inspection, so the repair fixes the cause — not just the symptom. Garage door services available in Philadelphia include:",
    services: garageServices,
    localHeading: "Serving Philadelphia Homeowners, Block by Block",
    localParagraphs: [
      "No two Philadelphia neighbourhoods ask quite the same thing of a garage door. In Queen Village, Fishtown and South Philadelphia, compact rear garages and older hardware are the norm; in Roxborough, Mount Airy and the Northeast, wider attached garages carry heavier sectional doors. Knowing which setup you have helps a technician arrive ready for the door actually in front of them.",
      "Our Philadelphia coverage spans 50 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      {
        question: "Which parts of Philadelphia do you cover for garage door repair?",
        answer:
          "We cover 50 Philadelphia ZIP codes, including Center City, Old City, Society Hill, Queen Village, South Philadelphia, Fishtown, Northern Liberties, Fairmount, University City, Manayunk, Roxborough, Chestnut Hill, Mount Airy, Germantown, Mayfair and Northeast Philadelphia. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back."
      },
      {
        question: "My garage opens onto a narrow alley and the door is old. Can it still be repaired?",
        answer:
          "In many cases, yes. Springs, cables, rollers, tracks and openers on older doors can often be repaired or replaced individually, and a technician will inspect the whole system before recommending anything. If a panel or section is beyond sensible repair, they will explain the options so you can decide. Book online or call (737) 347-0061 to arrange a visit."
      },
      couponFaq,
      bookingFaq("Philadelphia", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "austin",
    cityName: "Austin",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Austin, TX",
    description:
      "Garage door repair in Austin, TX — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Austin heat is the quiet enemy of the garage door. Long stretches of intense sun bake the door's outer skin, dry out seals and lubricant, and turn the garage itself into the hottest room of the house — right where the opener motor and its circuit board live. Add a fast-growing city where many doors cycle several times a day, and wear builds up quickly.",
      "Home Fix Solution provides garage door repair across 47 Austin ZIP codes, from Zilker and Travis Heights out to Circle C Ranch, Avery Ranch and Northwest Hills. Our technicians identify the real failure — springs, cables, rollers, tracks, panels or the opener — explain your options clearly, and repair the system so it runs safely and evenly again.",
      "If your door is stuck, sagging, grinding through every cycle or ignoring the remote, book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown Austin",
      "Zilker",
      "Barton Hills",
      "Travis Heights",
      "South Congress",
      "Hyde Park",
      "Mueller",
      "Cherrywood",
      "East Austin",
      "Allandale",
      "Crestview",
      "Tarrytown",
      "Northwest Hills",
      "Great Hills",
      "Circle C Ranch",
      "Avery Ranch",
      "Onion Creek",
      "Davenport Ranch"
    ],
    zipSummary: "47 ZIP codes across Austin",
    problemsHeading: "Garage Door Problems We Repair in Austin",
    problemsIntro:
      "Heat, sun exposure and heavy daily use shape the failures our technicians are called to diagnose most often in Austin homes:",
    problems: [
      {
        title: "Springs Fatigued by Heat and Use",
        text: "Torsion and extension springs lift most of your door's weight, and years of hot summers plus several cycles a day wear them toward failure. A snapped spring makes the door feel impossibly heavy or stops it moving altogether — and because springs are under high tension, replacing them is a professional job, not a DIY one."
      },
      {
        title: "Openers Overheating or Giving Up",
        text: "An opener mounted in a sun-baked garage works in punishing conditions, and storm-season power surges add to the strain on motors and logic boards. If your opener hums but will not lift, reverses unexpectedly, or no longer answers the remote, a technician can separate an opener fault from a door that has become too heavy or stiff for it."
      },
      {
        title: "Dried Seals and Sun-Warped Panels",
        text: "Relentless sun dries and cracks bottom seals and weatherstripping, letting dust, pests and hot air into the garage, and can fade or warp panel finishes on west-facing doors. Fresh seals and panel repair or replacement restore the fit and help the door close fully."
      },
      {
        title: "Worn Rollers, Cables and Tracks",
        text: "Heat thins and dries lubricant, so rollers and hinges run rougher and wear faster, while cables fray strand by strand. The result is a door that is noisy, jerky or crooked — and extra load on the opener. Replacing worn rollers and cables keeps the door travelling evenly in its tracks."
      },
      {
        title: "Doors Off Track or Stuck Open",
        text: "A door that has jumped its tracks, is stuck open, or will not close fully is both a security problem and a safety problem, especially with summer storms rolling through. Our emergency repair service covers stuck and off-track doors, broken springs and other failures that cannot wait."
      }
    ],
    servicesIntro:
      "Every Austin visit starts with a full-system inspection, so the repair fixes the cause — not just the symptom. Garage door services available in Austin include:",
    services: garageServices,
    localHeading: "Serving Austin Homeowners in a Growing City",
    localParagraphs: [
      "Austin's housing spans older central neighbourhoods like Hyde Park, Travis Heights and Allandale — where original doors and hardware may be decades old — and newer master-planned communities such as Mueller, Circle C Ranch and Avery Ranch, where large two- and three-car garages are standard. Both ends of that range keep technicians busy, just for different reasons.",
      "Our Austin coverage spans 47 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      {
        question: "Which parts of Austin do you cover for garage door repair?",
        answer:
          "We cover 47 Austin ZIP codes, including Downtown, Zilker, Barton Hills, Travis Heights, South Congress, Hyde Park, Mueller, Cherrywood, East Austin, Allandale, Crestview, Tarrytown, Northwest Hills, Great Hills, Circle C Ranch, Avery Ranch and Onion Creek. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back."
      },
      {
        question: "My opener stopped working during a heat wave. Does it need replacing?",
        answer:
          "Not necessarily. Heat and power surges can damage an opener's motor or logic board, but a door with a broken spring or worn rollers can also overwhelm a healthy opener. A technician will test the door's balance and the opener separately, then explain whether repair or replacement makes sense. Book online or call (737) 347-0061 to arrange a visit."
      },
      couponFaq,
      bookingFaq("Austin", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "ohio",
    stateName: "Ohio",
    stateAbbr: "OH",
    citySlug: "cleveland",
    cityName: "Cleveland",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Cleveland, OH",
    description:
      "Garage door repair in Cleveland, OH — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Cleveland garage doors work against Lake Erie weather for much of the year: lake-effect snow piling against the bottom panel, wind driving moisture into every seam, and repeated freeze-thaw cycles that swell, shrink and rust the hardware. A door that seals poorly or runs rough in autumn rarely improves once the snow bands start rolling in.",
      "Home Fix Solution provides garage door repair across 45 Cleveland ZIP codes, from Ohio City and Tremont out to West Park, Collinwood and Old Brooklyn. Our technicians diagnose the actual failure — springs, cables, rollers, tracks, panels or the opener — explain your options clearly, and repair the system so it runs safely and evenly again.",
      "Whether your door is stuck shut after a storm, hanging crooked, or leaving a cold gap along the floor, you can book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: [
      "Downtown Cleveland",
      "Ohio City",
      "Tremont",
      "Detroit-Shoreway",
      "Edgewater",
      "West Park",
      "Kamm's Corners",
      "Old Brooklyn",
      "Brooklyn Centre",
      "Clark-Fulton",
      "Slavic Village",
      "University Circle",
      "Little Italy",
      "Glenville",
      "Collinwood",
      "Jefferson",
      "Puritas-Longmead",
      "Stockyards"
    ],
    zipSummary: "45 ZIP codes across Cleveland",
    problemsHeading: "Garage Door Problems We Repair in Cleveland",
    problemsIntro:
      "Lake-effect winters and older housing stock combine to produce the failures our technicians see most often in Cleveland homes:",
    problems: [
      {
        title: "Broken Springs in Freezing Weather",
        text: "Springs carry most of your door's weight, and cold, fatigued steel is prone to snapping just when you need the car out. A broken spring leaves the door too heavy to lift safely or stops it altogether. Because springs are wound under high tension, replacement is work for a technician with the right tools."
      },
      {
        title: "Rust and Corrosion from Salt and Moisture",
        text: "Road salt tracked into the garage and moisture blowing in off the lake attack cables, hinges, roller stems and the bottom panel. Frayed, rusted cables can let one side of the door drop, and a corroded bottom section weakens the door where it meets the floor. Catching corrosion early is far simpler than replacing failed parts."
      },
      {
        title: "Doors Frozen Down or Snowed In",
        text: "Meltwater refreezing under the bottom seal, or wet snow packed against the door and then frozen, can hold a door fast. Forcing it with the opener risks tearing the seal or straining the motor. A technician can free the door safely and check the seal and threshold so it closes cleanly next time."
      },
      {
        title: "Opener Strain and Sensor Trouble",
        text: "A stiff, icy or out-of-balance door makes the opener work far harder than it should, and cold exposes weak motors and ageing circuit boards. If the opener reverses partway, grinds, or ignores the remote, testing the door and opener separately shows where the fault really lies."
      },
      {
        title: "Worn Seals and Wind-Driven Gaps",
        text: "Flattened bottom seals and tired weatherstripping let lake wind, snow and cold air under and around the door — a real problem when the garage shares a wall with heated rooms or holds pipes and stored items. New seals and panel repairs restore a snug, even close."
      }
    ],
    servicesIntro:
      "Every Cleveland visit starts with a full-system inspection, so the repair fixes the cause — not just the symptom. Garage door services available in Cleveland include:",
    services: garageServices,
    localHeading: "Serving Cleveland Homeowners on Both Sides of the River",
    localParagraphs: [
      "Cleveland's neighbourhoods hold a wide mix of garages: older detached garages behind homes in Tremont, Ohio City and Slavic Village, and attached garages across West Park, Old Brooklyn and Collinwood. Older doors often carry original hardware that has survived decades of lake weather, while larger attached doors place heavier demands on springs and openers.",
      "Our Cleveland coverage spans 45 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      {
        question: "Which parts of Cleveland do you cover for garage door repair?",
        answer:
          "We cover 45 Cleveland ZIP codes, including Downtown, Ohio City, Tremont, Detroit-Shoreway, Edgewater, West Park, Kamm's Corners, Old Brooklyn, Clark-Fulton, Slavic Village, University Circle, Little Italy, Glenville and Collinwood. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back."
      },
      {
        question: "Snow and ice have frozen my garage door shut. What should I do?",
        answer:
          "Avoid repeatedly running the opener against a frozen door, as that can damage the seal, panels or motor, and do not try to force a heavy door up by hand in case a spring or cable has failed. Clear loose snow from the base if you can do so safely, then book an appointment on this page or call (737) 347-0061. Our booking form includes an Emergency Service option if your car is trapped inside."
      },
      couponFaq,
      bookingFaq("Cleveland", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "pennsylvania",
    stateName: "Pennsylvania",
    stateAbbr: "PA",
    citySlug: "pittsburgh",
    cityName: "Pittsburgh",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Pittsburgh, PA",
    description:
      "Garage door repair in Pittsburgh, PA — broken springs, cables, openers and tracks fixed across 48 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Pittsburgh garages sit on hillsides, tucked under houses, and at the ends of steep driveways — and the doors on them work hard. Freeze-thaw winters, road salt tracked in on tyres, and humidity rolling off the rivers all take their toll on springs, cables and rollers.",
      "Home Fix Solution provides garage door repair across 48 Pittsburgh ZIP codes, from Lawrenceville and Shadyside to Brookline, Beechview and the North Side. Our technicians diagnose the real failure — spring, cable, track, panel or opener — explain your options in plain language, and repair the system so it runs safely again.",
      "Whether your door is stuck shut on a frosty morning or grinding its way open, book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Pittsburgh", "Lawrenceville", "Shadyside", "Squirrel Hill", "Oakland", "Bloomfield", "Garfield", "Polish Hill", "North Side", "Allegheny West", "Brighton Heights", "Brookline", "Beechview", "Mount Washington", "South Side Flats", "Carrick", "Overbrook", "Greenfield", "Hazelwood", "East Liberty"],
    zipSummary: "48 ZIP codes across Pittsburgh",
    problemsHeading: "Garage Door Problems We Repair in Pittsburgh",
    problemsIntro: "Steep driveways, older housing and four hard seasons produce the failures Pittsburgh homeowners call us about most:",
    problems: [
      { title: "Broken Springs on Cold Mornings", text: "Torsion springs carry most of your door's weight, and fatigued steel often snaps during a cold snap — usually with a loud bang from the garage. The door then feels impossibly heavy or will not move at all. Springs are wound under high tension, so replacement is a technician's job, not a DIY one." },
      { title: "Salt and Rust on Cables and Hardware", text: "Winter road salt rides in on your car and settles on cables, hinges and roller stems. Frayed, rusted cables can let one side of the door drop without warning, and corroded bottom panels weaken the door where it meets the floor. Early repair beats a door hanging crooked." },
      { title: "Doors Straining on Steep Driveways", text: "Many Pittsburgh garages open onto sloped aprons, so a door that is slightly out of balance or a track that has shifted makes the opener labour on every cycle. Testing balance, rollers and track alignment together finds why the door shudders or reverses." },
      { title: "Opener and Sensor Faults", text: "Ageing openers, worn drive gears and misaligned safety sensors are common in older homes. If the door reverses partway, ignores the remote, or the opener hums without moving the door, we test the opener and the door separately to pinpoint the fault." },
      { title: "Worn Seals and Draughty Gaps", text: "Flattened bottom seals and tired weatherstripping let cold air, water and pests under the door — a real issue when the garage sits beneath living space, as it often does here. New seals and panel repairs restore a snug close." }
    ],
    servicesIntro: "Every Pittsburgh visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Pittsburgh include:",
    services: garageServices,
    localHeading: "Serving Pittsburgh Homeowners, Hill to Hill",
    localParagraphs: [
      "Pittsburgh's neighbourhoods hold every kind of garage: narrow single doors under rowhouses in Lawrenceville and Polish Hill, detached garages behind homes in Brookline and Beechview, and larger attached garages in Squirrel Hill and Shadyside. Each setup stresses springs and openers differently, and our technicians work on all of them.",
      "Our Pittsburgh coverage spans 48 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of Pittsburgh do you cover for garage door repair?", answer: "We cover 48 Pittsburgh ZIP codes, including Lawrenceville, Shadyside, Squirrel Hill, Oakland, Bloomfield, the North Side, Brookline, Beechview, Mount Washington, the South Side, Carrick and Greenfield. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door spring snapped. Can I still open the door?", answer: "Please do not try to lift it by hand — without the spring, the door's full weight is on you, and it can come down hard. Leave it closed, keep people and pets clear, and book an appointment on this page or call (737) 347-0061. Our booking form includes an Emergency Service option if your car is trapped inside." },
      couponFaq,
      bookingFaq("Pittsburgh", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "missouri",
    stateName: "Missouri",
    stateAbbr: "MO",
    citySlug: "st-louis",
    cityName: "St. Louis",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in St. Louis, MO",
    description:
      "Garage door repair in St. Louis, MO — springs, cables, openers, tracks and panels repaired across 47 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "St. Louis weather swings hard — humid summers, ice storms, and spring storm season — and garage doors feel every swing. Heat expands, cold contracts, and wind-driven rain finds every weak seal and rusted hinge.",
      "Home Fix Solution provides garage door repair across 47 St. Louis ZIP codes, from Soulard and Benton Park to Dogtown, Clifton Heights and the neighbourhoods along the river. Our technicians find the actual fault, explain your options clearly, and repair the door so it opens smoothly and closes securely.",
      "Stuck door, snapped spring, or an opener that has given up? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown St. Louis", "Soulard", "Benton Park", "Lafayette Square", "The Hill", "Dogtown", "Clifton Heights", "Tower Grove South", "Shaw", "Central West End", "Midtown", "Old North St. Louis", "Marine Villa", "Dutchtown", "Bevo Mill", "Holly Hills", "Boulevard Heights", "St. Louis Hills", "Lindenwood Park", "Lindenwood"],
    zipSummary: "47 ZIP codes across St. Louis",
    problemsHeading: "Garage Door Problems We Repair in St. Louis",
    problemsIntro: "Brick homes, alley garages and Midwest weather combine into a familiar list of failures:",
    problems: [
      { title: "Snapped Springs", text: "Springs do the heavy lifting every time your door moves, and years of cycling plus temperature swings eventually fatigue the steel. A broken spring leaves the door too heavy to lift safely. Replacement under tension is technician work — we match the spring to your door's weight and size." },
      { title: "Storm and Wind Damage", text: "Spring and summer storms can dent panels, bend tracks and knock doors out of alignment. A door that rubs, shakes or hangs unevenly after a storm needs its tracks, rollers and cables checked before the damage spreads to the opener." },
      { title: "Humidity, Rust and Frayed Cables", text: "River-city humidity rusts cables, hinges and roller stems, especially in detached alley garages that never fully dry out. A frayed cable can fail suddenly and drop one side of the door, so visible rust is worth a prompt inspection." },
      { title: "Opener Failures", text: "Worn gears, tired motors and storm-related power surges all show up as an opener that hums, reverses or ignores the remote. We test the door's balance and the opener separately so you only replace what has actually failed." },
      { title: "Ice, Seals and Bottom Panels", text: "Ice storms freeze bottom seals to the concrete, and forcing the door tears the seal or strains the motor. Flattened seals also let in water and cold all winter. We replace seals and repair bottom panels so the door closes snugly." }
    ],
    servicesIntro: "Every St. Louis visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in St. Louis include:",
    services: garageServices,
    localHeading: "Serving St. Louis Homeowners, Alley to Avenue",
    localParagraphs: [
      "From the brick alley garages of Soulard and Benton Park to attached garages in St. Louis Hills and Lindenwood Park, the city's doors range from century-old hardware to modern insulated sections. Older doors need careful balancing; newer, heavier doors demand more from springs and openers.",
      "Our St. Louis coverage spans 47 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      { question: "Which parts of St. Louis do you cover for garage door repair?", answer: "We cover 47 St. Louis ZIP codes, including Soulard, Benton Park, Lafayette Square, The Hill, Dogtown, Tower Grove South, Shaw, the Central West End, Dutchtown, Bevo Mill, Holly Hills and St. Louis Hills. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "A storm bent my garage door track. Can it be repaired?", answer: "Often, yes. Minor bends and misalignment can be corrected and the rollers, cables and opener checked for knock-on damage. If a track or panel is too damaged to run safely, we will explain replacement options before doing any work. Book online or call (737) 347-0061 to arrange a visit." },
      couponFaq,
      bookingFaq("St. Louis", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "oklahoma",
    stateName: "Oklahoma",
    stateAbbr: "OK",
    citySlug: "oklahoma-city",
    cityName: "Oklahoma City",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Oklahoma City, OK",
    description:
      "Garage door repair in Oklahoma City, OK — broken springs, cables and openers fixed across 46 ZIP codes. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Oklahoma City garages face some of the toughest conditions in the country: severe spring storms, hail, high winds, blazing summers and sudden winter freezes. Doors here take a beating, and small faults turn into stuck doors fast.",
      "Home Fix Solution provides garage door repair across 46 Oklahoma City ZIP codes, from the Paseo and Mesta Park to South Oklahoma City and the neighbourhoods around Lake Hefner. Our technicians diagnose springs, cables, tracks, panels and openers, explain your options, and get your door running safely again.",
      "Door stuck, storm-damaged, or refusing to close before the next round of weather? Book a two-hour slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Oklahoma City", "Bricktown", "Mesta Park", "The Paseo", "Heritage Hills", "Crown Heights", "Nichols Hills area", "The Village area", "Lake Hefner", "Quail Creek", "Gaillardia area", "Bethany area", "Warr Acres area", "Yukon area", "Mustang area", "South Oklahoma City", "Capitol Hill", "Stockyards City", "Del City area", "Midwest City area"],
    zipSummary: "46 ZIP codes across Oklahoma City",
    problemsHeading: "Garage Door Problems We Repair in Oklahoma City",
    problemsIntro: "Storm season, hail and temperature extremes drive most of the calls we take here:",
    problems: [
      { title: "Hail and Storm Damage", text: "Hail dents panels and storm winds can bow a door, bend tracks or tear weatherstripping loose. Even cosmetic-looking damage can throw the door out of balance, so a post-storm inspection of panels, tracks, rollers and cables is worthwhile." },
      { title: "Broken Springs", text: "Extreme heat and cold cycles fatigue spring steel, and a snapped spring leaves the door too heavy to lift or stuck halfway. Because springs are under high tension, safe replacement needs the right tools and a spring matched to your door." },
      { title: "Wind-Loaded Doors That Will Not Seal", text: "Oklahoma wind pushes against large door sections and finds every gap. Worn seals, bent panels and misaligned tracks let in dust, rain and cold air. We straighten, reseal and rebalance doors so they close evenly against the frame." },
      { title: "Opener and Power-Surge Faults", text: "Storm-season surges damage opener circuit boards, and dust and heat shorten motor life. If the opener reverses, grinds or stops responding, we test door and opener separately to find the real fault." },
      { title: "Dust, Worn Rollers and Noisy Doors", text: "Wind-blown dust works into rollers, hinges and tracks, making doors shake, squeal and wear unevenly. Worn rollers and loose hardware are simple to address during an inspection and prevent bigger failures." }
    ],
    servicesIntro: "Every Oklahoma City visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Oklahoma City include:",
    services: garageServices,
    localHeading: "Serving Oklahoma City Homeowners Through Storm Season",
    localParagraphs: [
      "From historic homes in Heritage Hills and Mesta Park to newer neighbourhoods around Lake Hefner and Quail Creek, Oklahoma City garages range from single detached doors to wide double doors that catch the full force of the wind. Larger doors place heavier demands on springs, cables and openers — especially in storm season.",
      "Our Oklahoma City coverage spans 46 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Emergency Garage Door Repair",
    faqs: [
      { question: "Which parts of Oklahoma City do you cover for garage door repair?", answer: "We cover 46 Oklahoma City ZIP codes, including Downtown, Bricktown, Mesta Park, the Paseo, Heritage Hills, Crown Heights, the Lake Hefner and Quail Creek areas, Capitol Hill, Stockyards City and South Oklahoma City. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "Hail dented my garage door. Does it need replacing?", answer: "Not always. If the dents are cosmetic and the door still runs true, repair or panel work may be enough. If panels are creased, tracks bent or the door is out of balance, we will explain the options and costs before any work. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Oklahoma City", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "washington",
    stateName: "Washington",
    stateAbbr: "WA",
    citySlug: "seattle",
    cityName: "Seattle",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Seattle, WA",
    description:
      "Garage door repair in Seattle, WA — springs, cables, openers and tracks repaired across 42 ZIP codes. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Seattle's long wet season is hard on garage doors: constant moisture rusts cables and hinges, swells wooden sections, and creeps into opener electronics. Add steep driveways and tight alley garages, and doors here need proper balancing to run well.",
      "Home Fix Solution provides garage door repair across 42 Seattle ZIP codes, from Ballard and Fremont to West Seattle, Rainier Valley and Lake City. Our technicians diagnose the actual failure, explain your options clearly, and repair the system so it runs quietly and safely.",
      "Door stuck, noisy, or letting the rain in? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Seattle", "Ballard", "Fremont", "Wallingford", "Green Lake", "University District", "Capitol Hill", "Queen Anne", "Magnolia", "West Seattle", "Alki", "Georgetown", "Beacon Hill", "Columbia City", "Rainier Valley", "Lake City", "Northgate", "Greenwood", "Phinney Ridge", "Interbay"],
    zipSummary: "42 ZIP codes across Seattle",
    problemsHeading: "Garage Door Problems We Repair in Seattle",
    problemsIntro: "Moisture, hills and older housing stock shape the failures Seattle homeowners see most:",
    problems: [
      { title: "Rust, Frayed Cables and Corroded Hardware", text: "Months of damp air rust cables, springs, hinges and roller stems — especially in detached and alley garages. A frayed cable can snap and drop one side of the door, so visible corrosion is a reason to book an inspection promptly." },
      { title: "Broken Springs", text: "Springs cycle every time the door moves, and corrosion pits the steel until it snaps, often without warning. The door then will not lift or feels dangerously heavy. Safe replacement needs tension tools and a correctly matched spring." },
      { title: "Swollen, Heavy Wooden Doors", text: "Older wooden doors absorb moisture, gain weight and drag on their tracks, straining the opener and wearing rollers. Rebalancing, hardware renewal and seal work can restore smooth running — or we will advise honestly if the door is beyond repair." },
      { title: "Opener and Sensor Trouble", text: "Damp garages corrode sensor wiring and opener boards, causing reversals, phantom openings or a dead remote response. We test sensors, wiring, motor and door balance to find which part has actually failed." },
      { title: "Water Ingress and Worn Seals", text: "Flattened bottom seals and tired weatherstripping let wind-driven rain under the door, soaking stored items and rusting the bottom panel. New seals and panel repairs keep the weather where it belongs." }
    ],
    servicesIntro: "Every Seattle visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Seattle include:",
    services: garageServices,
    localHeading: "Serving Seattle Homeowners, Sound to Lake",
    localParagraphs: [
      "Seattle garages range from alley doors behind Ballard and Wallingford craftsman homes to attached garages in West Seattle and Lake City. Narrow openings, steep aprons and damp detached structures each create their own wear patterns, and our technicians work on all of them.",
      "Our Seattle coverage spans 42 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Opener Installation",
    faqs: [
      { question: "Which parts of Seattle do you cover for garage door repair?", answer: "We cover 42 Seattle ZIP codes, including Ballard, Fremont, Wallingford, Green Lake, the University District, Capitol Hill, Queen Anne, Magnolia, West Seattle, Beacon Hill, Columbia City, Rainier Valley, Lake City and Greenwood. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My wooden garage door has become very heavy. Can it be fixed?", answer: "Often, yes. Moisture-swollen sections, worn rollers and tired springs all add drag; rebalancing the door and renewing hardware can make it run smoothly again. If the wood itself has rotted or split, we will explain replacement options before any work. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Seattle", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "maryland",
    stateName: "Maryland",
    stateAbbr: "MD",
    citySlug: "baltimore",
    cityName: "Baltimore",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Baltimore, MD",
    description:
      "Garage door repair in Baltimore, MD — broken springs, cables, openers and tracks fixed across 41 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Baltimore's rowhouses, alley garages and humid summers put garage doors through a lot: moisture rusts hardware, summer heat strains openers, and winter freezes expose worn springs and seals.",
      "Home Fix Solution provides garage door repair across 41 Baltimore ZIP codes, from Hampden and Roland Park to Canton, Federal Hill and Lauraville. Our technicians diagnose the real fault — spring, cable, roller, track, panel or opener — and explain your options before repairing the door.",
      "Whether your door is stuck shut, hanging crooked or grinding open, book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Baltimore", "Federal Hill", "Canton", "Fells Point", "Hampden", "Roland Park", "Mount Washington", "Charles Village", "Waverly", "Lauraville", "Hamilton", "Overlea area", "Highlandtown", "Patterson Park", "Locust Point", "Pigtown", "Bolton Hill", "Reservoir Hill", "Govans", "Belair-Edison"],
    zipSummary: "41 ZIP codes across Baltimore",
    problemsHeading: "Garage Door Problems We Repair in Baltimore",
    problemsIntro: "Alley garages, humidity and older doors produce a familiar pattern of failures:",
    problems: [
      { title: "Broken Springs", text: "Springs carry most of the door's weight and fatigue with every cycle; humid, rust-pitted steel snaps sooner. A broken spring leaves the door too heavy to lift safely, and replacement under tension is a technician's job with the right tools." },
      { title: "Rust and Frayed Cables", text: "Chesapeake humidity rusts cables, hinges and roller stems, especially in detached alley garages. A frayed cable can fail suddenly and drop one side of the door, so visible rust or broken strands mean it is time for an inspection." },
      { title: "Tight Alley Doors and Bent Tracks", text: "Narrow alley openings leave little margin for error — a clipped track or shifted roller makes the door rub, shake or jam. We realign tracks, renew worn rollers and rebalance the door so it runs true in a tight space." },
      { title: "Opener and Sensor Faults", text: "Ageing openers, worn gears and misaligned safety sensors cause reversals, grinding and dead remotes. Testing the door's balance and the opener separately shows whether repair or replacement makes sense." },
      { title: "Worn Seals and Water Ingress", text: "Flattened bottom seals let in rain, cold air and pests — a real problem for garages used as workshops or storage. New seals and bottom-panel repairs restore a snug, even close." }
    ],
    servicesIntro: "Every Baltimore visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Baltimore include:",
    services: garageServices,
    localHeading: "Serving Baltimore Homeowners, Rowhouse to Suburb",
    localParagraphs: [
      "From alley garages behind Canton and Highlandtown rowhouses to attached garages in Roland Park, Mount Washington and Hamilton, Baltimore doors range from narrow single openings to wide modern sections. Each needs correct spring tension and alignment to run safely.",
      "Our Baltimore coverage spans 41 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Cable Repair",
    faqs: [
      { question: "Which parts of Baltimore do you cover for garage door repair?", answer: "We cover 41 Baltimore ZIP codes, including Federal Hill, Canton, Fells Point, Hampden, Roland Park, Mount Washington, Charles Village, Waverly, Lauraville, Hamilton, Highlandtown, Patterson Park, Locust Point and Belair-Edison. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My alley garage door cable looks frayed. Is it urgent?", answer: "Yes — a frayed cable can snap without warning and drop one side of the door, which can bend tracks and panels or injure someone nearby. Avoid using the door if you can, and book an appointment on this page or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Baltimore", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "michigan",
    stateName: "Michigan",
    stateAbbr: "MI",
    citySlug: "detroit",
    cityName: "Detroit",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Detroit, MI",
    description:
      "Garage door repair in Detroit, MI — springs, cables, openers, tracks and panels repaired across 39 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Detroit winters are the real test of a garage door: lake-influenced snow, deep freezes, road salt and spring thaws all attack springs, cables and seals. A door that limps through autumn often fails on the coldest morning of the year.",
      "Home Fix Solution provides garage door repair across 39 Detroit ZIP codes, from Midtown and Corktown to Palmer Woods, East English Village and Southwest Detroit. Our technicians find the actual failure, explain your options clearly, and repair the door so it runs safely in any weather.",
      "Door frozen shut, spring snapped, or opener straining? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Detroit", "Midtown", "Corktown", "Woodbridge", "Palmer Woods", "Sherwood Forest", "University District", "East English Village", "Morningside", "Indian Village", "Lafayette Park", "Southwest Detroit", "Mexicantown", "Springwells", "Warrendale", "Roselawn", "Bagley", "Northwest Detroit", "Rosedale Park", "Grandmont"],
    zipSummary: "39 ZIP codes across Detroit",
    problemsHeading: "Garage Door Problems We Repair in Detroit",
    problemsIntro: "Hard winters and older housing stock combine into the failures Detroit homeowners know well:",
    problems: [
      { title: "Broken Springs in Freezing Weather", text: "Cold, fatigued spring steel is prone to snapping just when you need the car out. Without the spring the door is too heavy to lift safely, and replacement under high tension needs a technician with the right tools and a correctly matched spring." },
      { title: "Salt, Rust and Frayed Cables", text: "Road salt tracked into the garage corrodes cables, hinges, roller stems and bottom panels. A rusted cable can let one side of the door drop, and a corroded bottom section weakens the door where it meets the floor." },
      { title: "Doors Frozen Down", text: "Meltwater refreezing under the bottom seal can hold a door fast. Forcing it with the opener tears seals and strains motors. We free doors safely and check seals and thresholds so they close cleanly next time." },
      { title: "Opener Strain and Sensor Trouble", text: "A stiff, icy or out-of-balance door makes the opener work far harder than it should, and cold exposes weak motors and ageing boards. Testing door and opener separately shows where the fault really lies." },
      { title: "Worn Seals and Wind Gaps", text: "Flattened seals let winter wind and snow under the door — costly when the garage shares a wall with heated rooms. New seals and panel repairs restore a snug close and protect what is stored inside." }
    ],
    servicesIntro: "Every Detroit visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Detroit include:",
    services: garageServices,
    localHeading: "Serving Detroit Homeowners Through Michigan Winters",
    localParagraphs: [
      "Detroit's neighbourhoods hold everything from detached garages behind Corktown and Woodbridge homes to attached garages in Palmer Woods, Rosedale Park and East English Village. Older doors often carry decades-old hardware; larger attached doors place heavier demands on springs and openers.",
      "Our Detroit coverage spans 39 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Installation",
    faqs: [
      { question: "Which parts of Detroit do you cover for garage door repair?", answer: "We cover 39 Detroit ZIP codes, including Midtown, Corktown, Woodbridge, Palmer Woods, Sherwood Forest, the University District, East English Village, Indian Village, Southwest Detroit, Warrendale, Rosedale Park and Grandmont. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door is frozen shut. What should I do?", answer: "Avoid repeatedly running the opener against a frozen door, and do not force a heavy door up by hand in case a spring or cable has failed. Clear loose snow from the base if you can do so safely, then book on this page or call (737) 347-0061. Our booking form includes an Emergency Service option if your car is trapped." },
      couponFaq,
      bookingFaq("Detroit", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "indiana",
    stateName: "Indiana",
    stateAbbr: "IN",
    citySlug: "indianapolis",
    cityName: "Indianapolis",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Indianapolis, IN",
    description:
      "Garage door repair in Indianapolis, IN — broken springs, cables and openers fixed across 38 ZIP codes. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Indianapolis garage doors cycle through humid summers, storm season and properly cold winters. That swing fatigues springs, rusts hardware and exposes worn rollers and seals — usually at the least convenient moment.",
      "Home Fix Solution provides garage door repair across 38 Indianapolis ZIP codes, from Broad Ripple and Meridian-Kessler to Irvington, Fountain Square and the south side. Our technicians diagnose the real failure, explain your options, and repair the door so it runs smoothly and closes securely.",
      "Stuck door, snapped spring, or an opener that has stopped responding? Book a two-hour slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Indianapolis", "Broad Ripple", "Meridian-Kessler", "Butler-Tarkington", "Irvington", "Fountain Square", "Bates-Hendricks", "Garfield Park", "Beech Grove area", "Southport area", "Perry Township", "Decatur Township", "Wayne Township", "Pike Township", "Washington Township", "Lawrence area", "Warren Township", "Franklin Township", "Eagle Creek", "Speedway area"],
    zipSummary: "38 ZIP codes across Indianapolis",
    problemsHeading: "Garage Door Problems We Repair in Indianapolis",
    problemsIntro: "Four-season weather and busy family garages drive most repair calls here:",
    problems: [
      { title: "Broken Springs", text: "Springs do the heavy lifting on every cycle, and temperature swings fatigue the steel until it snaps — often on a cold morning. The door then will not lift or feels dangerously heavy. Safe replacement needs tension tools and a spring matched to your door." },
      { title: "Storm Damage and Bent Tracks", text: "Spring storms and high winds dent panels, bend tracks and knock doors out of alignment. A door that rubs or hangs unevenly after a storm needs tracks, rollers and cables checked before the opener is damaged too." },
      { title: "Rust and Frayed Cables", text: "Humidity and winter salt rust cables, hinges and roller stems. A frayed cable can fail suddenly and drop one side of the door, so visible rust or broken strands are a prompt to book an inspection." },
      { title: "Opener and Sensor Faults", text: "Worn gears, tired motors and misaligned safety sensors cause reversals, grinding and dead remotes. We test the door's balance and the opener separately so you only replace what has failed." },
      { title: "Worn Seals and Draughts", text: "Flattened bottom seals let cold air, water and pests under the door all winter. New seals and bottom-panel repairs restore a snug close and protect stored items and pipes." }
    ],
    servicesIntro: "Every Indianapolis visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Indianapolis include:",
    services: garageServices,
    localHeading: "Serving Indianapolis Homeowners, Township to Township",
    localParagraphs: [
      "From detached garages behind Irvington and Fountain Square homes to large attached garages across Perry, Pike and Washington townships, Indianapolis doors range from single wooden sections to wide insulated doubles. Heavier doors demand more from springs, cables and openers, especially in winter.",
      "Our Indianapolis coverage spans 38 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of Indianapolis do you cover for garage door repair?", answer: "We cover 38 Indianapolis ZIP codes, including Broad Ripple, Meridian-Kessler, Butler-Tarkington, Irvington, Fountain Square, Garfield Park, and the Perry, Decatur, Wayne, Pike, Washington, Warren and Franklin township areas. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My opener runs but the door does not move. What is wrong?", answer: "Common causes are a broken spring, a snapped cable, or a worn opener gear — and running the opener repeatedly can make the damage worse. Leave the door closed and book an appointment on this page or call (737) 347-0061, and a technician will test the door and opener separately." },
      couponFaq,
      bookingFaq("Indianapolis", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "florida",
    stateName: "Florida",
    stateAbbr: "FL",
    citySlug: "jacksonville",
    cityName: "Jacksonville",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Jacksonville, FL",
    description:
      "Garage door repair in Jacksonville, FL — springs, cables, openers and storm-damaged doors fixed across 36 ZIP codes. Call (737) 347-0061 today.",
    heroImage: garageImage,
    intro: [
      "Jacksonville garages face salt air, year-round humidity, intense summer heat and Atlantic storm season. Hardware rusts faster here, seals perish in the sun, and storm winds test every panel and track.",
      "Home Fix Solution provides garage door repair across 36 Jacksonville ZIP codes, from Riverside and San Marco to Mandarin, Arlington and the Beaches side of the city. Our technicians diagnose springs, cables, rollers, tracks, panels and openers, explain your options, and repair the door so it runs safely.",
      "Door stuck, storm-bent, or refusing to seal against the weather? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Jacksonville", "Riverside", "Avondale", "San Marco", "San Jose", "Mandarin", "Arlington", "Southside", "Baymeadows", "Deerwood", "Intracoastal West", "Northside", "Oceanway", "Murray Hill", "Springfield", "Durkeeville", "Westside", "Ortega", "Lakeshore", "Cedar Hills"],
    zipSummary: "36 ZIP codes across Jacksonville",
    problemsHeading: "Garage Door Problems We Repair in Jacksonville",
    problemsIntro: "Salt air, humidity and storm season shape the failures Jacksonville homeowners see most:",
    problems: [
      { title: "Rust and Corrosion from Salt Air", text: "Coastal air rusts springs, cables, hinges and roller stems far faster than inland. Corroded cables fray and can snap, dropping one side of the door, and rusted bottom panels weaken the door where it meets the floor." },
      { title: "Broken Springs", text: "Heat, humidity and constant cycling fatigue spring steel until it snaps, leaving the door too heavy to lift or stuck halfway. Replacement under high tension is technician work, with a spring matched to your door's weight." },
      { title: "Storm and Wind Damage", text: "Tropical storms and nor'easters dent panels, bend tracks and tear weatherstripping. A door that shakes, rubs or will not seal after a storm needs its panels, tracks, rollers and cables inspected before further damage occurs." },
      { title: "Opener Faults and Surge Damage", text: "Storm-season power surges damage opener boards, and heat shortens motor life. If the opener reverses, grinds or ignores the remote, we test door and opener separately to find the real fault." },
      { title: "Perished Seals and Water Ingress", text: "Sun and humidity perish bottom seals and weatherstripping, letting wind-driven rain, insects and hot air into the garage. New seals and panel repairs restore a snug, even close." }
    ],
    servicesIntro: "Every Jacksonville visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Jacksonville include:",
    services: garageServices,
    localHeading: "Serving Jacksonville Homeowners, River to Coast",
    localParagraphs: [
      "Jacksonville is a spread-out city: historic homes in Riverside, Avondale and Springfield, riverfront neighbourhoods in San Marco and Ortega, and newer communities across Mandarin, Southside and Arlington. Doors closer to the coast fight salt corrosion; larger suburban doors place heavier loads on springs and openers.",
      "Our Jacksonville coverage spans 36 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Emergency Garage Door Repair",
    faqs: [
      { question: "Which parts of Jacksonville do you cover for garage door repair?", answer: "We cover 36 Jacksonville ZIP codes, including Riverside, Avondale, San Marco, San Jose, Mandarin, Arlington, Southside, Baymeadows, Deerwood, Intracoastal West, Northside, Murray Hill, Springfield, Ortega and the Westside. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "Salt air has rusted my garage door hardware. What can be done?", answer: "Rusted cables, hinges, rollers and springs can be replaced individually, and the door rebalanced so it runs smoothly again. If panels themselves are corroded through, we will explain repair versus replacement options before any work. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Jacksonville", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "california",
    stateName: "California",
    stateAbbr: "CA",
    citySlug: "san-diego",
    cityName: "San Diego",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in San Diego, CA",
    description:
      "Garage door repair in San Diego, CA — springs, cables, openers and tracks fixed across 36 ZIP codes. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "San Diego's mild climate is kind to people and quietly hard on garage doors. Salt air off the Pacific, morning marine layer, and strong afternoon sun corrode cables, dry out seals and fade panels, while doors cycle several times a day for surfboards, bikes and the school run.",
      "Home Fix Solution provides garage door repair across 36 San Diego ZIP codes, from La Jolla and Pacific Beach to Mira Mesa, Scripps Ranch and North Park. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door stuck before a beach day or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown San Diego", "La Jolla", "Pacific Beach", "Ocean Beach", "Point Loma", "Clairemont", "Mira Mesa", "Rancho Bernardo", "Scripps Ranch", "Carmel Valley", "North Park", "South Park", "Hillcrest", "University Heights", "Normal Heights", "Kensington", "College Area", "Mission Valley", "Linda Vista", "Serra Mesa"],
    zipSummary: "36 ZIP codes across San Diego",
    problemsHeading: "Garage Door Problems We Repair in San Diego",
    problemsIntro: "Coastal air, sun and year-round daily use produce the failures San Diego homeowners mention most:",
    problems: [
      { title: "Salt-Air Corrosion on Cables and Springs", text: "Homes near the coast see cables, springs and hinge pins rust well before inland doors do. Pitted spring steel snaps without much warning, and a frayed cable can let one side of the door drop. Visible rust on moving hardware is worth an inspection before it fails." },
      { title: "Broken Torsion Springs", text: "A spring carries most of the door's weight on every cycle, so thousands of openings eventually fatigue the steel. When it breaks, the door feels impossibly heavy or will not move at all. Because springs are wound under high tension, replacement belongs to a technician with the right tools." },
      { title: "Sun-Perished Seals and Weatherstripping", text: "Strong sun cracks bottom seals and side weatherstripping, letting in dust, insects and marine-layer damp. A flattened seal also leaves a visible gap of light under the door. New seals restore a snug close and help keep the garage cleaner." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." },
      { title: "Noisy Rollers and Worn Hinges", text: "Dry, worn rollers and loose hinges make a door rattle and shudder, especially on older sections in North Park, Kensington and the College Area. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." }
    ],
    servicesIntro: "Every San Diego visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in San Diego include:",
    services: garageServices,
    localHeading: "Serving San Diego Homeowners, Coast to Canyon",
    localParagraphs: [
      "San Diego garages range from narrow beach-cottage doors in Pacific Beach and Ocean Beach to wide double doors in Mira Mesa, Rancho Bernardo and Carmel Valley. Coastal doors fight corrosion; larger suburban doors put heavier loads on springs, cables and openers, and both need correct balance to run safely.",
      "Our San Diego coverage spans 36 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of San Diego do you cover for garage door repair?", answer: "We cover 36 San Diego ZIP codes, including La Jolla, Pacific Beach, Ocean Beach, Point Loma, Clairemont, Mira Mesa, Rancho Bernardo, Scripps Ranch, Carmel Valley, North Park, Hillcrest, Kensington, the College Area, Mission Valley and Serra Mesa. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "Salt air has rusted my garage door cables. Should I keep using the door?", answer: "If strands are broken or the cable looks frayed, avoid using the door if you can — a failing cable can snap and drop one side, bending tracks and panels. Book an appointment on this page or call (737) 347-0061 and a technician will inspect the cables, springs and rollers together." },
      couponFaq,
      bookingFaq("San Diego", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "oregon",
    stateName: "Oregon",
    stateAbbr: "OR",
    citySlug: "portland",
    cityName: "Portland",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Portland, OR",
    description:
      "Garage door repair in Portland, OR — broken springs, cables, openers and tracks fixed across 36 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Portland's long rainy season soaks everything it touches, garage doors included. Months of damp rust cables and hinges, swell older wooden sections, and creep into opener wiring, while the east side's older homes carry hardware that has cycled for decades.",
      "Home Fix Solution provides garage door repair across 36 Portland ZIP codes, from St. Johns and Kenton to Sellwood-Moreland, Laurelhurst and the Alberta Arts District. Our technicians find the real failure, explain your options clearly, and repair the system so it runs quietly and safely.",
      "Door dragging, dripping or refusing to close against the rain? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Portland", "Pearl District", "Northwest District", "St. Johns", "Kenton", "University Park", "Overlook", "Arbor Lodge", "Piedmont", "Woodlawn", "Concordia", "Cully", "Rose City Park", "Laurelhurst", "Mt. Tabor", "Richmond", "Hosford-Abernethy", "Brooklyn", "Sellwood-Moreland", "Eastmoreland"],
    zipSummary: "36 ZIP codes across Portland",
    problemsHeading: "Garage Door Problems We Repair in Portland",
    problemsIntro: "Damp winters, older housing and alley garages shape the failures Portland homeowners see most:",
    problems: [
      { title: "Rust and Frayed Cables", text: "Persistent moisture rusts cables, springs and roller stems, especially in detached garages that never fully dry out. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Swollen, Heavy Wooden Doors", text: "Older wooden sections absorb rain-season moisture, gain weight and drag on their tracks, straining springs and openers. Rebalancing the door and renewing rollers and hardware can restore smooth running, or we will advise honestly if sections have rotted beyond repair." },
      { title: "Broken Springs", text: "Corrosion pits spring steel while every cycle fatigues it, until the spring snaps — often with a bang that carries through the house. Without it the door is too heavy to lift safely, and replacement under tension needs a technician and a correctly matched spring." },
      { title: "Water Under the Door", text: "Flattened bottom seals and tired weatherstripping let wind-driven rain sheet under the door, soaking stored boxes and rusting the bottom panel. New seals and panel repairs keep Portland weather on the outside where it belongs." },
      { title: "Opener and Sensor Trouble in Damp Garages", text: "Moisture corrodes safety-sensor wiring and opener circuit boards, causing reversals, phantom stops or a dead response to the remote control. We test sensors, wiring, motor and door balance to pinpoint which part has failed." }
    ],
    servicesIntro: "Every Portland visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Portland include:",
    services: garageServices,
    localHeading: "Serving Portland Homeowners, River to Rose City",
    localParagraphs: [
      "Portland garages range from alley doors behind Richmond and Hosford-Abernethy bungalows to attached garages in Rose City Park, Cully and Sellwood-Moreland. Narrow openings, damp detached structures and heavier modern sections each wear springs and openers in their own way, and our technicians work on all of them.",
      "Our Portland coverage spans 36 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      { question: "Which parts of Portland do you cover for garage door repair?", answer: "We cover 36 Portland ZIP codes, including St. Johns, Kenton, Overlook, Arbor Lodge, Piedmont, Woodlawn, Concordia, Cully, Rose City Park, Laurelhurst, Mt. Tabor, Richmond, Brooklyn, Sellwood-Moreland and Eastmoreland. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "Rain keeps getting under my garage door. Can that be fixed?", answer: "Usually, yes. A flattened or torn bottom seal, worn weatherstripping or a door that closes unevenly are the common causes, and all can be addressed during a visit. If the bottom panel itself has rusted or rotted, we will explain the repair options before any work. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Portland", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    citySlug: "fort-worth",
    cityName: "Fort Worth",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Fort Worth, TX",
    description:
      "Garage door repair in Fort Worth, TX — springs, cables, openers and storm-damaged doors fixed across 36 ZIP codes. Call (737) 347-0061 today.",
    heroImage: garageImage,
    intro: [
      "Fort Worth garages bake through long Texas summers, then take spring storm season head-on — hail, high wind and driving rain, followed by the occasional hard winter freeze. Doors here cycle constantly and the hardware feels every extreme.",
      "Home Fix Solution provides garage door repair across 36 Fort Worth ZIP codes, from the Near Southside and Fairmount to Arlington Heights, Ridglea Hills and Meadowbrook. Our technicians diagnose springs, cables, tracks, panels and openers, explain your options, and get the door running safely again.",
      "Door stuck in the heat, storm-bent, or refusing to seal? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Fort Worth", "Near Southside", "Fairmount", "Mistletoe Heights", "Ryan Place", "Berkeley Place", "Arlington Heights", "Cultural District", "West 7th", "Camp Bowie", "Ridglea Hills", "Ridgmar", "Wedgwood", "South Hills", "Meadowbrook", "Eastern Hills", "Woodhaven", "Handley", "Polytechnic Heights", "Diamond Hill"],
    zipSummary: "36 ZIP codes across Fort Worth",
    problemsHeading: "Garage Door Problems We Repair in Fort Worth",
    problemsIntro: "Heat, hail and storm season drive most of the repair calls we take in Fort Worth:",
    problems: [
      { title: "Heat-Strained Openers", text: "A garage that sits above 100 degrees all afternoon is hard on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing — or straining against a door that is out of balance. We test both separately to find the truth." },
      { title: "Broken Springs", text: "Years of cycling plus sharp temperature swings fatigue spring steel until it snaps, leaving the door too heavy to lift or stuck halfway. Springs are wound under high tension, so safe replacement needs a technician and a spring matched to your door's weight." },
      { title: "Hail and Storm Damage", text: "Spring storms dent panels, bend tracks and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Dust, Worn Rollers and Noisy Doors", text: "Wind-blown dust works into rollers, hinges and tracks, making doors shake, squeal and wear unevenly. Worn rollers and loose hardware are straightforward to renew during an inspection and prevent bigger failures later." },
      { title: "Seals That Let the Weather In", text: "Sun and heat perish bottom seals, letting hot air, dust, insects and storm rain under the door. New seals and bottom-panel repairs restore a snug, even close and make the garage noticeably more comfortable." }
    ],
    servicesIntro: "Every Fort Worth visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Fort Worth include:",
    services: garageServices,
    localHeading: "Serving Fort Worth Homeowners, Stockyards to South Hills",
    localParagraphs: [
      "From historic homes in Fairmount, Ryan Place and Mistletoe Heights to wide double doors in Ridglea Hills, Wedgwood and Woodhaven, Fort Worth garages range from narrow single openings to large sections that catch the full force of storm winds. Bigger doors demand more from springs, cables and openers, especially in summer heat.",
      "Our Fort Worth coverage spans 36 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Emergency Garage Door Repair",
    faqs: [
      { question: "Which parts of Fort Worth do you cover for garage door repair?", answer: "We cover 36 Fort Worth ZIP codes, including the Near Southside, Fairmount, Mistletoe Heights, Ryan Place, Arlington Heights, the Cultural District, West 7th, Camp Bowie, Ridglea Hills, Ridgmar, Wedgwood, South Hills, Meadowbrook, Eastern Hills, Woodhaven and Handley. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "Hail dented my garage door panels. Does the whole door need replacing?", answer: "Not always. If the dents are cosmetic and the door still runs true, panel repair or replacement of individual sections may be enough. If sections are creased or tracks are bent, we will explain the options before any work. Book online or call (737) 347-0061 to arrange an inspection." },
      couponFaq,
      bookingFaq("Fort Worth", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "ohio",
    stateName: "Ohio",
    stateAbbr: "OH",
    citySlug: "dayton",
    cityName: "Dayton",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Dayton, OH",
    description:
      "Garage door repair in Dayton, OH — broken springs, cables, openers and tracks fixed across 33 ZIP codes. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Dayton garage doors work through humid Miami Valley summers, storm season, and winters that freeze hard enough to snap tired springs. Road salt tracked in on tyres rusts hardware from the bottom up, and older neighbourhoods carry doors with decades of cycles on them.",
      "Home Fix Solution provides garage door repair across 33 Dayton ZIP codes, from the Oregon District and South Park to Belmont, Walnut Hills and Five Oaks. Our technicians identify the actual failure — spring, cable, track, panel or opener — explain your options, and repair the door so it runs safely.",
      "Door frozen shut, hanging crooked, or grinding open? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Dayton", "Oregon District", "Webster Station", "South Park", "Walnut Hills", "Belmont", "Twin Towers", "Huffman", "St. Anne's Hill", "McPherson", "Grafton Hill", "Five Oaks", "Dayton View", "College Hill", "Old North Dayton", "Riverdale", "DeWeese", "Fairview", "Santa Clara", "Patterson Park"],
    zipSummary: "33 ZIP codes across Dayton",
    problemsHeading: "Garage Door Problems We Repair in Dayton",
    problemsIntro: "Freeze-thaw winters, salt and older housing produce the failures Dayton homeowners call about most:",
    problems: [
      { title: "Springs That Snap in a Cold Snap", text: "Fatigued spring steel often lets go during the first hard freeze, usually with a loud bang from the garage. Without the spring, the door's full weight is on whoever lifts it, so leave it closed and book a technician to replace the spring safely." },
      { title: "Salt Rust on Cables and Bottom Panels", text: "Winter salt rides in on your car and settles on cables, hinges and the bottom section. Frayed, rusted cables can drop one side of the door without warning, and a corroded bottom panel weakens the door where it meets the concrete." },
      { title: "Doors Frozen to the Floor", text: "Meltwater refreezing under the bottom seal can hold a door fast on a January morning. Repeatedly running the opener against it tears seals and strains the motor. We free doors safely and check the seal and threshold so it closes cleanly next time." },
      { title: "Opener Strain and Sensor Faults", text: "A stiff, icy or out-of-balance door makes the opener labour on every cycle, and cold exposes weak motors and ageing boards. Testing the door's balance and the opener separately shows where the fault really lies." },
      { title: "Draughts and Worn Seals", text: "Flattened seals let winter wind under the door — costly when the garage shares a wall with heated rooms, as many Dayton homes do. New seals and panel repairs restore a snug close and protect what is stored inside." }
    ],
    servicesIntro: "Every Dayton visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Dayton include:",
    services: garageServices,
    localHeading: "Serving Dayton Homeowners, District to District",
    localParagraphs: [
      "Dayton's neighbourhoods hold every kind of garage: detached doors behind Oregon District and St. Anne's Hill homes, alley garages in South Park and Huffman, and larger attached garages in Belmont and Walnut Hills. Each setup stresses springs and openers differently, and our technicians work on all of them.",
      "Our Dayton coverage spans 33 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Opener Installation",
    faqs: [
      { question: "Which parts of Dayton do you cover for garage door repair?", answer: "We cover 33 Dayton ZIP codes, including the Oregon District, Webster Station, South Park, Walnut Hills, Belmont, Twin Towers, Huffman, St. Anne's Hill, Grafton Hill, Five Oaks, Dayton View, College Hill, Old North Dayton and Patterson Park. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door is frozen shut. What should I do?", answer: "Avoid repeatedly running the opener against a frozen door, and do not force a heavy door up by hand in case a spring or cable has failed. Clear loose snow from the base if you can do so safely, then book on this page or call (737) 347-0061. Our booking form includes an Emergency Service option if your car is trapped inside." },
      couponFaq,
      bookingFaq("Dayton", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "california",
    stateName: "California",
    stateAbbr: "CA",
    citySlug: "san-francisco",
    cityName: "San Francisco",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in San Francisco, CA",
    description:
      "Garage door repair in San Francisco, CA — springs, cables, openers and tracks fixed across 32 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "San Francisco garages sit under houses, at the bottom of steep driveways, and in some of the tightest openings in the country. Fog and salt air corrode hardware, hills strain openers, and many doors share space with storage, laundry and everything else city living squeezes in.",
      "Home Fix Solution provides garage door repair across 32 San Francisco ZIP codes, from the Mission and Noe Valley to the Sunset, Richmond and West Portal. Our technicians diagnose the real fault, explain your options clearly, and repair the door so it runs safely in a tight space.",
      "Door stuck on a hill, grinding, or letting the fog in? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Mission District", "Noe Valley", "Bernal Heights", "Glen Park", "Diamond Heights", "Twin Peaks", "Forest Hill", "West Portal", "Parkside", "Sunset District", "Richmond District", "Marina District", "Cow Hollow", "Pacific Heights", "Hayes Valley", "Castro", "Cole Valley", "Lakeshore", "St. Francis Wood", "Miraloma Park"],
    zipSummary: "32 ZIP codes across San Francisco",
    problemsHeading: "Garage Door Problems We Repair in San Francisco",
    problemsIntro: "Hills, fog and tight city garages combine into a familiar list of failures:",
    problems: [
      { title: "Doors Straining on Steep Driveways", text: "Many San Francisco garages open onto sloped aprons, so a door that is slightly out of balance makes the opener labour on every cycle and can roll or reverse unexpectedly. Testing balance, rollers and track alignment together finds why the door shudders or strains." },
      { title: "Fog and Salt-Air Corrosion", text: "Coastal fog rusts cables, springs, hinges and roller stems, particularly in the Sunset, Richmond and Marina. A frayed cable can snap and drop one side of the door, so visible corrosion on moving hardware deserves prompt attention." },
      { title: "Broken Springs in Tight Garages", text: "Springs fatigue with every cycle and eventually snap, leaving the door too heavy to lift — a serious problem in a low, narrow garage under the house. Replacement under high tension is technician work, with a spring matched to the door." },
      { title: "Opener and Sensor Faults", text: "Ageing openers, worn gears and misaligned safety sensors cause reversals and dead remote-control response. In cramped garages, sensors get knocked by storage and bikes more often than anywhere. We test door and opener separately to pinpoint the fault." },
      { title: "Worn Seals and Draughty Gaps", text: "Flattened bottom seals let fog, cold air and street dust under the door — noticeable when living space sits directly above the garage. New seals and panel repairs restore a snug, even close." }
    ],
    servicesIntro: "Every San Francisco visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in San Francisco include:",
    services: garageServices,
    localHeading: "Serving San Francisco Homeowners, Hill to Fog Line",
    localParagraphs: [
      "From under-house garages in Noe Valley, Bernal Heights and the Castro to row-house doors across the Sunset and Richmond, San Francisco openings are narrow, steep and heavily used. Correct spring tension and track alignment matter more here than almost anywhere, and our technicians work on all of these setups.",
      "Our San Francisco coverage spans 32 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Cable Repair",
    faqs: [
      { question: "Which parts of San Francisco do you cover for garage door repair?", answer: "We cover 32 San Francisco ZIP codes, including the Mission, Noe Valley, Bernal Heights, Glen Park, Diamond Heights, Twin Peaks, Forest Hill, West Portal, Parkside, the Sunset and Richmond districts, the Marina, Cow Hollow, Pacific Heights, Hayes Valley, the Castro and Cole Valley. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage opens onto a steep driveway and the door strains. Can that be improved?", answer: "Often, yes. A door that is out of balance, running on worn rollers or tracking slightly crooked makes the opener work far harder on a slope. An inspection of balance, rollers, cables and tracks usually finds the cause. Book online or call (737) 347-0061 to arrange a visit." },
      couponFaq,
      bookingFaq("San Francisco", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "massachusetts",
    stateName: "Massachusetts",
    stateAbbr: "MA",
    citySlug: "boston",
    cityName: "Boston",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Boston, MA",
    description:
      "Garage door repair in Boston, MA — broken springs, cables, openers and tracks fixed across 32 ZIP codes. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Boston winters test garage doors properly: nor'easters, deep freezes, road salt and spring thaws, followed by humid summers. Triple-deckers, brick rowhouses and narrow alley garages mean many doors are old, tight and worked hard.",
      "Home Fix Solution provides garage door repair across 32 Boston ZIP codes, from Dorchester and Jamaica Plain to Roslindale, West Roxbury, Brighton and Charlestown. Our technicians find the actual failure, explain your options clearly, and repair the door so it runs safely in any weather.",
      "Door frozen shut, spring snapped, or opener straining? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Back Bay", "South End", "South Boston", "Dorchester", "Jamaica Plain", "Roslindale", "West Roxbury", "Hyde Park", "Mattapan", "Roxbury", "Fenway", "Allston", "Brighton", "Charlestown", "East Boston", "North End", "Beacon Hill", "Mission Hill", "Readville", "Lower Mills"],
    zipSummary: "32 ZIP codes across Boston",
    problemsHeading: "Garage Door Problems We Repair in Boston",
    problemsIntro: "Hard winters, salt and older housing stock drive most repair calls in Boston:",
    problems: [
      { title: "Broken Springs in Freezing Weather", text: "Cold, fatigued spring steel is prone to snapping just when you need the car out for work. Without the spring the door is too heavy to lift safely, and replacement under high tension needs a technician with the right tools and a correctly matched spring." },
      { title: "Salt, Rust and Frayed Cables", text: "Road salt tracked into the garage corrodes cables, hinges, roller stems and bottom panels. A rusted cable can let one side of the door drop, and a corroded bottom section weakens the door where it meets the floor." },
      { title: "Doors Frozen Down After a Storm", text: "Meltwater refreezing under the bottom seal can hold a door fast after a nor'easter. Forcing it with the opener tears seals and strains motors. We free doors safely and check seals and thresholds so they close cleanly next time." },
      { title: "Tight Alley Doors and Bent Tracks", text: "Narrow alley and carriage-house openings in Dorchester, Jamaica Plain and Charlestown leave little margin for error — a clipped track or shifted roller makes the door rub, shake or jam. We realign tracks, renew rollers and rebalance the door." },
      { title: "Opener Strain and Worn Seals", text: "A stiff, icy door makes the opener work far harder than it should, while flattened seals let winter wind under the door. Testing door and opener separately, and renewing seals, restores a snug close and an easier cycle." }
    ],
    servicesIntro: "Every Boston visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Boston include:",
    services: garageServices,
    localHeading: "Serving Boston Homeowners, Neighbourhood to Neighbourhood",
    localParagraphs: [
      "Boston garages range from carriage-house doors in Jamaica Plain and Roslindale to attached garages in West Roxbury, Hyde Park and Brighton, and tight alley doors across Dorchester and South Boston. Older hardware and larger modern sections each need correct spring tension and alignment to run safely.",
      "Our Boston coverage spans 32 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Installation",
    faqs: [
      { question: "Which parts of Boston do you cover for garage door repair?", answer: "We cover 32 Boston ZIP codes, including the Back Bay, South End, South Boston, Dorchester, Jamaica Plain, Roslindale, West Roxbury, Hyde Park, Mattapan, Roxbury, the Fenway, Allston, Brighton, Charlestown, East Boston and Mission Hill. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door spring snapped in the cold. Can I lift the door by hand?", answer: "Please do not try — without the spring, the door's full weight is on you and it can come down hard. Leave it closed, keep people and pets clear, and book an appointment on this page or call (737) 347-0061. Our booking form includes an Emergency Service option if your car is trapped inside." },
      couponFaq,
      bookingFaq("Boston", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "arizona",
    stateName: "Arizona",
    stateAbbr: "AZ",
    citySlug: "tucson",
    cityName: "Tucson",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Tucson, AZ",
    description:
      "Garage door repair in Tucson, AZ — springs, cables, openers and sun-worn doors repaired across 31 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Tucson garages endure some of the most intense sun and heat in the country, plus monsoon storms that arrive fast and hard. Seals bake and crack, opener electronics cook, and dust works into every roller and track.",
      "Home Fix Solution provides garage door repair across 31 Tucson ZIP codes, from Armory Park and Sam Hughes to Rita Ranch, Tanque Verde and the Catalina Foothills side of the city. Our technicians diagnose the real fault, explain your options, and repair the door so it runs safely in desert conditions.",
      "Door stuck in the heat, monsoon-bent, or letting dust in? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Tucson", "Barrio Viejo", "Armory Park", "Sam Hughes", "Blenman-Elm", "Palo Verde", "Midtown Tucson", "Tanque Verde", "Rita Ranch", "Civano", "Menlo Park", "Barrio Hollywood", "Dunbar Spring", "West University", "Iron Horse", "Broadmoor-Broadway Village", "Colonia Solana", "El Encanto", "Julia Keen", "Peter Howell"],
    zipSummary: "31 ZIP codes across Tucson",
    problemsHeading: "Garage Door Problems We Repair in Tucson",
    problemsIntro: "Desert heat, sun and monsoon season shape the failures Tucson homeowners see most:",
    problems: [
      { title: "Heat-Cooked Openers", text: "A garage that bakes all afternoon is brutal on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing, or straining against an out-of-balance door. We test door and opener separately to find the real fault." },
      { title: "Sun-Perished Seals and Weatherstripping", text: "Intense sun cracks bottom seals and side weatherstripping, letting in dust, hot air and monsoon rain — and desert critters looking for shade. New seals restore a snug close and help keep the garage cleaner and cooler." },
      { title: "Broken Springs", text: "Years of cycling plus wide day-to-night temperature swings fatigue spring steel until it snaps, leaving the door too heavy to lift or stuck halfway. Replacement under high tension is technician work, with a spring matched to your door's weight." },
      { title: "Monsoon Wind and Storm Damage", text: "Monsoon gusts dent panels, bend tracks and tear weatherstripping, and wind-blown debris jams rollers. A door that shakes, rubs or will not seal after a storm needs panels, tracks, rollers and cables checked before further damage occurs." },
      { title: "Dust, Worn Rollers and Noisy Doors", text: "Desert dust works into rollers, hinges and tracks, making doors grind, shake and wear unevenly. Worn rollers and loose hardware are straightforward to renew during an inspection, and a balanced door is far kinder to the opener." }
    ],
    servicesIntro: "Every Tucson visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Tucson include:",
    services: garageServices,
    localHeading: "Serving Tucson Homeowners, Barrio to Foothills",
    localParagraphs: [
      "From adobe-era homes in Barrio Viejo and Armory Park to wide double doors in Rita Ranch, Civano and Tanque Verde, Tucson garages range from narrow single openings to large sections facing full desert sun. Sun-facing doors age fastest, and larger doors place heavier demands on springs and openers.",
      "Our Tucson coverage spans 31 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of Tucson do you cover for garage door repair?", answer: "We cover 31 Tucson ZIP codes, including Downtown, Barrio Viejo, Armory Park, Sam Hughes, Blenman-Elm, Palo Verde, Midtown, Tanque Verde, Rita Ranch, Civano, Menlo Park, Barrio Hollywood, Dunbar Spring and West University. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "The sun has cracked my garage door seals and dust gets in. Can that be fixed?", answer: "Yes — perished bottom seals and weatherstripping can be replaced, and the door checked for even closing so the new seals meet the floor properly. If the bottom panel itself is damaged, we will explain the options before any work. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Tucson", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "california",
    stateName: "California",
    stateAbbr: "CA",
    citySlug: "san-jose",
    cityName: "San Jose",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in San Jose, CA",
    description:
      "Garage door repair in San Jose, CA — broken springs, cables, openers and tracks fixed across 31 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "San Jose garages are working spaces: commuter cars in and out twice a day, bikes, storage and home-gym gear all sharing the floor. Warm valley summers, cool winter mornings and constant cycling wear springs, rollers and openers faster than homeowners expect.",
      "Home Fix Solution provides garage door repair across 31 San Jose ZIP codes, from Willow Glen and the Rose Garden to Almaden Valley, Evergreen and Berryessa. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options, and repair the door so it runs safely.",
      "Door stuck before the commute or an opener that has given up? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown San Jose", "Willow Glen", "Rose Garden", "Japantown", "Naglee Park", "Burbank", "Winchester", "West San Jose", "Cambrian Park", "Almaden Valley", "Blossom Hill", "Santa Teresa", "Evergreen", "Silver Creek", "Alum Rock", "Berryessa", "North San Jose", "Alviso", "Edenvale", "Seven Trees"],
    zipSummary: "31 ZIP codes across San Jose",
    problemsHeading: "Garage Door Problems We Repair in San Jose",
    problemsIntro: "Heavy daily cycling and valley weather drive most repair calls in San Jose:",
    problems: [
      { title: "Broken Springs from Constant Cycling", text: "A door opened four or more times a day racks up cycles quickly, and spring steel eventually fatigues and snaps — often on a cool morning. Without the spring the door is too heavy to lift safely, and replacement under tension is a technician's job." },
      { title: "Worn Rollers and Noisy Doors", text: "Dry, worn rollers and loose hinges make doors rattle and shudder, a common complaint in older Willow Glen, Naglee Park and Burbank homes. Renewing rollers and hardware quiets the door and reduces strain on the opener." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace what has actually failed." },
      { title: "Cables That Fray and Rust", text: "Winter damp rusts cables and hinge pins, and frayed strands are an early warning of failure. A snapped cable drops one side of the door and can bend tracks and panels, so visible fraying is worth a prompt inspection." },
      { title: "Seals, Dust and Draughts", text: "Flattened bottom seals let in dust, cold morning air and insects, and leave a gap of light under the door. New seals and bottom-panel repairs restore a snug, even close across the full width of the opening." }
    ],
    servicesIntro: "Every San Jose visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in San Jose include:",
    services: garageServices,
    localHeading: "Serving San Jose Homeowners, Valley Floor to Foothills",
    localParagraphs: [
      "From craftsman homes in Willow Glen and Naglee Park to large attached garages in Almaden Valley, Evergreen and Silver Creek, San Jose doors range from narrow single openings to wide insulated doubles. Heavier doors and heavy daily use place real demands on springs, cables and openers.",
      "Our San Jose coverage spans 31 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      { question: "Which parts of San Jose do you cover for garage door repair?", answer: "We cover 31 San Jose ZIP codes, including Willow Glen, the Rose Garden, Japantown, Naglee Park, Burbank, Winchester, West San Jose, Cambrian Park, Almaden Valley, Blossom Hill, Santa Teresa, Evergreen, Silver Creek, Alum Rock, Berryessa, North San Jose and Alviso. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door has become very noisy. Is that a sign of a bigger problem?", answer: "It can be. Worn rollers, loose hinges, dry bearings and a door drifting out of balance all start as noise and end as strain on the opener and springs. An inspection finds which parts are worn before they fail. Book online or call (737) 347-0061 to arrange a visit." },
      couponFaq,
      bookingFaq("San Jose", "Garage Door Repair")
    ]
  },

  {
    stateSlug: "colorado",
    stateName: "Colorado",
    stateAbbr: "CO",
    citySlug: "colorado-springs",
    cityName: "Colorado Springs",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Colorado Springs, CO",
    description:
      "Garage door repair in Colorado Springs, CO — springs, cables, openers and tracks fixed across 31 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Colorado Springs garages work through real mountain weather: hard freezes that stiffen springs and grease, spring hail, summer sun at altitude, and dust blown in off the Front Range. A door here cycles through big temperature swings every year, and the hardware feels each one.",
      "Home Fix Solution provides garage door repair across 31 Colorado Springs ZIP codes, from Downtown and Old Colorado City to Briargate, Powers and the Broadmoor. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door stuck on a freezing morning or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Colorado Springs", "Old Colorado City", "Ivywild", "Broadmoor", "Cheyenne Mountain", "Skyway", "Stratmoor Hills", "Patty Jewett", "Knob Hill", "Memorial Park", "Eastborough", "Village Seven", "Stetson Hills", "Wolf Ranch", "Briargate", "Powers", "Cimarron Hills", "Rockrimmon", "Mountain Shadows", "Gold Hill Mesa"],
    zipSummary: "31 ZIP codes across Colorado Springs",
    problemsHeading: "Garage Door Problems We Repair in Colorado Springs",
    problemsIntro: "Altitude, freezes and hail shape the failures Colorado Springs homeowners see most:",
    problems: [
      { title: "Springs Snapped by Cold Snaps", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Hail-Dented Panels and Bent Tracks", text: "Spring hail dents panels, bends tracks and knocks rollers out of alignment. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Stiff Rollers and Noisy Operation", text: "Cold grease, dust and worn rollers make a door shudder and grind, especially on older sections in Old Colorado City and Ivywild. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." },
      { title: "Opener and Sensor Faults", text: "Temperature swings and dust wear down opener motors, drive gears and safety sensors, causing reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." },
      { title: "Sun-Perished Seals and Weatherstripping", text: "Strong sun at altitude cracks bottom seals and side weatherstripping, letting in dust, insects and cold drafts. A flattened seal also leaves a visible gap of light under the door. New seals restore a snug close and help keep the garage cleaner." }
    ],
    servicesIntro: "Every Colorado Springs visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Colorado Springs include:",
    services: garageServices,
    localHeading: "Serving Colorado Springs Homeowners, Downtown to Briargate",
    localParagraphs: [
      "Colorado Springs garages range from narrow doors on older homes in Old Colorado City and Ivywild to wide double doors in Briargate, Powers and Stetson Hills. Older doors fight rust and stiff hardware; larger suburban doors put heavier loads on springs, cables and openers, and both need correct balance to run safely.",
      "Our Colorado Springs coverage spans 31 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      { question: "Which parts of Colorado Springs do you cover for garage door repair?", answer: "We cover 31 Colorado Springs ZIP codes, including Downtown, Old Colorado City, Ivywild, the Broadmoor, Cheyenne Mountain, Skyway, Stratmoor Hills, Patty Jewett, Knob Hill, Memorial Park, Eastborough, Village Seven, Stetson Hills, Wolf Ranch, Briargate, Powers, Cimarron Hills, Rockrimmon, Mountain Shadows and Gold Hill Mesa. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door spring broke on a cold morning. Is the door safe to force open?", answer: "No — a door without a working spring is far heavier than it looks and can slam down or jam in its tracks. Leave it closed if you can and book an appointment on this page or call (737) 347-0061. A technician will fit a spring matched to your door's weight." },
      couponFaq,
      bookingFaq("Colorado Springs", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "california",
    stateName: "California",
    stateAbbr: "CA",
    citySlug: "sacramento",
    cityName: "Sacramento",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Sacramento, CA",
    description:
      "Garage door repair in Sacramento, CA — broken springs, cables, openers and tracks fixed across 30 ZIP codes. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Sacramento summers are long, dry and hot, and garage doors here bake in triple-digit heat for months, then face winter rain and the occasional valley fog. Heat cooks opener electronics and dries out seals, while older doors in Midtown and East Sacramento carry hardware that has cycled for decades.",
      "Home Fix Solution provides garage door repair across 30 Sacramento ZIP codes, from Downtown and Midtown to Land Park, Natomas and Arden-Arcade. Our technicians find the real failure, explain your options clearly, and repair the system so it runs quietly and safely.",
      "Door dragging in the heat, refusing to close, or rattling louder every month? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Sacramento", "Midtown", "East Sacramento", "River Park", "Tahoe Park", "Oak Park", "Land Park", "Curtis Park", "South Land Park", "Colonial Village", "Hollywood Park", "Meadowview", "South Sacramento", "Pocket-Greenhaven", "Natomas", "North Natomas", "Del Paso Heights", "North Sacramento", "Arden-Arcade", "Rosemont"],
    zipSummary: "30 ZIP codes across Sacramento",
    problemsHeading: "Garage Door Problems We Repair in Sacramento",
    problemsIntro: "Valley heat, winter rain and older housing drive most of the repair calls we take in Sacramento:",
    problems: [
      { title: "Heat-Strained Openers", text: "A garage that sits above 100 degrees all afternoon is hard on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing — or straining against a door that is out of balance. We test both separately to find the truth." },
      { title: "Broken Springs", text: "Years of cycling plus sharp temperature swings fatigue spring steel until it snaps, leaving the door too heavy to lift or stuck halfway. Springs are wound under high tension, so safe replacement needs a technician and a spring matched to your door's weight." },
      { title: "Sun-Perished Seals and Weatherstripping", text: "Strong valley sun cracks bottom seals and side weatherstripping, letting in dust, insects and hot air. A flattened seal also leaves a visible gap of light under the door. New seals restore a snug close and make the garage noticeably more comfortable." },
      { title: "Worn Rollers and Noisy Doors", text: "Dry, worn rollers and loose hinges make a door rattle and shudder, especially on older sections in Midtown, East Sacramento and Oak Park. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." },
      { title: "Water Under the Door", text: "Winter rain finds its way under flattened bottom seals and tired weatherstripping, soaking stored boxes and rusting the bottom panel. New seals and panel repairs keep Sacramento weather on the outside where it belongs." }
    ],
    servicesIntro: "Every Sacramento visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Sacramento include:",
    services: garageServices,
    localHeading: "Serving Sacramento Homeowners, River to Suburbs",
    localParagraphs: [
      "Sacramento garages range from narrow doors behind Midtown and East Sacramento bungalows to attached garages in Natomas, Pocket-Greenhaven and Arden-Arcade. Older doors fight heat-worn hardware; larger suburban doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Sacramento coverage spans 30 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of Sacramento do you cover for garage door repair?", answer: "We cover 30 Sacramento ZIP codes, including Downtown, Midtown, East Sacramento, River Park, Tahoe Park, Oak Park, Land Park, Curtis Park, South Land Park, Colonial Village, Hollywood Park, Meadowview, South Sacramento, Pocket-Greenhaven, Natomas, North Natomas, Del Paso Heights, North Sacramento, Arden-Arcade and Rosemont. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door opener struggles in the summer heat. Is it the opener or the door?", answer: "It can be either — heat strains opener motors, but a door that is out of balance makes the opener work far harder than it should. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Sacramento", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "ohio",
    stateName: "Ohio",
    stateAbbr: "OH",
    citySlug: "columbus",
    cityName: "Columbus",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Columbus, OH",
    description:
      "Garage door repair in Columbus, OH — springs, cables, openers and storm-damaged doors fixed across 30 ZIP codes. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Columbus garages take the full Midwest swing: humid summers, lake-effect snow and hard freezes, and spring storms that roll in off the plains. Doors here cycle through ice, salt and heat every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 30 Columbus ZIP codes, from Downtown and the Short North to German Village, Clintonville and the University District. Our technicians diagnose springs, cables, tracks, panels and openers, explain your options, and get the door running safely again.",
      "Door frozen shut, storm-bent, or refusing to seal against the cold? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Columbus", "Short North", "Arena District", "Victorian Village", "Italian Village", "German Village", "Franklinton", "Olde Towne East", "Merion Village", "University District", "Clintonville", "North Linden", "Linden", "Easton", "Polaris", "Worthington", "Upper Arlington", "Grandview Heights", "Bexley", "Gahanna"],
    zipSummary: "30 ZIP codes across Columbus",
    problemsHeading: "Garage Door Problems We Repair in Columbus",
    problemsIntro: "Freezes, storms and older housing drive most of the repair calls we take in Columbus:",
    problems: [
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Hail and Storm Damage", text: "Spring storms dent panels, bend tracks and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Rust and Frayed Cables", text: "Road salt and winter damp rust cables, springs and roller stems, especially in detached garages that never fully dry out. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." }
    ],
    servicesIntro: "Every Columbus visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Columbus include:",
    services: garageServices,
    localHeading: "Serving Columbus Homeowners, Downtown to the Suburbs",
    localParagraphs: [
      "Columbus garages range from narrow doors on older homes in German Village, Victorian Village and Clintonville to wide double doors in Easton, Polaris and Gahanna. Older doors fight rust and stiff hardware; larger suburban doors put heavier loads on springs, cables and openers, and both need correct balance to run safely.",
      "Our Columbus coverage spans 30 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Emergency Garage Door Repair",
    faqs: [
      { question: "Which parts of Columbus do you cover for garage door repair?", answer: "We cover 30 Columbus ZIP codes, including Downtown, the Short North, the Arena District, Victorian Village, Italian Village, German Village, Franklinton, Olde Towne East, Merion Village, the University District, Clintonville, North Linden, Linden, Easton, Polaris, Worthington, Upper Arlington, Grandview Heights, Bexley and Gahanna. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door is frozen shut this morning. What should I do?", answer: "Do not force it — a frozen seal can tear, and the opener can burn out straining against a stuck door. If you can, wait for the day to warm and try again gently. If it stays stuck, book an appointment on this page or call (737) 347-0061 and a technician will free it safely and check the seal and balance." },
      couponFaq,
      bookingFaq("Columbus", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "alabama",
    stateName: "Alabama",
    stateAbbr: "AL",
    citySlug: "birmingham",
    cityName: "Birmingham",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Birmingham, AL",
    description:
      "Garage door repair in Birmingham, AL — springs, cables, openers and tracks fixed across 29 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Birmingham summers are long, humid and hot, and garage doors here bake for months, then take spring storm season head-on — hail, high wind and driving rain. Doors cycle constantly in the heat, and the hardware feels every extreme.",
      "Home Fix Solution provides garage door repair across 29 Birmingham ZIP codes, from Downtown and Five Points South to Avondale, Crestwood and Forest Park. Our technicians find the real failure, explain your options clearly, and repair the system so it runs quietly and safely.",
      "Door stuck in the heat, storm-bent, or rattling louder every month? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Birmingham", "Southside", "Five Points South", "Highland Park", "Lakeview", "Avondale", "Crestwood", "Forest Park", "Glen Iris", "Redmont Park", "Woodlawn", "East Birmingham", "East Lake", "Huffman", "Roebuck", "Homewood", "Mountain Brook", "Cahaba Heights", "Vestavia Hills", "Hoover"],
    zipSummary: "29 ZIP codes across Birmingham",
    problemsHeading: "Garage Door Problems We Repair in Birmingham",
    problemsIntro: "Heat, humidity and storm season drive most of the repair calls we take in Birmingham:",
    problems: [
      { title: "Heat-Strained Openers", text: "A garage that sits above 100 degrees all afternoon is hard on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing — or straining against a door that is out of balance. We test both separately to find the truth." },
      { title: "Broken Springs", text: "Years of cycling plus sharp temperature swings fatigue spring steel until it snaps, leaving the door too heavy to lift or stuck halfway. Springs are wound under high tension, so safe replacement needs a technician and a spring matched to your door's weight." },
      { title: "Hail and Storm Damage", text: "Spring storms dent panels, bend tracks and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Humidity, Rust and Frayed Cables", text: "Birmingham humidity rusts cables, springs and roller stems, especially in garages that never fully dry out. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Sun-Perished Seals and Weatherstripping", text: "Strong sun cracks bottom seals and side weatherstripping, letting in dust, insects and hot, humid air. A flattened seal also leaves a visible gap of light under the door. New seals restore a snug close and make the garage noticeably more comfortable." }
    ],
    servicesIntro: "Every Birmingham visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Birmingham include:",
    services: garageServices,
    localHeading: "Serving Birmingham Homeowners, Downtown to the Over-the-Mountain Suburbs",
    localParagraphs: [
      "Birmingham garages range from narrow doors on older homes in Avondale, Crestwood and Forest Park to wide double doors in Vestavia Hills, Hoover and Mountain Brook. Older doors fight humidity and rust; larger suburban doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Birmingham coverage spans 29 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Installation",
    faqs: [
      { question: "Which parts of Birmingham do you cover for garage door repair?", answer: "We cover 29 Birmingham ZIP codes, including Downtown, Southside, Five Points South, Highland Park, Lakeview, Avondale, Crestwood, Forest Park, Glen Iris, Redmont Park, Woodlawn, East Birmingham, East Lake, Huffman, Roebuck, Homewood, Mountain Brook, Cahaba Heights, Vestavia Hills and Hoover. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "Hail dented my garage door panels. Does it need more than a cosmetic fix?", answer: "Often, yes. Dented panels and bent tracks can throw the door out of balance, which strains the opener and wears rollers unevenly. A post-storm check of panels, tracks, rollers and cables is worthwhile — book online or call (737) 347-0061 and a technician will inspect the whole system." },
      couponFaq,
      bookingFaq("Birmingham", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "district-of-columbia",
    stateName: "District of Columbia",
    stateAbbr: "DC",
    citySlug: "washington",
    cityName: "Washington",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Washington, DC",
    description:
      "Garage door repair in Washington, DC — springs, cables, openers and tracks fixed across 29 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Washington garages work through humid summers, hard winter freezes and the tight spaces of rowhouses and alley garages. Doors here cycle through ice, salt and heat every year, and older hardware in Capitol Hill, Georgetown and Dupont Circle has been cycling for decades.",
      "Home Fix Solution provides garage door repair across 29 Washington ZIP codes, from Capitol Hill and Georgetown to Columbia Heights, Petworth and Brookland. Our technicians diagnose springs, cables, tracks, panels and openers, explain your options, and get the door running safely again.",
      "Door frozen shut, dragging in an alley garage, or refusing to seal against the cold? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown DC", "Capitol Hill", "Georgetown", "Dupont Circle", "Logan Circle", "Adams Morgan", "Columbia Heights", "Shaw", "U Street Corridor", "Petworth", "Brookland", "Brightwood", "Cleveland Park", "Woodley Park", "Tenleytown", "Chevy Chase", "Friendship Heights", "Navy Yard", "Anacostia", "Congress Heights"],
    zipSummary: "29 ZIP codes across Washington",
    problemsHeading: "Garage Door Problems We Repair in Washington",
    problemsIntro: "Freezes, humidity and tight alley garages shape the failures Washington homeowners see most:",
    problems: [
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Rust and Frayed Cables in Alley Garages", text: "Damp, narrow alley garages rust cables, springs and roller stems faster than dry attached ones. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." },
      { title: "Noisy Rollers and Worn Hinges", text: "Dry, worn rollers and loose hinges make a door rattle and shudder, especially on older sections in Capitol Hill, Georgetown and Dupont Circle. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." }
    ],
    servicesIntro: "Every Washington visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Washington include:",
    services: garageServices,
    localHeading: "Serving Washington Homeowners, Capitol Hill to Chevy Chase",
    localParagraphs: [
      "Washington garages range from narrow alley doors behind Capitol Hill and Georgetown rowhouses to attached garages in Tenleytown, Chevy Chase and Friendship Heights. Tight openings, damp detached structures and heavier modern sections each wear springs and openers in their own way, and our technicians work on all of them.",
      "Our Washington coverage spans 29 ZIP codes across the District. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Opener Installation",
    faqs: [
      { question: "Which parts of Washington, DC do you cover for garage door repair?", answer: "We cover 29 Washington ZIP codes, including Downtown, Capitol Hill, Georgetown, Dupont Circle, Logan Circle, Adams Morgan, Columbia Heights, Shaw, the U Street Corridor, Petworth, Brookland, Brightwood, Cleveland Park, Woodley Park, Tenleytown, Chevy Chase, Friendship Heights, Navy Yard, Anacostia and Congress Heights. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My alley garage door is stuck and the space is very tight. Can a technician still work on it?", answer: "Yes — alley garages are common in Washington, and our technicians work in them regularly. When you book, tell us the door is in an alley garage and whether there is vehicle access, so the visit is planned around the space. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Washington", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "illinois",
    stateName: "Illinois",
    stateAbbr: "IL",
    citySlug: "chicago",
    cityName: "Chicago",
    serviceSlug: "air-duct-cleaning",
    serviceTitle: "Air Duct Cleaning",
    category: "Air Duct Cleaning",
    title: "Air Duct Cleaning in Chicago, IL",
    description:
      "Air duct cleaning in Chicago, IL — supply and return ducts, vents and registers cleaned across 64 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: ductImage,
    intro: [
      "In Chicago, the furnace — and the ductwork that carries its air — works hard for most of the year. Every hour it runs, the system pulls household dust, pollen tracked in from outside, pet dander and renovation debris through returns and along duct walls. Over the years that buildup collects where you cannot see it: inside supply runs, return ducts and behind registers.",
      "Home Fix Solution provides air duct cleaning across the same 64 Chicago ZIP codes we cover for garage door repair and chimney cleaning, from the Loop and Lincoln Park to Wicker Park, Hyde Park and Rogers Park. A visit covers your supply vents, return ducts and registers, and finishes with a review of the system — so you know exactly what was cleaned and what condition it is in.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. If you are booking garage door repair or chimney cleaning in Chicago as well, you can request both services and we will coordinate them when we call to confirm."
    ],
    areas: ["The Loop", "River North", "Lincoln Park", "Lakeview", "Wicker Park", "Bucktown", "Logan Square", "Humboldt Park", "Avondale", "Irving Park", "Rogers Park", "Edgewater", "Uptown", "Andersonville", "Pilsen", "Hyde Park", "Bronzeville", "South Shore", "Englewood", "Austin"],
    zipSummary: "64 ZIP codes across Chicago",
    problemsHeading: "Signs Your Chicago Home's Ducts Need Cleaning",
    problemsIntro:
      "Duct buildup announces itself in everyday ways. Chicago homeowners usually call us after noticing one or more of these:",
    problems: [
      {
        title: "Dust That Comes Straight Back",
        text: "If surfaces dust over again within days of cleaning, or you see dust puff from a register when the system starts, the ductwork itself is likely holding a reservoir of dust that housekeeping cannot reach."
      },
      {
        title: "Weak or Uneven Airflow",
        text: "Rooms that never quite warm up while others overheat can point to buildup restricting supply runs or returns. A cleaning visit includes a system review, so airflow problems are looked at as part of the appointment rather than guessed at."
      },
      {
        title: "Musty Odours When the Heat Runs",
        text: "Chicago winters keep the furnace running for months, and ducts in older homes collect damp dust over years of heating seasons. A stale, musty smell that appears when the heat kicks on is a common reason Chicago homeowners schedule a cleaning."
      },
      {
        title: "Visible Buildup at Registers",
        text: "Dark, fuzzy buildup around vent covers and return grilles is the visible edge of what is inside the ducts. If the registers look dirty, the runs behind them almost certainly are too."
      },
      {
        title: "After Renovations or Moving In",
        text: "Remodelling dust, drywall sanding and years of a previous owner's living all end up in ductwork. A cleaning after renovation work — or when you move into a home whose ducts have no known history — resets the system to a known-clean starting point."
      }
    ],
    servicesIntro:
      "A Chicago air duct cleaning appointment follows the same scope as our main air duct cleaning service:",
    services: ductServices,
    localHeading: "Long Heating Seasons Mean Hard-Working Ducts",
    localParagraphs: [
      "Few American cities ask as much of their ductwork as Chicago. A heating season that stretches across most of the calendar means the furnace moves air — and everything floating in it — through the ducts far more hours per year than in milder climates, and older housing stock means many systems have decades of buildup. Accumulation simply runs faster here.",
      "Our Chicago duct coverage spans 64 ZIP codes, the same coverage we publish for Chicago garage door repair and chimney cleaning, and it pairs with the same-visit dryer vent option. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Air Duct Cleaning",
    faqs: [
      {
        question: "Which parts of Chicago do you cover for air duct cleaning?",
        answer:
          "We cover 64 Chicago ZIP codes, including the Loop, River North, Lincoln Park, Lakeview, Wicker Park, Bucktown, Logan Square, Humboldt Park, Avondale, Irving Park, Rogers Park, Edgewater, Uptown, Andersonville, Pilsen, Hyde Park, Bronzeville, South Shore, Englewood and Austin. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "What does an air duct cleaning appointment include?",
        answer:
          "The service covers your supply vents, return ducts and register cleaning, and finishes with a review of the system. When you book, the form asks how many units your home has and what is happening with your ductwork, so the technician arrives knowing your setup. Vent sanitizing and dryer vent cleaning can also be requested."
      },
      ductCouponFaq("Chicago"),
      bookingFaq("Chicago", "Air Duct Cleaning")
    ]
  },
  {
    stateSlug: "colorado",
    stateName: "Colorado",
    stateAbbr: "CO",
    citySlug: "denver",
    cityName: "Denver",
    serviceSlug: "air-duct-cleaning",
    serviceTitle: "Air Duct Cleaning",
    category: "Air Duct Cleaning",
    title: "Air Duct Cleaning in Denver, CO",
    description:
      "Air duct cleaning in Denver, CO — supply and return ducts, vents and registers cleaned across 52 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: ductImage,
    intro: [
      "In Denver, the furnace and the air conditioner share the same ductwork through big seasonal swings — dry, dusty summers and long, cold winters. Every hour the system runs, it pulls household dust, pollen, pet dander and fine Front Range dust through returns and along duct walls. Over the years that buildup collects where you cannot see it: inside supply runs, return ducts and behind registers.",
      "Home Fix Solution provides air duct cleaning across the same 52 Denver ZIP codes we cover for garage door repair, from Downtown and LoDo to Cherry Creek, Washington Park and the Highlands. A visit covers your supply vents, return ducts and registers, and finishes with a review of the system — so you know exactly what was cleaned and what condition it is in.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. If you are booking garage door repair in Denver as well, you can request both services and we will coordinate them when we call to confirm."
    ],
    areas: ["Downtown Denver", "LoDo", "RiNo", "Capitol Hill", "Cherry Creek", "Washington Park", "Highlands", "Sloan's Lake", "Berkeley", "Central Park", "Park Hill", "Montclair", "Hilltop", "Congress Park", "Baker", "Platt Park", "University Hills", "Hampden", "Green Valley Ranch", "Montbello"],
    zipSummary: "52 ZIP codes across Denver",
    problemsHeading: "Signs Your Denver Home's Ducts Need Cleaning",
    problemsIntro:
      "Duct buildup announces itself in everyday ways. Denver homeowners usually call us after noticing one or more of these:",
    problems: [
      {
        title: "Dust That Comes Straight Back",
        text: "If surfaces dust over again within days of cleaning, or you see dust puff from a register when the system starts, the ductwork itself is likely holding a reservoir of dust that housekeeping cannot reach. Denver's dry air and Front Range dust make this the most common complaint we hear."
      },
      {
        title: "Weak or Uneven Airflow",
        text: "Rooms that never quite warm up or cool down while others overshoot can point to buildup restricting supply runs or returns. A cleaning visit includes a system review, so airflow problems are looked at as part of the appointment rather than guessed at."
      },
      {
        title: "Musty Odours When the System Runs",
        text: "Denver's long heating season keeps the furnace running for months, and ducts collect dust over years of heating and cooling cycles. A stale, musty smell that appears when the system kicks on is a common reason Denver homeowners schedule a cleaning."
      },
      {
        title: "Visible Buildup at Registers",
        text: "Dark, fuzzy buildup around vent covers and return grilles is the visible edge of what is inside the ducts. If the registers look dirty, the runs behind them almost certainly are too."
      },
      {
        title: "After Renovations or Moving In",
        text: "Remodelling dust, drywall sanding and years of a previous owner's living all end up in ductwork. A cleaning after renovation work — or when you move into a home whose ducts have no known history — resets the system to a known-clean starting point."
      }
    ],
    servicesIntro:
      "A Denver air duct cleaning appointment follows the same scope as our main air duct cleaning service:",
    services: ductServices,
    localHeading: "Dry Air, Dust and Two Hard-Working Seasons",
    localParagraphs: [
      "Denver asks more of its ductwork than most cities: a dry, dusty summer followed by a long heating season, with the same ducts carrying both. Fine dust from the Front Range and the high plains works its way in through every opening, and the system moves it through the ducts for far more hours per year than in milder climates.",
      "Our Denver duct coverage spans 52 ZIP codes, the same coverage we publish for Denver garage door repair, and it pairs with the same-visit dryer vent option. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Air Duct Cleaning",
    faqs: [
      {
        question: "Which parts of Denver do you cover for air duct cleaning?",
        answer:
          "We cover 52 Denver ZIP codes, including Downtown, LoDo, RiNo, Capitol Hill, Cherry Creek, Washington Park, the Highlands, Sloan's Lake, Berkeley, Central Park, Park Hill, Montclair, Hilltop, Congress Park, Baker, Platt Park, University Hills, Hampden, Green Valley Ranch and Montbello. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "What does an air duct cleaning appointment include?",
        answer:
          "The service covers your supply vents, return ducts and register cleaning, and finishes with a review of the system. When you book, the form asks how many units your home has and what is happening with your ductwork, so the technician arrives knowing your setup. Vent sanitizing and dryer vent cleaning can also be requested."
      },
      ductCouponFaq("Denver"),
      bookingFaq("Denver", "Air Duct Cleaning")
    ]
  },
  {
    stateSlug: "arizona",
    stateName: "Arizona",
    stateAbbr: "AZ",
    citySlug: "phoenix",
    cityName: "Phoenix",
    serviceSlug: "air-duct-cleaning",
    serviceTitle: "Air Duct Cleaning",
    category: "Air Duct Cleaning",
    title: "Air Duct Cleaning in Phoenix, AZ",
    description:
      "Air duct cleaning in Phoenix, AZ — supply and return ducts, vents and registers cleaned across 51 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: ductImage,
    intro: [
      "In Phoenix, the air conditioner — and the ductwork that carries its air — runs for most of the year. Every hour it runs, the system pulls household dust, desert dust, pollen and pet dander through returns and along duct walls. Over the years that buildup collects where you cannot see it: inside supply runs, return ducts and behind registers.",
      "Home Fix Solution provides air duct cleaning across the same 51 Phoenix ZIP codes we cover for garage door repair, from Downtown and Arcadia to Ahwatukee, Maryvale and Deer Valley. A visit covers your supply vents, return ducts and registers, and finishes with a review of the system — so you know exactly what was cleaned and what condition it is in.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. If you are booking garage door repair in Phoenix as well, you can request both services and we will coordinate them when we call to confirm."
    ],
    areas: ["Downtown Phoenix", "Arcadia", "Biltmore", "Ahwatukee", "Maryvale", "Alhambra", "Encanto", "Camelback East", "North Mountain", "Deer Valley", "North Phoenix", "South Mountain", "Laveen", "Sunnyslope", "Central City", "Roosevelt", "Coronado", "Garfield", "Willow", "Uptown Phoenix"],
    zipSummary: "51 ZIP codes across Phoenix",
    problemsHeading: "Signs Your Phoenix Home's Ducts Need Cleaning",
    problemsIntro:
      "Duct buildup announces itself in everyday ways. Phoenix homeowners usually call us after noticing one or more of these:",
    problems: [
      {
        title: "Dust That Comes Straight Back",
        text: "If surfaces dust over again within days of cleaning, or you see dust puff from a register when the system starts, the ductwork itself is likely holding a reservoir of dust that housekeeping cannot reach. Desert dust and monsoon storms make this the most common complaint we hear in Phoenix."
      },
      {
        title: "Weak or Uneven Airflow",
        text: "Rooms that never quite cool down while others freeze can point to buildup restricting supply runs or returns. A cleaning visit includes a system review, so airflow problems are looked at as part of the appointment rather than guessed at."
      },
      {
        title: "Musty Odours When the AC Runs",
        text: "Phoenix cooling runs for most of the year, and ducts running through hot attics collect dust that bakes in the heat. A stale, musty smell that appears when the air conditioning kicks on is a common reason Phoenix homeowners schedule a cleaning."
      },
      {
        title: "Visible Buildup at Registers",
        text: "Dark, fuzzy buildup around vent covers and return grilles is the visible edge of what is inside the ducts. If the registers look dirty, the runs behind them almost certainly are too."
      },
      {
        title: "After Renovations or Moving In",
        text: "Remodelling dust, drywall sanding and years of a previous owner's living all end up in ductwork. A cleaning after renovation work — or when you move into a home whose ducts have no known history — resets the system to a known-clean starting point."
      }
    ],
    servicesIntro:
      "A Phoenix air duct cleaning appointment follows the same scope as our main air duct cleaning service:",
    services: ductServices,
    localHeading: "Year-Round AC Means Year-Round Ductwork",
    localParagraphs: [
      "Few American cities ask as much of their ductwork as Phoenix. A cooling season that stretches across most of the calendar means the system moves air — and desert dust with it — through the ducts far more hours per year than in cooler climates, and monsoon season adds its own load. Buildup simply accumulates faster here.",
      "Our Phoenix duct coverage spans 51 ZIP codes, the same coverage we publish for Phoenix garage door repair, and it pairs with the same-visit dryer vent option. When you book, we ask for your ZIP and address first, and confirm coverage for your home when we call you back."
    ],
    reviewService: "Air Duct Cleaning",
    faqs: [
      {
        question: "Which parts of Phoenix do you cover for air duct cleaning?",
        answer:
          "We cover 51 Phoenix ZIP codes, including Downtown, Arcadia, Biltmore, Ahwatukee, Maryvale, Alhambra, Encanto, Camelback East, North Mountain, Deer Valley, North Phoenix, South Mountain, Laveen, Sunnyslope, Central City, Roosevelt, Coronado, Garfield, Willow and Uptown. Enter your ZIP in the booking form and we will confirm coverage for your address when we call back."
      },
      {
        question: "What does an air duct cleaning appointment include?",
        answer:
          "The service covers your supply vents, return ducts and register cleaning, and finishes with a review of the system. When you book, the form asks how many units your home has and what is happening with your ductwork, so the technician arrives knowing your setup. Vent sanitizing and dryer vent cleaning can also be requested."
      },
      ductCouponFaq("Phoenix"),
      bookingFaq("Phoenix", "Air Duct Cleaning")
    ]
  },

  {
    stateSlug: "new-york",
    stateName: "New York",
    stateAbbr: "NY",
    citySlug: "new-york-city",
    cityName: "New York City",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in New York City, NY",
    description:
      "Garage door repair in New York City, NY — springs, cables, openers and tracks fixed across 101 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "New York City garages live a harder life than most: freeze-thaw winters, nor'easters, road salt, humid summers and salt air near the water. A door here cycles through ice, grit and heat every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 101 New York City ZIP codes, with the focus on the city's single-family-home neighbourhoods — Staten Island, Queens, Brooklyn and Riverdale in the Bronx — where private garages serve daily drivers. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door stuck after a freeze, an opener that has stopped answering, or a spring that let go overnight? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Upper East Side", "Upper West Side", "Chelsea", "Greenwich Village", "Harlem", "Washington Heights", "Riverdale", "Forest Hills", "Astoria", "Park Slope", "Williamsburg", "Bay Ridge", "Bensonhurst", "St. George", "Tottenville", "Great Kills", "Douglaston", "Bayside", "Flushing", "Jamaica Estates"],
    zipSummary: "101 ZIP codes across New York City",
    problemsHeading: "Garage Door Problems We Repair in New York City",
    problemsIntro: "Freeze-thaw winters, salt air and older housing shape the failures New York City homeowners see most:",
    problems: [
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Salt Air and Road Salt Rust", text: "Winter road salt and coastal air rust cables, springs and roller stems, especially on doors that face the street in Staten Island, Queens and Brooklyn. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Older Carriage-House Doors", text: "Brownstone and row-house garages in Park Slope, Williamsburg and Riverdale often carry older wood or steel doors with ageing hardware. Worn rollers, sagging tracks and tired springs make these doors heavy, noisy and hard to seal — a full-system inspection finds what actually needs replacing." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." }
    ],
    servicesIntro: "Every New York City visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in New York City include:",
    services: garageServices,
    localHeading: "Serving New York City Homeowners, Borough to Borough",
    localParagraphs: [
      "New York City garages range from carriage-house doors behind Brooklyn and Queens row houses to attached garages on Staten Island and in Riverdale. Older doors fight salt and freeze damage; larger suburban-style doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our New York City coverage spans 101 ZIP codes across the five boroughs. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of New York City do you cover for garage door repair?", answer: "We cover 101 New York City ZIP codes, including the Upper East Side, Upper West Side, Chelsea, Greenwich Village, Harlem, Washington Heights, Riverdale, Forest Hills, Astoria, Park Slope, Williamsburg, Bay Ridge, Bensonhurst, St. George, Tottenville, Great Kills, Douglaston, Bayside, Flushing and Jamaica Estates. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door spring broke on a freezing morning. Is the door safe to force open?", answer: "No — a door without a working spring is far heavier than it looks and can slam down or jam in its tracks. Leave it closed if you can and book an appointment on this page or call (737) 347-0061. A technician will fit a spring matched to your door's weight." },
      couponFaq,
      bookingFaq("New York City", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "new-york",
    stateName: "New York",
    stateAbbr: "NY",
    citySlug: "brooklyn",
    cityName: "Brooklyn",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Brooklyn, NY",
    description:
      "Garage door repair in Brooklyn, NY — springs, cables, openers and tracks fixed across 44 ZIP codes. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Brooklyn garages sit between the water and the winter: salt air off the harbour, freeze-thaw cycles, road salt and humid summers. Brownstone carriage-house doors and attached garages in Bay Ridge, Bensonhurst and Flatbush cycle through all of it, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 44 Brooklyn ZIP codes, from Brooklyn Heights and Park Slope to Williamsburg, Flatbush and Canarsie. Our technicians diagnose springs, cables, tracks, panels and openers, explain your options, and get the door running safely again.",
      "Door frozen shut, a spring that snapped overnight, or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Park Slope", "Williamsburg", "Bay Ridge", "Bensonhurst", "Flatbush", "Crown Heights", "Bedford-Stuyvesant", "Bushwick", "Greenpoint", "Carroll Gardens", "Cobble Hill", "Brooklyn Heights", "Sunset Park", "Borough Park", "Sheepshead Bay", "Canarsie", "East New York", "Prospect Heights", "Fort Greene", "Dyker Heights"],
    zipSummary: "44 ZIP codes across Brooklyn",
    problemsHeading: "Garage Door Problems We Repair in Brooklyn",
    problemsIntro: "Salt air, freezes and older row-house construction drive most of the repair calls we take in Brooklyn:",
    problems: [
      { title: "Salt Air and Road Salt Rust", text: "Winter road salt and harbour air rust cables, springs and roller stems, especially on doors that face the street in Bay Ridge, Bensonhurst and Sheepshead Bay. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Older Carriage-House Doors", text: "Brownstone carriage-house doors in Park Slope, Carroll Gardens and Brooklyn Heights often carry older wood or steel panels with ageing hardware. Worn rollers, sagging tracks and tired springs make these doors heavy, noisy and hard to seal — a full-system inspection finds what actually needs replacing." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." }
    ],
    servicesIntro: "Every Brooklyn visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Brooklyn include:",
    services: garageServices,
    localHeading: "Serving Brooklyn Homeowners, Brownstone to Bay",
    localParagraphs: [
      "Brooklyn garages range from narrow carriage-house doors behind Park Slope and Carroll Gardens brownstones to attached garages in Bay Ridge, Bensonhurst and Canarsie. Older doors fight salt and freeze damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Brooklyn coverage spans 44 ZIP codes across the borough. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of Brooklyn do you cover for garage door repair?", answer: "We cover 44 Brooklyn ZIP codes, including Park Slope, Williamsburg, Bay Ridge, Bensonhurst, Flatbush, Crown Heights, Bedford-Stuyvesant, Bushwick, Greenpoint, Carroll Gardens, Cobble Hill, Brooklyn Heights, Sunset Park, Borough Park, Sheepshead Bay, Canarsie, East New York, Prospect Heights, Fort Greene and Dyker Heights. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door is rusting near the bottom. Does it need replacing?", answer: "Not always — surface rust on hardware can often be dealt with by replacing the affected cables, rollers and springs, while the panels themselves may still be sound. We inspect the door in person and tell you plainly whether a repair will hold or a panel replacement is the honest fix. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Brooklyn", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "florida",
    stateName: "Florida",
    stateAbbr: "FL",
    citySlug: "fort-lauderdale",
    cityName: "Fort Lauderdale",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Fort Lauderdale, FL",
    description:
      "Garage door repair in Fort Lauderdale, FL — springs, cables, openers and storm-damaged doors fixed across 29 ZIPs. Call (737) 347-0061.",
    heroImage: garageImage,
    intro: [
      "Fort Lauderdale garages fight salt air, tropical humidity and hurricane season. Corrosion works on springs, cables and tracks year-round, summer sun bakes seals and opener electronics, and every storm season tests whether the door can hold against wind and driving rain.",
      "Home Fix Solution provides garage door repair across 29 Fort Lauderdale ZIP codes, from Downtown and Las Olas to Victoria Park, Coral Ridge and Harbor Beach. Our technicians find the real failure, explain your options clearly, and repair the system so it runs quietly and safely.",
      "Door dragging in the humidity, rattling louder every month, or damaged after a storm? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Fort Lauderdale", "Las Olas", "Victoria Park", "Coral Ridge", "Harbor Beach", "Rio Vista", "Colee Hammock", "Tarpon River", "Flagler Village", "Southport", "Imperial Point", "Poinsettia Heights", "Middle River Terrace", "Melrose Park", "Riverland", "Edgewood", "Croissant Park", "Sailboat Bend", "Dillard Park", "Coral Ridge Isles"],
    zipSummary: "29 ZIP codes across Fort Lauderdale",
    problemsHeading: "Garage Door Problems We Repair in Fort Lauderdale",
    problemsIntro: "Salt air, humidity and storm season drive most of the repair calls we take in Fort Lauderdale:",
    problems: [
      { title: "Salt Air Corrosion", text: "Coastal air corrodes springs, cables, roller stems and hinges far faster than inland. A frayed cable can fail suddenly and drop one side of the door, so broken strands, heavy rust or a door that has started to sag mean it is time for an inspection." },
      { title: "Storm and Wind Damage", text: "Hurricane-season wind and driving rain bend tracks, dent panels and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Heat-Strained Openers", text: "A garage that bakes in tropical sun all afternoon is hard on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing — or straining against a door that is out of balance. We test both separately to find the truth." },
      { title: "Sun-Perished Seals and Weatherstripping", text: "Strong Florida sun cracks bottom seals and side weatherstripping, letting in humidity, insects and rain. A flattened seal also leaves a visible gap of light under the door. New seals restore a snug close and make the garage noticeably drier." },
      { title: "Humidity-Swollen Doors", text: "High humidity swells wooden doors and corrodes steel hardware, so a door that once ran smoothly starts to drag, stick or rattle. Adjusting tracks and renewing rollers and hardware during a visit restores smooth, quiet travel." }
    ],
    servicesIntro: "Every Fort Lauderdale visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Fort Lauderdale include:",
    services: garageServices,
    localHeading: "Serving Fort Lauderdale Homeowners, Canal to Coast",
    localParagraphs: [
      "Fort Lauderdale garages range from canal-front homes in Harbor Beach and Coral Ridge to inland houses in Melrose Park, Riverland and Edgewood. Waterfront doors fight salt corrosion hardest; inland doors fight heat and humidity, and our technicians work on all of them.",
      "Our Fort Lauderdale coverage spans 29 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Opener Installation",
    faqs: [
      { question: "Which parts of Fort Lauderdale do you cover for garage door repair?", answer: "We cover 29 Fort Lauderdale ZIP codes, including Downtown, Las Olas, Victoria Park, Coral Ridge, Harbor Beach, Rio Vista, Colee Hammock, Tarpon River, Flagler Village, Southport, Imperial Point, Poinsettia Heights, Middle River Terrace, Melrose Park, Riverland, Edgewood, Croissant Park, Sailboat Bend, Dillard Park and Coral Ridge Isles. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door was damaged in a storm. Should I still use the opener?", answer: "If the door is bent, off its tracks or visibly out of balance, do not run the opener — it can tear the door further or burn out the motor. Leave the door as it is and book an appointment on this page or call (737) 347-0061. We will check panels, tracks, rollers and cables before anything is operated again." },
      couponFaq,
      bookingFaq("Fort Lauderdale", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "oklahoma",
    stateName: "Oklahoma",
    stateAbbr: "OK",
    citySlug: "tulsa",
    cityName: "Tulsa",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Tulsa, OK",
    description:
      "Garage door repair in Tulsa, OK — springs, cables, openers and storm-damaged doors fixed across 29 ZIP codes. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Tulsa garages take the full Oklahoma swing: severe spring storms and hail, hot humid summers, ice in winter and big temperature swings in between. Doors here cycle through hail, wind and heat every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 29 Tulsa ZIP codes, from Downtown and Cherry Street to Brookside, Midtown and Utica Square. Our technicians diagnose springs, cables, tracks, panels and openers, explain your options, and get the door running safely again.",
      "Door storm-dented, a spring that let go, or an opener struggling in the heat? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Tulsa", "Cherry Street", "Brookside", "Midtown", "Utica Square", "Maple Ridge", "Florence Park", "Kendall-Whittier", "Brady Arts District", "Greenwood", "Riverview", "Swan Lake", "Terrace Drive", "Southern Hills", "Woodward Park", "Lortondale", "Patrick Henry", "Hoover", "Mayo Meadow", "Stonebraker Heights"],
    zipSummary: "29 ZIP codes across Tulsa",
    problemsHeading: "Garage Door Problems We Repair in Tulsa",
    problemsIntro: "Storms, hail and sharp temperature swings drive most of the repair calls we take in Tulsa:",
    problems: [
      { title: "Hail and Storm Damage", text: "Spring hail dents panels, bends tracks and knocks rollers out of alignment. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Springs Snapped by Temperature Swings", text: "Years of cycling plus sharp swings between heat and ice fatigue spring steel until it snaps, leaving the door too heavy to lift or stuck halfway. Springs are wound under high tension, so safe replacement needs a technician and a spring matched to your door's weight." },
      { title: "Heat-Strained Openers", text: "A garage that bakes all afternoon is hard on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing — or straining against a door that is out of balance. We test both separately to find the truth." },
      { title: "Ice-Frozen Doors", text: "Winter ice can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Worn Rollers and Noisy Doors", text: "Dry, worn rollers and loose hinges make a door rattle and shudder, especially on older sections in Midtown, Maple Ridge and Kendall-Whittier. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." }
    ],
    servicesIntro: "Every Tulsa visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Tulsa include:",
    services: garageServices,
    localHeading: "Serving Tulsa Homeowners, Downtown to the Suburbs",
    localParagraphs: [
      "Tulsa garages range from older doors behind Midtown and Maple Ridge homes to attached garages in Southern Hills, Woodward Park and Lortondale. Older doors fight storm and hail damage; larger suburban doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Tulsa coverage spans 29 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      { question: "Which parts of Tulsa do you cover for garage door repair?", answer: "We cover 29 Tulsa ZIP codes, including Downtown, Cherry Street, Brookside, Midtown, Utica Square, Maple Ridge, Florence Park, Kendall-Whittier, Brady Arts District, Greenwood, Riverview, Swan Lake, Terrace Drive, Southern Hills, Woodward Park, Lortondale, Patrick Henry, Hoover, Mayo Meadow and Stonebraker Heights. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door was dented by hail. Can it be repaired or does it need replacing?", answer: "Many hail-dented doors can be repaired — individual panels can often be replaced without changing the whole door, and bent tracks and rollers can be straightened or renewed. We inspect the door in person and tell you plainly whether a repair will hold or a replacement is the honest fix. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Tulsa", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "wisconsin",
    stateName: "Wisconsin",
    stateAbbr: "WI",
    citySlug: "milwaukee",
    cityName: "Milwaukee",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Milwaukee, WI",
    description:
      "Garage door repair in Milwaukee, WI — springs, cables, openers and tracks fixed across 29 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Milwaukee garages take the full Lake Michigan winter: lake-effect snow, hard freezes, road salt and damp that never quite dries out. Doors here cycle through ice, salt and summer humidity every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 29 Milwaukee ZIP codes, from Downtown and the Third Ward to Bay View, Riverwest and the East Side. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door frozen shut, a spring that snapped on a cold morning, or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Milwaukee", "Third Ward", "Bay View", "Riverwest", "East Side", "Walker's Point", "Brewers Hill", "Harambee", "Sherman Park", "Washington Heights", "Story Hill", "Enderis Park", "Lincoln Village", "Jackson Park", "Fernwood", "Tippecanoe", "Layton Park", "Silver City", "Clarke Square", "Mitchell Street"],
    zipSummary: "29 ZIP codes across Milwaukee",
    problemsHeading: "Garage Door Problems We Repair in Milwaukee",
    problemsIntro: "Lake-effect snow, freezes and road salt shape the failures Milwaukee homeowners see most:",
    problems: [
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Road Salt Rust", text: "Road salt and winter damp rust cables, springs and roller stems, especially in detached garages that never fully dry out. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Lake-Effect Snow Loads", text: "Heavy snow piled against the bottom of the door adds weight the opener was never meant to lift, and meltwater refreezing in the tracks can jam rollers solid. Clearing snow from the door and fitting a seal that resists freezing keeps the system moving all winter." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." }
    ],
    servicesIntro: "Every Milwaukee visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Milwaukee include:",
    services: garageServices,
    localHeading: "Serving Milwaukee Homeowners, Lakefront to West Side",
    localParagraphs: [
      "Milwaukee garages range from older doors behind Bay View and Riverwest bungalows to attached garages in Sherman Park, Washington Heights and the East Side. Older doors fight salt and freeze damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Milwaukee coverage spans 29 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      { question: "Which parts of Milwaukee do you cover for garage door repair?", answer: "We cover 29 Milwaukee ZIP codes, including Downtown, the Third Ward, Bay View, Riverwest, the East Side, Walker's Point, Brewers Hill, Harambee, Sherman Park, Washington Heights, Story Hill, Enderis Park, Lincoln Village, Jackson Park, Fernwood, Tippecanoe, Layton Park, Silver City, Clarke Square and Mitchell Street. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door spring broke on a cold morning. Is the door safe to force open?", answer: "No — a door without a working spring is far heavier than it looks and can slam down or jam in its tracks. Leave it closed if you can and book an appointment on this page or call (737) 347-0061. A technician will fit a spring matched to your door's weight." },
      couponFaq,
      bookingFaq("Milwaukee", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "utah",
    stateName: "Utah",
    stateAbbr: "UT",
    citySlug: "salt-lake-city",
    cityName: "Salt Lake City",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Salt Lake City, UT",
    description:
      "Garage door repair in Salt Lake City, UT — springs, cables, openers and tracks fixed across 28 ZIP codes. Call (737) 347-0061 or book.",
    heroImage: garageImage,
    intro: [
      "Salt Lake City garages work through high-desert weather: hard freezes and inversion cold in winter, dry summer heat, dust off the valley floor and snow that lingers in the shade. A door here cycles through big temperature swings every year, and the hardware feels each one.",
      "Home Fix Solution provides garage door repair across 28 Salt Lake City ZIP codes, from Downtown and the Avenues to Sugar House, Capitol Hill and the East Bench. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door stuck on a freezing morning, an opener that has stopped answering, or a spring that let go overnight? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Salt Lake City", "The Avenues", "Sugar House", "Capitol Hill", "Marmalade", "Federal Heights", "Yalecrest", "East Bench", "Foothill", "Liberty Wells", "Ballpark", "Central City", "East Central", "Wasatch Hollow", "Glendale", "Poplar Grove", "Rose Park", "Fairpark", "Westpointe", "Jordan Meadows"],
    zipSummary: "28 ZIP codes across Salt Lake City",
    problemsHeading: "Garage Door Problems We Repair in Salt Lake City",
    problemsIntro: "Freezes, dry heat and valley dust shape the failures Salt Lake City homeowners see most:",
    problems: [
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Dust-Clogged Tracks and Rollers", text: "Valley dust works into tracks and rollers, grinding them down and making the door shudder and drag. A cleaning and hardware renewal during a visit restores smooth travel and takes strain off the opener." },
      { title: "Dry-Heat Perished Seals", text: "Hot, dry summers crack bottom seals and side weatherstripping, letting in dust and hot air. A flattened seal also leaves a visible gap of light under the door. New seals restore a snug close and make the garage noticeably more comfortable." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." }
    ],
    servicesIntro: "Every Salt Lake City visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Salt Lake City include:",
    services: garageServices,
    localHeading: "Serving Salt Lake City Homeowners, Avenues to Bench",
    localParagraphs: [
      "Salt Lake City garages range from older doors behind Avenues and Sugar House bungalows to attached garages in Yalecrest, the East Bench and Rose Park. Older doors fight freeze and dust damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Salt Lake City coverage spans 28 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Cable Repair",
    faqs: [
      { question: "Which parts of Salt Lake City do you cover for garage door repair?", answer: "We cover 28 Salt Lake City ZIP codes, including Downtown, the Avenues, Sugar House, Capitol Hill, Marmalade, Federal Heights, Yalecrest, the East Bench, Foothill, Liberty Wells, Ballpark, Central City, East Central, Wasatch Hollow, Glendale, Poplar Grove, Rose Park, Fairpark, Westpointe and Jordan Meadows. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door is noisy and shudders when it moves. Is that serious?", answer: "It usually means worn rollers, dry tracks or a door that has drifted out of balance — all of which put extra strain on the opener and can lead to a bigger failure. A visit to renew rollers and hardware and rebalance the door normally quiets it down. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Salt Lake City", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "new-york",
    stateName: "New York",
    stateAbbr: "NY",
    citySlug: "buffalo",
    cityName: "Buffalo",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Buffalo, NY",
    description:
      "Garage door repair in Buffalo, NY — springs, cables, openers and tracks fixed across 27 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Buffalo garages take some of the hardest winter weather in the country: lake-effect snow measured in feet, hard freezes, road salt and damp that never quite dries out. Doors here cycle through ice, salt and summer humidity every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 27 Buffalo ZIP codes, from Downtown and Allentown to Elmwood Village, North Buffalo and South Buffalo. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door buried in snow, frozen shut, or a spring that snapped on a cold morning? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Buffalo", "Allentown", "Elmwood Village", "North Buffalo", "Hertel Avenue", "Parkside", "Delaware District", "West Side", "Black Rock", "Riverside", "South Buffalo", "Kaisertown", "Lovejoy", "University Heights", "Hamlin Park", "Cold Spring", "Masten Park", "Fruit Belt", "Larkinville", "First Ward"],
    zipSummary: "27 ZIP codes across Buffalo",
    problemsHeading: "Garage Door Problems We Repair in Buffalo",
    problemsIntro: "Lake-effect snow, deep freezes and road salt shape the failures Buffalo homeowners see most:",
    problems: [
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Lake-Effect Snow Loads", text: "Heavy snow piled against the bottom of the door adds weight the opener was never meant to lift, and meltwater refreezing in the tracks can jam rollers solid. Clearing snow from the door and fitting a seal that resists freezing keeps the system moving all winter." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Road Salt Rust", text: "Road salt and winter damp rust cables, springs and roller stems, especially in detached garages that never fully dry out. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." }
    ],
    servicesIntro: "Every Buffalo visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Buffalo include:",
    services: garageServices,
    localHeading: "Serving Buffalo Homeowners, Elmwood to South Buffalo",
    localParagraphs: [
      "Buffalo garages range from older doors behind Elmwood Village and Allentown homes to detached garages in North Buffalo, Riverside and South Buffalo. Older doors fight salt and freeze damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Buffalo coverage spans 27 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      { question: "Which parts of Buffalo do you cover for garage door repair?", answer: "We cover 27 Buffalo ZIP codes, including Downtown, Allentown, Elmwood Village, North Buffalo, Hertel Avenue, Parkside, the Delaware District, the West Side, Black Rock, Riverside, South Buffalo, Kaisertown, Lovejoy, University Heights, Hamlin Park, Cold Spring, Masten Park, the Fruit Belt, Larkinville and the First Ward. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "Snow is piled against my garage door. Should I clear it before calling?", answer: "Yes — clearing snow from the bottom of the door takes weight off the opener and lets us see the seal and tracks properly. Do not force the door if it is frozen to the floor. Book an appointment on this page or call (737) 347-0061 and a technician will free it safely." },
      couponFaq,
      bookingFaq("Buffalo", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "louisiana",
    stateName: "Louisiana",
    stateAbbr: "LA",
    citySlug: "new-orleans",
    cityName: "New Orleans",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in New Orleans, LA",
    description:
      "Garage door repair in New Orleans, LA — springs, cables, openers and storm-damaged doors fixed across 26 ZIPs. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "New Orleans garages fight heat, humidity and hurricane season. Moisture swells wooden doors and corrodes steel hardware year-round, summer sun bakes seals and opener electronics, and every storm season tests whether the door can hold against wind and driving rain.",
      "Home Fix Solution provides garage door repair across 26 New Orleans ZIP codes, from the French Quarter and Garden District to Uptown, Lakeview and Gentilly. Our technicians find the real failure, explain your options clearly, and repair the system so it runs quietly and safely.",
      "Door dragging in the humidity, rattling louder every month, or damaged after a storm? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["French Quarter", "Garden District", "Uptown", "Lakeview", "Gentilly", "Bywater", "Marigny", "Treme", "Mid-City", "Carrollton", "Algiers", "Algiers Point", "Broadmoor", "Central City", "Lower Garden District", "Irish Channel", "Audubon", "Riverbend", "Faubourg St. John", "Holy Cross"],
    zipSummary: "26 ZIP codes across New Orleans",
    problemsHeading: "Garage Door Problems We Repair in New Orleans",
    problemsIntro: "Humidity, hurricanes and heat drive most of the repair calls we take in New Orleans:",
    problems: [
      { title: "Storm and Wind Damage", text: "Hurricane-season wind and driving rain bend tracks, dent panels and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Humidity-Swollen Doors", text: "High humidity swells wooden doors and corrodes steel hardware, so a door that once ran smoothly starts to drag, stick or rattle. Adjusting tracks and renewing rollers and hardware during a visit restores smooth, quiet travel." },
      { title: "Salt Air and Moisture Rust", text: "Gulf air and standing damp rust cables, springs and roller stems, especially on doors in low-lying streets. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Heat-Strained Openers", text: "A garage that bakes in Gulf sun all afternoon is hard on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing — or straining against a door that is out of balance. We test both separately to find the truth." },
      { title: "Water Under the Door", text: "Heavy rain finds its way under flattened bottom seals and tired weatherstripping, soaking stored boxes and rusting the bottom panel. New seals and panel repairs keep New Orleans weather on the outside where it belongs." }
    ],
    servicesIntro: "Every New Orleans visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in New Orleans include:",
    services: garageServices,
    localHeading: "Serving New Orleans Homeowners, Quarter to Lakeview",
    localParagraphs: [
      "New Orleans garages range from carriage-house doors behind French Quarter and Garden District homes to attached garages in Lakeview, Gentilly and Algiers. Older doors fight humidity and storm damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our New Orleans coverage spans 26 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Emergency Garage Door Repair",
    faqs: [
      { question: "Which parts of New Orleans do you cover for garage door repair?", answer: "We cover 26 New Orleans ZIP codes, including the French Quarter, Garden District, Uptown, Lakeview, Gentilly, Bywater, Marigny, Treme, Mid-City, Carrollton, Algiers, Algiers Point, Broadmoor, Central City, the Lower Garden District, Irish Channel, Audubon, Riverbend, Faubourg St. John and Holy Cross. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door was damaged in a storm. Should I still use the opener?", answer: "If the door is bent, off its tracks or visibly out of balance, do not run the opener — it can tear the door further or burn out the motor. Leave the door as it is and book an appointment on this page or call (737) 347-0061. We will check panels, tracks, rollers and cables before anything is operated again." },
      couponFaq,
      bookingFaq("New Orleans", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "tennessee",
    stateName: "Tennessee",
    stateAbbr: "TN",
    citySlug: "nashville",
    cityName: "Nashville",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Nashville, TN",
    description:
      "Garage door repair in Nashville, TN — springs, cables, openers and storm-damaged doors fixed across 26 ZIPs. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Nashville garages take the full Middle Tennessee swing: humid summers, severe spring storms and tornadoes, ice in winter and big temperature swings in between. Doors here cycle through hail, wind, heat and ice every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 26 Nashville ZIP codes, from Downtown and East Nashville to Germantown, Green Hills and Donelson. Our technicians diagnose springs, cables, tracks, panels and openers, explain your options, and get the door running safely again.",
      "Door storm-dented, a spring that let go, or an opener struggling in the summer heat? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Nashville", "East Nashville", "Germantown", "The Gulch", "Green Hills", "Belle Meade", "Donelson", "Hermitage", "Madison", "Antioch", "Berry Hill", "Sylvan Park", "West End", "Hillsboro Village", "12 South", "Wedgewood-Houston", "Inglewood", "Old Hickory", "Bordeaux", "Whites Creek"],
    zipSummary: "26 ZIP codes across Nashville",
    problemsHeading: "Garage Door Problems We Repair in Nashville",
    problemsIntro: "Storms, humidity and ice drive most of the repair calls we take in Nashville:",
    problems: [
      { title: "Storm and Hail Damage", text: "Spring storms dent panels, bend tracks and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Springs Snapped by Temperature Swings", text: "Years of cycling plus sharp swings between heat and ice fatigue spring steel until it snaps, leaving the door too heavy to lift or stuck halfway. Springs are wound under high tension, so safe replacement needs a technician and a spring matched to your door's weight." },
      { title: "Humidity-Swollen Doors", text: "High humidity swells wooden doors and corrodes steel hardware, so a door that once ran smoothly starts to drag, stick or rattle. Adjusting tracks and renewing rollers and hardware during a visit restores smooth, quiet travel." },
      { title: "Ice-Frozen Doors", text: "Winter ice can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Heat-Strained Openers", text: "A garage that bakes all afternoon is hard on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing — or straining against a door that is out of balance. We test both separately to find the truth." }
    ],
    servicesIntro: "Every Nashville visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Nashville include:",
    services: garageServices,
    localHeading: "Serving Nashville Homeowners, Downtown to Donelson",
    localParagraphs: [
      "Nashville garages range from older doors behind East Nashville and Germantown homes to attached garages in Green Hills, Belle Meade and Donelson. Older doors fight storm and humidity damage; larger suburban doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Nashville coverage spans 26 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of Nashville do you cover for garage door repair?", answer: "We cover 26 Nashville ZIP codes, including Downtown, East Nashville, Germantown, the Gulch, Green Hills, Belle Meade, Donelson, Hermitage, Madison, Antioch, Berry Hill, Sylvan Park, the West End, Hillsboro Village, 12 South, Wedgewood-Houston, Inglewood, Old Hickory, Bordeaux and Whites Creek. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door was dented by a storm. Can it be repaired or does it need replacing?", answer: "Many storm-dented doors can be repaired — individual panels can often be replaced without changing the whole door, and bent tracks and rollers can be straightened or renewed. We inspect the door in person and tell you plainly whether a repair will hold or a replacement is the honest fix. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Nashville", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "virginia",
    stateName: "Virginia",
    stateAbbr: "VA",
    citySlug: "richmond",
    cityName: "Richmond",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Richmond, VA",
    description:
      "Garage door repair in Richmond, VA — springs, cables, openers and storm-damaged doors fixed across 24 ZIPs. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Richmond garages sit between the coast and the mountains: humid summers, tropical storm remnants, ice in winter and big temperature swings in between. Doors here cycle through rain, heat and freezes every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 24 Richmond ZIP codes, from Downtown and the Fan to Church Hill, Carytown and the West End. Our technicians diagnose springs, cables, tracks, panels and openers, explain your options, and get the door running safely again.",
      "Door storm-dented, frozen shut, or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Richmond", "The Fan", "Church Hill", "Shockoe Bottom", "Manchester", "Carytown", "Museum District", "West End", "Northside", "Bellevue", "Ginter Park", "Barton Heights", "Highland Park", "Brookland Park", "Forest Hill", "Woodland Heights", "Bon Air", "Stratford Hills", "Willow Oaks", "Stony Point"],
    zipSummary: "24 ZIP codes across Richmond",
    problemsHeading: "Garage Door Problems We Repair in Richmond",
    problemsIntro: "Humidity, storms and freezes drive most of the repair calls we take in Richmond:",
    problems: [
      { title: "Storm and Wind Damage", text: "Tropical storm remnants bend tracks, dent panels and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Humidity-Swollen Doors", text: "High humidity swells wooden doors and corrodes steel hardware, so a door that once ran smoothly starts to drag, stick or rattle. Adjusting tracks and renewing rollers and hardware during a visit restores smooth, quiet travel." },
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Water Under the Door", text: "Heavy rain finds its way under flattened bottom seals and tired weatherstripping, soaking stored boxes and rusting the bottom panel. New seals and panel repairs keep Richmond weather on the outside where it belongs." },
      { title: "Worn Rollers and Noisy Doors", text: "Dry, worn rollers and loose hinges make a door rattle and shudder, especially on older sections in the Fan, Church Hill and the Museum District. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." }
    ],
    servicesIntro: "Every Richmond visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Richmond include:",
    services: garageServices,
    localHeading: "Serving Richmond Homeowners, Fan to West End",
    localParagraphs: [
      "Richmond garages range from older doors behind Fan and Church Hill row houses to attached garages in the West End, Bon Air and Stratford Hills. Older doors fight humidity and storm damage; larger suburban doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Richmond coverage spans 24 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Installation",
    faqs: [
      { question: "Which parts of Richmond do you cover for garage door repair?", answer: "We cover 24 Richmond ZIP codes, including Downtown, the Fan, Church Hill, Shockoe Bottom, Manchester, Carytown, the Museum District, the West End, Northside, Bellevue, Ginter Park, Barton Heights, Highland Park, Brookland Park, Forest Hill, Woodland Heights, Bon Air, Stratford Hills, Willow Oaks and Stony Point. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door drags and sticks in summer. What causes that?", answer: "Usually humidity swelling the door or its frame, plus worn rollers and tracks that no longer guide it cleanly. We adjust the tracks, renew rollers and hardware, and check the door's balance — most dragging doors run smoothly again after one visit. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Richmond", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "washington",
    stateName: "Washington",
    stateAbbr: "WA",
    citySlug: "tacoma",
    cityName: "Tacoma",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Tacoma, WA",
    description:
      "Garage door repair in Tacoma, WA — springs, cables, openers and tracks fixed across 24 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Tacoma garages live with Puget Sound weather: months of rain, damp that never quite dries out, salt air off the water and the occasional hard freeze. Doors here cycle through wet winters and mild summers every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 24 Tacoma ZIP codes, from Downtown and the Stadium District to the North End, Proctor District and South Tacoma. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door dragging in the damp, rusting at the bottom, or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Tacoma", "Stadium District", "North End", "Proctor District", "Old Town", "Hilltop", "South Tacoma", "Eastside", "Lincoln District", "Fern Hill", "South End", "McKinley Hill", "Salishan", "Northeast Tacoma", "West End", "Titlow", "Browns Point", "Manitou", "Edison", "Delong Park"],
    zipSummary: "24 ZIP codes across Tacoma",
    problemsHeading: "Garage Door Problems We Repair in Tacoma",
    problemsIntro: "Rain, damp and salt air shape the failures Tacoma homeowners see most:",
    problems: [
      { title: "Salt Air and Damp Rust", text: "Puget Sound air and months of rain rust cables, springs and roller stems, especially on doors that face the weather in the North End, Old Town and Browns Point. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Water Under the Door", text: "Heavy rain finds its way under flattened bottom seals and tired weatherstripping, soaking stored boxes and rusting the bottom panel. New seals and panel repairs keep Tacoma weather on the outside where it belongs." },
      { title: "Damp-Swollen Doors", text: "Months of damp swell wooden doors and corrode steel hardware, so a door that once ran smoothly starts to drag, stick or rattle. Adjusting tracks and renewing rollers and hardware during a visit restores smooth, quiet travel." },
      { title: "Worn Rollers and Noisy Doors", text: "Wet, gritty tracks wear rollers down and make a door shudder and grind, especially on older sections in Hilltop, the Eastside and South Tacoma. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." }
    ],
    servicesIntro: "Every Tacoma visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Tacoma include:",
    services: garageServices,
    localHeading: "Serving Tacoma Homeowners, Sound to South End",
    localParagraphs: [
      "Tacoma garages range from older doors behind North End and Proctor District homes to attached garages in South Tacoma, the Eastside and Northeast Tacoma. Older doors fight damp and salt damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Tacoma coverage spans 24 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of Tacoma do you cover for garage door repair?", answer: "We cover 24 Tacoma ZIP codes, including Downtown, the Stadium District, the North End, the Proctor District, Old Town, Hilltop, South Tacoma, the Eastside, the Lincoln District, Fern Hill, the South End, McKinley Hill, Salishan, Northeast Tacoma, the West End, Titlow, Browns Point, Manitou, Edison and Delong Park. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door is rusting near the bottom. Does it need replacing?", answer: "Not always — surface rust on hardware can often be dealt with by replacing the affected cables, rollers and springs, while the panels themselves may still be sound. We inspect the door in person and tell you plainly whether a repair will hold or a panel replacement is the honest fix. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Tacoma", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "new-york",
    stateName: "New York",
    stateAbbr: "NY",
    citySlug: "rochester",
    cityName: "Rochester",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Rochester, NY",
    description:
      "Garage door repair in Rochester, NY — springs, cables, openers and tracks fixed across 23 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Rochester garages take the full Lake Ontario winter: lake-effect snow, hard freezes, road salt and damp that never quite dries out. Doors here cycle through ice, salt and summer humidity every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 23 Rochester ZIP codes, from Downtown and Park Avenue to the South Wedge, Corn Hill and North Winton Village. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door frozen shut, a spring that snapped on a cold morning, or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Rochester", "Park Avenue", "East Avenue", "South Wedge", "Corn Hill", "NOTA", "Highland Park", "Upper Monroe", "Browncroft", "North Winton Village", "Charlotte", "Maplewood", "Edgerton", "Lyell-Otis", "Beechwood", "Marketview Heights", "Plymouth-Exchange", "Swillburg", "North Winton", "Genesee-Jefferson"],
    zipSummary: "23 ZIP codes across Rochester",
    problemsHeading: "Garage Door Problems We Repair in Rochester",
    problemsIntro: "Lake-effect snow, deep freezes and road salt shape the failures Rochester homeowners see most:",
    problems: [
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Lake-Effect Snow Loads", text: "Heavy snow piled against the bottom of the door adds weight the opener was never meant to lift, and meltwater refreezing in the tracks can jam rollers solid. Clearing snow from the door and fitting a seal that resists freezing keeps the system moving all winter." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Road Salt Rust", text: "Road salt and winter damp rust cables, springs and roller stems, especially in detached garages that never fully dry out. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Opener and Sensor Faults", text: "Worn drive gears, ageing motors and knocked safety sensors cause reversals, grinding or a door that ignores the remote control. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed." }
    ],
    servicesIntro: "Every Rochester visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Rochester include:",
    services: garageServices,
    localHeading: "Serving Rochester Homeowners, Park Ave to the River",
    localParagraphs: [
      "Rochester garages range from older doors behind Park Avenue, Corn Hill and South Wedge homes to detached garages in Browncroft, North Winton Village and Charlotte. Older doors fight salt and freeze damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Rochester coverage spans 23 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      { question: "Which parts of Rochester do you cover for garage door repair?", answer: "We cover 23 Rochester ZIP codes, including Downtown, Park Avenue, East Avenue, the South Wedge, Corn Hill, NOTA, Highland Park, Upper Monroe, Browncroft, North Winton Village, Charlotte, Maplewood, Edgerton, Lyell-Otis, Beechwood, Marketview Heights, Plymouth-Exchange, Swillburg, North Winton and Genesee-Jefferson. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "Snow is piled against my garage door. Should I clear it before calling?", answer: "Yes — clearing snow from the bottom of the door takes weight off the opener and lets us see the seal and tracks properly. Do not force the door if it is frozen to the floor. Book an appointment on this page or call (737) 347-0061 and a technician will free it safely." },
      couponFaq,
      bookingFaq("Rochester", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "iowa",
    stateName: "Iowa",
    stateAbbr: "IA",
    citySlug: "des-moines",
    cityName: "Des Moines",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Des Moines, IA",
    description:
      "Garage door repair in Des Moines, IA — springs, cables, openers and storm-damaged doors fixed across 21 ZIPs. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Des Moines garages take the full Iowa swing: hard winter freezes, spring tornadoes and hail, hot humid summers and big temperature swings in between. Doors here cycle through ice, wind, heat and hail every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 21 Des Moines ZIP codes, from Downtown and the East Village to Sherman Hill, Beaverdale and the Drake neighbourhood. Our technicians diagnose springs, cables, tracks, panels and openers, explain your options, and get the door running safely again.",
      "Door storm-dented, frozen shut, or a spring that let go overnight? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Des Moines", "East Village", "Sherman Hill", "Ingersoll Park", "Drake", "Beaverdale", "Waveland Park", "Waterbury", "South Des Moines", "Highland Park", "Oak Park", "River Bend", "Capitol Park", "Fairgrounds", "Union Park", "Mondamin", "Grays Lake", "Greenwood", "Merrill Park", "Martin Luther King Jr. Park"],
    zipSummary: "21 ZIP codes across Des Moines",
    problemsHeading: "Garage Door Problems We Repair in Des Moines",
    problemsIntro: "Freezes, tornadoes and hail drive most of the repair calls we take in Des Moines:",
    problems: [
      { title: "Hail and Storm Damage", text: "Spring hail dents panels, bends tracks and knocks rollers out of alignment. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Humidity-Swollen Doors", text: "Hot, humid summers swell wooden doors and corrode steel hardware, so a door that once ran smoothly starts to drag, stick or rattle. Adjusting tracks and renewing rollers and hardware during a visit restores smooth, quiet travel." },
      { title: "Worn Rollers and Noisy Doors", text: "Dry, worn rollers and loose hinges make a door rattle and shudder, especially on older sections in Sherman Hill, Beaverdale and the Drake neighbourhood. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." }
    ],
    servicesIntro: "Every Des Moines visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Des Moines include:",
    services: garageServices,
    localHeading: "Serving Des Moines Homeowners, East Village to Beaverdale",
    localParagraphs: [
      "Des Moines garages range from older doors behind Sherman Hill and Beaverdale homes to attached garages in Waveland Park, Waterbury and South Des Moines. Older doors fight freeze and storm damage; larger suburban doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Des Moines coverage spans 21 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of Des Moines do you cover for garage door repair?", answer: "We cover 21 Des Moines ZIP codes, including Downtown, the East Village, Sherman Hill, Ingersoll Park, Drake, Beaverdale, Waveland Park, Waterbury, South Des Moines, Highland Park, Oak Park, River Bend, Capitol Park, the Fairgrounds, Union Park, Mondamin, Grays Lake, Greenwood, Merrill Park and Martin Luther King Jr. Park. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door was dented by hail. Can it be repaired or does it need replacing?", answer: "Many hail-dented doors can be repaired — individual panels can often be replaced without changing the whole door, and bent tracks and rollers can be straightened or renewed. We inspect the door in person and tell you plainly whether a repair will hold or a replacement is the honest fix. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Des Moines", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "california",
    stateName: "California",
    stateAbbr: "CA",
    citySlug: "fresno",
    cityName: "Fresno",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Fresno, CA",
    description:
      "Garage door repair in Fresno, CA — springs, cables, openers and tracks fixed across 19 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Fresno garages bake in Central Valley heat: triple-digit summers, dust off the valley floor, winter tule fog and sharp overnight temperature drops. Heat cooks opener electronics and dries out seals, while dust grinds tracks and rollers every year.",
      "Home Fix Solution provides garage door repair across 19 Fresno ZIP codes, from Downtown and the Tower District to Fig Garden, Woodward Park and North Fresno. Our technicians find the real failure, explain your options clearly, and repair the system so it runs quietly and safely.",
      "Door dragging in the heat, refusing to close, or rattling louder every month? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Fresno", "Tower District", "Fig Garden", "Woodward Park", "North Fresno", "Bullard", "Pinedale", "Hoover", "McLane", "Sunnyside", "Tarpey Village", "Mayfair", "Huntington Boulevard", "Lowell", "Edison", "Calwa", "Malaga", "Muscat", "Sierra Sky Park", "Harlan Ranch"],
    zipSummary: "19 ZIP codes across Fresno",
    problemsHeading: "Garage Door Problems We Repair in Fresno",
    problemsIntro: "Valley heat, dust and winter fog drive most of the repair calls we take in Fresno:",
    problems: [
      { title: "Heat-Strained Openers", text: "A garage that sits above 100 degrees all afternoon is hard on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing — or straining against a door that is out of balance. We test both separately to find the truth." },
      { title: "Dust-Clogged Tracks and Rollers", text: "Valley dust works into tracks and rollers, grinding them down and making the door shudder and drag. A cleaning and hardware renewal during a visit restores smooth travel and takes strain off the opener." },
      { title: "Sun-Perished Seals and Weatherstripping", text: "Strong valley sun cracks bottom seals and side weatherstripping, letting in dust, insects and hot air. A flattened seal also leaves a visible gap of light under the door. New seals restore a snug close and make the garage noticeably more comfortable." },
      { title: "Broken Springs", text: "Years of cycling plus sharp temperature swings fatigue spring steel until it snaps, leaving the door too heavy to lift or stuck halfway. Springs are wound under high tension, so safe replacement needs a technician and a spring matched to your door's weight." },
      { title: "Fog-Damp Rust", text: "Winter tule fog keeps garages damp for days, and moisture rusts cables, springs and roller stems. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." }
    ],
    servicesIntro: "Every Fresno visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Fresno include:",
    services: garageServices,
    localHeading: "Serving Fresno Homeowners, Tower to North Fresno",
    localParagraphs: [
      "Fresno garages range from older doors behind Tower District and Fig Garden homes to attached garages in Woodward Park, North Fresno and Bullard. Older doors fight heat-worn hardware; larger suburban doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Fresno coverage spans 19 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Opener Installation",
    faqs: [
      { question: "Which parts of Fresno do you cover for garage door repair?", answer: "We cover 19 Fresno ZIP codes, including Downtown, the Tower District, Fig Garden, Woodward Park, North Fresno, Bullard, Pinedale, Hoover, McLane, Sunnyside, Tarpey Village, Mayfair, Huntington Boulevard, Lowell, Edison, Calwa, Malaga, Muscat, Sierra Sky Park and Harlan Ranch. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door opener struggles in the summer heat. Is it the opener or the door?", answer: "It can be either — heat strains opener motors, but a door that is out of balance makes the opener work far harder than it should. We test the door's balance separately from the opener, so you only repair or replace the part that has actually failed. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Fresno", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "tennessee",
    stateName: "Tennessee",
    stateAbbr: "TN",
    citySlug: "knoxville",
    cityName: "Knoxville",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Knoxville, TN",
    description:
      "Garage door repair in Knoxville, TN — springs, cables, openers and storm-damaged doors fixed across 19 ZIPs. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Knoxville garages sit at the edge of the Smokies: humid summers, severe spring storms, ice in winter and mountain weather that changes fast. Doors here cycle through hail, wind, heat and ice every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 19 Knoxville ZIP codes, from Downtown and the Old City to Fourth and Gill, Sequoyah Hills and Bearden. Our technicians diagnose springs, cables, tracks, panels and openers, explain your options, and get the door running safely again.",
      "Door storm-dented, frozen shut, or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Knoxville", "Old City", "Fourth and Gill", "Fort Sanders", "Sequoyah Hills", "Bearden", "Fountain City", "North Knoxville", "South Knoxville", "Island Home", "Vestal", "Lonsdale", "Mechanicsville", "Parkridge", "Holston Hills", "Whittle Springs", "West Hills", "Cedar Bluff", "Karns", "Halls"],
    zipSummary: "19 ZIP codes across Knoxville",
    problemsHeading: "Garage Door Problems We Repair in Knoxville",
    problemsIntro: "Storms, humidity and mountain weather drive most of the repair calls we take in Knoxville:",
    problems: [
      { title: "Storm and Hail Damage", text: "Spring storms dent panels, bend tracks and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Humidity-Swollen Doors", text: "High humidity swells wooden doors and corrodes steel hardware, so a door that once ran smoothly starts to drag, stick or rattle. Adjusting tracks and renewing rollers and hardware during a visit restores smooth, quiet travel." },
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Ice-Frozen Doors", text: "Winter ice can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Worn Rollers and Noisy Doors", text: "Dry, worn rollers and loose hinges make a door rattle and shudder, especially on older sections in Fourth and Gill, Parkridge and Mechanicsville. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." }
    ],
    servicesIntro: "Every Knoxville visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Knoxville include:",
    services: garageServices,
    localHeading: "Serving Knoxville Homeowners, Old City to Fountain City",
    localParagraphs: [
      "Knoxville garages range from older doors behind Fourth and Gill and Old City homes to attached garages in Sequoyah Hills, Bearden and Fountain City. Older doors fight storm and humidity damage; larger suburban doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Knoxville coverage spans 19 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of Knoxville do you cover for garage door repair?", answer: "We cover 19 Knoxville ZIP codes, including Downtown, the Old City, Fourth and Gill, Fort Sanders, Sequoyah Hills, Bearden, Fountain City, North Knoxville, South Knoxville, Island Home, Vestal, Lonsdale, Mechanicsville, Parkridge, Holston Hills, Whittle Springs, West Hills, Cedar Bluff, Karns and Halls. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door drags and sticks in summer. What causes that?", answer: "Usually humidity swelling the door or its frame, plus worn rollers and tracks that no longer guide it cleanly. We adjust the tracks, renew rollers and hardware, and check the door's balance — most dragging doors run smoothly again after one visit. Book online or call (737) 347-0061." },
      couponFaq,
      bookingFaq("Knoxville", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "alabama",
    stateName: "Alabama",
    stateAbbr: "AL",
    citySlug: "mobile",
    cityName: "Mobile",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Mobile, AL",
    description:
      "Garage door repair in Mobile, AL — springs, cables, openers and storm-damaged doors fixed across 18 ZIPs. Call (737) 347-0061 or book online today.",
    heroImage: garageImage,
    intro: [
      "Mobile garages fight Gulf Coast weather: hurricane season, driving rain, heat and humidity that never really leaves. Moisture swells wooden doors and corrodes steel hardware year-round, and every storm season tests whether the door can hold against wind and water.",
      "Home Fix Solution provides garage door repair across 18 Mobile ZIP codes, from Downtown and Midtown to Spring Hill, West Mobile and Tillmans Corner. Our technicians find the real failure, explain your options clearly, and repair the system so it runs quietly and safely.",
      "Door dragging in the humidity, rattling louder every month, or damaged after a storm? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Mobile", "Midtown", "Spring Hill", "West Mobile", "Tillmans Corner", "Oakleigh Garden District", "Leinkauf", "Church Street East", "De Tonti Square", "Old Dauphin Way", "Ashland Place", "Crichton", "Toulminville", "Moffett Road", "Plateau", "Trinity Gardens", "Birdville", "Happy Hills", "Dauphin Acres", "Fulton Road"],
    zipSummary: "18 ZIP codes across Mobile",
    problemsHeading: "Garage Door Problems We Repair in Mobile",
    problemsIntro: "Hurricanes, humidity and heat drive most of the repair calls we take in Mobile:",
    problems: [
      { title: "Storm and Wind Damage", text: "Hurricane-season wind and driving rain bend tracks, dent panels and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Humidity-Swollen Doors", text: "High humidity swells wooden doors and corrodes steel hardware, so a door that once ran smoothly starts to drag, stick or rattle. Adjusting tracks and renewing rollers and hardware during a visit restores smooth, quiet travel." },
      { title: "Salt Air and Moisture Rust", text: "Gulf air and standing damp rust cables, springs and roller stems, especially on doors in low-lying streets. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Heat-Strained Openers", text: "A garage that bakes in Gulf sun all afternoon is hard on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing — or straining against a door that is out of balance. We test both separately to find the truth." },
      { title: "Water Under the Door", text: "Heavy rain finds its way under flattened bottom seals and tired weatherstripping, soaking stored boxes and rusting the bottom panel. New seals and panel repairs keep Mobile weather on the outside where it belongs." }
    ],
    servicesIntro: "Every Mobile visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Mobile include:",
    services: garageServices,
    localHeading: "Serving Mobile Homeowners, Downtown to Spring Hill",
    localParagraphs: [
      "Mobile garages range from historic-district doors in Oakleigh Garden District, Leinkauf and De Tonti Square to attached garages in Spring Hill, West Mobile and Tillmans Corner. Older doors fight humidity and storm damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Mobile coverage spans 18 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Emergency Garage Door Repair",
    faqs: [
      { question: "Which parts of Mobile do you cover for garage door repair?", answer: "We cover 18 Mobile ZIP codes, including Downtown, Midtown, Spring Hill, West Mobile, Tillmans Corner, the Oakleigh Garden District, Leinkauf, Church Street East, De Tonti Square, Old Dauphin Way, Ashland Place, Crichton, Toulminville, Moffett Road, Plateau, Trinity Gardens, Birdville, Happy Hills, Dauphin Acres and Fulton Road. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door was damaged in a storm. Should I still use the opener?", answer: "If the door is bent, off its tracks or visibly out of balance, do not run the opener — it can tear the door further or burn out the motor. Leave the door as it is and book an appointment on this page or call (737) 347-0061. We will check panels, tracks, rollers and cables before anything is operated again." },
      couponFaq,
      bookingFaq("Mobile", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "ohio",
    stateName: "Ohio",
    stateAbbr: "OH",
    citySlug: "akron",
    cityName: "Akron",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Akron, OH",
    description:
      "Garage door repair in Akron, OH — springs, cables, openers and tracks fixed across 18 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Akron garages take the full Ohio swing: lake-effect snow, hard freezes, road salt and humid summers. Doors here cycle through ice, salt and heat every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 18 Akron ZIP codes, from Downtown and Highland Square to West Hill, Firestone Park and Ellet. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door frozen shut, a spring that snapped on a cold morning, or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Akron", "Highland Square", "West Hill", "Wallhaven", "Firestone Park", "Kenmore", "Ellet", "Goodyear Heights", "North Hill", "Chapel Hill", "Merriman Valley", "Fairlawn Heights", "Sherbondy Hill", "Middlebury", "Lane-Wooster", "University Park", "Summit Lake", "Rolling Acres", "East Akron", "Cascade Valley"],
    zipSummary: "18 ZIP codes across Akron",
    problemsHeading: "Garage Door Problems We Repair in Akron",
    problemsIntro: "Freezes, snow and road salt shape the failures Akron homeowners see most:",
    problems: [
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Road Salt Rust", text: "Road salt and winter damp rust cables, springs and roller stems, especially in detached garages that never fully dry out. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Lake-Effect Snow Loads", text: "Heavy snow piled against the bottom of the door adds weight the opener was never meant to lift, and meltwater refreezing in the tracks can jam rollers solid. Clearing snow from the door and fitting a seal that resists freezing keeps the system moving all winter." },
      { title: "Worn Rollers and Noisy Doors", text: "Dry, worn rollers and loose hinges make a door rattle and shudder, especially on older sections in Highland Square, West Hill and North Hill. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." }
    ],
    servicesIntro: "Every Akron visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Akron include:",
    services: garageServices,
    localHeading: "Serving Akron Homeowners, Highland Square to Ellet",
    localParagraphs: [
      "Akron garages range from older doors behind Highland Square and West Hill homes to attached garages in Firestone Park, Ellet and Goodyear Heights. Older doors fight salt and freeze damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Akron coverage spans 18 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Cable Repair",
    faqs: [
      { question: "Which parts of Akron do you cover for garage door repair?", answer: "We cover 18 Akron ZIP codes, including Downtown, Highland Square, West Hill, Wallhaven, Firestone Park, Kenmore, Ellet, Goodyear Heights, North Hill, Chapel Hill, Merriman Valley, Fairlawn Heights, Sherbondy Hill, Middlebury, Lane-Wooster, University Park, Summit Lake, Rolling Acres, East Akron and Cascade Valley. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door spring broke on a cold morning. Is the door safe to force open?", answer: "No — a door without a working spring is far heavier than it looks and can slam down or jam in its tracks. Leave it closed if you can and book an appointment on this page or call (737) 347-0061. A technician will fit a spring matched to your door's weight." },
      couponFaq,
      bookingFaq("Akron", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "florida",
    stateName: "Florida",
    stateAbbr: "FL",
    citySlug: "st-petersburg",
    cityName: "St. Petersburg",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in St. Petersburg, FL",
    description:
      "Garage door repair in St. Petersburg, FL — springs, cables, openers and storm-damaged doors fixed across 17 ZIPs. Call (737) 347-0061.",
    heroImage: garageImage,
    intro: [
      "St. Petersburg garages fight salt air, tropical humidity and hurricane season. Corrosion works on springs, cables and tracks year-round, summer sun bakes seals and opener electronics, and every storm season tests whether the door can hold against wind and driving rain.",
      "Home Fix Solution provides garage door repair across 17 St. Petersburg ZIP codes, from Downtown and Old Northeast to Kenwood, Crescent Lake and Shore Acres. Our technicians find the real failure, explain your options clearly, and repair the system so it runs quietly and safely.",
      "Door dragging in the humidity, rattling louder every month, or damaged after a storm? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown St. Petersburg", "Old Northeast", "Crescent Heights", "Crescent Lake", "Kenwood", "Grand Central District", "Edge District", "Historic Uptown", "Euclid-St. Paul", "Roser Park", "Bartlett Park", "Childs Park", "Lakewood Estates", "Shore Acres", "Snell Isle", "Coffee Pot Bayou", "Meadowlawn", "Disston Heights", "Fossil Park", "Jungle Terrace"],
    zipSummary: "17 ZIP codes across St. Petersburg",
    problemsHeading: "Garage Door Problems We Repair in St. Petersburg",
    problemsIntro: "Salt air, humidity and storm season drive most of the repair calls we take in St. Petersburg:",
    problems: [
      { title: "Salt Air Corrosion", text: "Coastal air corrodes springs, cables, roller stems and hinges far faster than inland. A frayed cable can fail suddenly and drop one side of the door, so broken strands, heavy rust or a door that has started to sag mean it is time for an inspection." },
      { title: "Storm and Wind Damage", text: "Hurricane-season wind and driving rain bend tracks, dent panels and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Heat-Strained Openers", text: "A garage that bakes in tropical sun all afternoon is hard on opener motors, belts and circuit boards. An opener that hums, reverses or stops responding in summer may be failing — or straining against a door that is out of balance. We test both separately to find the truth." },
      { title: "Sun-Perished Seals and Weatherstripping", text: "Strong Florida sun cracks bottom seals and side weatherstripping, letting in humidity, insects and rain. A flattened seal also leaves a visible gap of light under the door. New seals restore a snug close and make the garage noticeably drier." },
      { title: "Humidity-Swollen Doors", text: "High humidity swells wooden doors and corrodes steel hardware, so a door that once ran smoothly starts to drag, stick or rattle. Adjusting tracks and renewing rollers and hardware during a visit restores smooth, quiet travel." }
    ],
    servicesIntro: "Every St. Petersburg visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in St. Petersburg include:",
    services: garageServices,
    localHeading: "Serving St. Petersburg Homeowners, Downtown to Shore Acres",
    localParagraphs: [
      "St. Petersburg garages range from historic-district doors in Old Northeast, Kenwood and Euclid-St. Paul to attached garages in Shore Acres, Snell Isle and Lakewood Estates. Waterfront doors fight salt corrosion hardest; inland doors fight heat and humidity, and our technicians work on all of them.",
      "Our St. Petersburg coverage spans 17 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Opener Installation",
    faqs: [
      { question: "Which parts of St. Petersburg do you cover for garage door repair?", answer: "We cover 17 St. Petersburg ZIP codes, including Downtown, Old Northeast, Crescent Heights, Crescent Lake, Kenwood, the Grand Central District, the Edge District, Historic Uptown, Euclid-St. Paul, Roser Park, Bartlett Park, Childs Park, Lakewood Estates, Shore Acres, Snell Isle, Coffee Pot Bayou, Meadowlawn, Disston Heights, Fossil Park and Jungle Terrace. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door was damaged in a storm. Should I still use the opener?", answer: "If the door is bent, off its tracks or visibly out of balance, do not run the opener — it can tear the door further or burn out the motor. Leave the door as it is and book an appointment on this page or call (737) 347-0061. We will check panels, tracks, rollers and cables before anything is operated again." },
      couponFaq,
      bookingFaq("St. Petersburg", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "connecticut",
    stateName: "Connecticut",
    stateAbbr: "CT",
    citySlug: "hartford",
    cityName: "Hartford",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Hartford, CT",
    description:
      "Garage door repair in Hartford, CT — springs, cables, openers and tracks fixed across 16 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Hartford garages take the full New England swing: nor'easters, hard freezes, road salt and humid summers. Doors here cycle through ice, salt and heat every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 16 Hartford ZIP codes, from Downtown and Asylum Hill to the West End, Frog Hollow and Parkville. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door frozen shut, a spring that snapped on a cold morning, or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Hartford", "Asylum Hill", "West End", "Frog Hollow", "Parkville", "South End", "South Green", "Sheldon-Charter Oak", "Barry Square", "Behind the Rocks", "Blue Hills", "Clay-Arsenal", "North Meadows", "Upper Albany", "Rocky Ridge", "South West", "Maple Avenue", "South Meadows", "Colt Park", "Downtown North"],
    zipSummary: "16 ZIP codes across Hartford",
    problemsHeading: "Garage Door Problems We Repair in Hartford",
    problemsIntro: "Nor'easters, freezes and road salt shape the failures Hartford homeowners see most:",
    problems: [
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Road Salt Rust", text: "Road salt and winter damp rust cables, springs and roller stems, especially in detached garages that never fully dry out. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Nor'easter Wind Damage", text: "Nor'easter wind and driving rain bend tracks, dent panels and tear weatherstripping loose. Damage that looks cosmetic can still throw the door out of balance, so a post-storm check of panels, tracks, rollers and cables is worthwhile before the opener is damaged too." },
      { title: "Worn Rollers and Noisy Doors", text: "Dry, worn rollers and loose hinges make a door rattle and shudder, especially on older sections in the West End, Frog Hollow and Parkville. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." }
    ],
    servicesIntro: "Every Hartford visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Hartford include:",
    services: garageServices,
    localHeading: "Serving Hartford Homeowners, Asylum Hill to Parkville",
    localParagraphs: [
      "Hartford garages range from older doors behind West End and Frog Hollow homes to attached garages in Parkville, the South End and Blue Hills. Older doors fight salt and freeze damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Hartford coverage spans 16 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Spring Replacement",
    faqs: [
      { question: "Which parts of Hartford do you cover for garage door repair?", answer: "We cover 16 Hartford ZIP codes, including Downtown, Asylum Hill, the West End, Frog Hollow, Parkville, the South End, South Green, Sheldon-Charter Oak, Barry Square, Behind the Rocks, Blue Hills, Clay-Arsenal, North Meadows, Upper Albany, Rocky Ridge, the South West, Maple Avenue and South Meadows. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door spring broke on a cold morning. Is the door safe to force open?", answer: "No — a door without a working spring is far heavier than it looks and can slam down or jam in its tracks. Leave it closed if you can and book an appointment on this page or call (737) 347-0061. A technician will fit a spring matched to your door's weight." },
      couponFaq,
      bookingFaq("Hartford", "Garage Door Repair")
    ]
  },
  {
    stateSlug: "indiana",
    stateName: "Indiana",
    stateAbbr: "IN",
    citySlug: "fort-wayne",
    cityName: "Fort Wayne",
    serviceSlug: "garage-door-repair",
    serviceTitle: "Garage Door Repair",
    category: "Garage Door",
    title: "Garage Door Repair in Fort Wayne, IN",
    description:
      "Garage door repair in Fort Wayne, IN — springs, cables, openers and tracks fixed across 16 ZIP codes. Call (737) 347-0061 or book online.",
    heroImage: garageImage,
    intro: [
      "Fort Wayne garages take the full Indiana swing: lake-effect snow, hard freezes, road salt and humid summers. Doors here cycle through ice, salt and heat every year, and the hardware wears in step.",
      "Home Fix Solution provides garage door repair across 16 Fort Wayne ZIP codes, from Downtown and West Central to Southwood Park, Lakeside and Waynedale. Our technicians trace the fault to the spring, cable, roller, track, panel or opener, explain the options plainly, and repair the door so it runs safely again.",
      "Door frozen shut, a spring that snapped on a cold morning, or an opener that has stopped answering? Book a two-hour appointment slot online or call us Monday to Saturday, 8 AM to 7 PM."
    ],
    areas: ["Downtown Fort Wayne", "West Central", "Southwood Park", "Williams-Woodland Park", "North Highlands", "Lakeside", "Forest Park", "East State", "Waynedale", "Aboite", "Southwest", "Pine Valley", "Georgetown", "Northcrest", "Lincolnshire", "Harvester", "Foster Park", "South Wayne", "Fairfield", "Bloomingdale"],
    zipSummary: "16 ZIP codes across Fort Wayne",
    problemsHeading: "Garage Door Problems We Repair in Fort Wayne",
    problemsIntro: "Freezes, snow and road salt shape the failures Fort Wayne homeowners see most:",
    problems: [
      { title: "Springs Snapped in Winter Cold", text: "Steel springs lose flexibility in hard freezes, and a cold morning is when many finally snap — often with a bang heard through the house. Without the spring the door is too heavy to lift safely, and replacement under tension needs a technician and a spring matched to your door's weight." },
      { title: "Doors Frozen to the Floor", text: "Meltwater that refreezes overnight can glue the bottom seal to the concrete, so the opener strains and the door will not budge. Forcing it risks tearing the seal or burning out the opener — a technician can free it safely and fit a seal that resists freezing." },
      { title: "Road Salt Rust", text: "Road salt and winter damp rust cables, springs and roller stems, especially in detached garages that never fully dry out. A frayed cable can fail suddenly and drop one side of the door, so broken strands or heavy rust mean it is time for an inspection." },
      { title: "Lake-Effect Snow Loads", text: "Heavy snow piled against the bottom of the door adds weight the opener was never meant to lift, and meltwater refreezing in the tracks can jam rollers solid. Clearing snow from the door and fitting a seal that resists freezing keeps the system moving all winter." },
      { title: "Worn Rollers and Noisy Doors", text: "Dry, worn rollers and loose hinges make a door rattle and shudder, especially on older sections in West Central, Southwood Park and Williams-Woodland Park. Renewing rollers and hardware during a visit quiets the door and reduces strain on the opener." }
    ],
    servicesIntro: "Every Fort Wayne visit starts with a full-system inspection, so the repair fixes the cause, not just the symptom. Garage door services available in Fort Wayne include:",
    services: garageServices,
    localHeading: "Serving Fort Wayne Homeowners, West Central to Waynedale",
    localParagraphs: [
      "Fort Wayne garages range from older doors behind West Central and Southwood Park homes to attached garages in Waynedale, Aboite and Northcrest. Older doors fight salt and freeze damage; larger doors put heavier loads on springs and openers, and our technicians work on all of them.",
      "Our Fort Wayne coverage spans 16 ZIP codes across the city. When you book, we ask for your ZIP and address first, so your request is matched to the right service path before your appointment slot is confirmed."
    ],
    reviewService: "Garage Door Repair",
    faqs: [
      { question: "Which parts of Fort Wayne do you cover for garage door repair?", answer: "We cover 16 Fort Wayne ZIP codes, including Downtown, West Central, Southwood Park, Williams-Woodland Park, North Highlands, Lakeside, Forest Park, East State, Waynedale, Aboite, Southwest, Pine Valley, Georgetown, Northcrest, Lincolnshire, Harvester, Foster Park, South Wayne, Fairfield and Bloomingdale. Enter your ZIP in the booking form and we will confirm coverage for your address when we call you back." },
      { question: "My garage door spring broke on a cold morning. Is the door safe to force open?", answer: "No — a door without a working spring is far heavier than it looks and can slam down or jam in its tracks. Leave it closed if you can and book an appointment on this page or call (737) 347-0061. A technician will fit a spring matched to your door's weight." },
      couponFaq,
      bookingFaq("Fort Wayne", "Garage Door Repair")
    ]
  },

];

export function getCityPage(state: string, city: string, service: string) {
  return cityPages.find(
    (page) =>
      page.stateSlug === state && page.citySlug === city && page.serviceSlug === service
  );
}

export function cityPagePath(page: CityPageData) {
  return `/areas-we-serve/${page.stateSlug}/${page.citySlug}/${page.serviceSlug}`;
}

/** Other city pages in the same city (for cross-linking, e.g. the Houston pair). */
export function siblingCityPages(page: CityPageData) {
  return cityPages.filter(
    (other) =>
      other.stateSlug === page.stateSlug &&
      other.citySlug === page.citySlug &&
      other.serviceSlug !== page.serviceSlug
  );
}

