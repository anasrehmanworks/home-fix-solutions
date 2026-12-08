/* Dedicated city service pages (Master Plan §5).
   Coverage figures come ONLY from the owner's verified ZIP files
   (~/workspace/hfs-seo/COVERAGE.md): garage list for garage pages, the
   chimney/duct list for the Houston duct page. Area names are neighbourhoods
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
    "Call 757-908-4102 or use the booking form on this page. Choose your service, add your address and ZIP, and pick a two-hour appointment slot — we are open Monday to Saturday, 8 AM to 7 PM, and we will call you within 10 minutes to confirm your booking."
});

const couponFaq: CityFaq = {
  question: "Can I save money on my garage door repair?",
  answer:
    "Yes. Mention code HFSREPAIR10 when you book to save $10 on garage door repairs up to $150. The offer details are on our coupons page, and the code can be added when you request your appointment."
};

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
      "Garage door repair in Houston, TX — broken springs, cables, openers, tracks and panels fixed for local homeowners. Call 757-908-4102 or book online.",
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
          "Do not try to force the door or lift it by hand — a broken spring or cable is the most likely cause, and both are under tension. Book an emergency appointment on this page or call 757-908-4102. Our booking form includes an Emergency Service option for doors that are stuck, off track or will not close."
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
      "Garage door repair across Dallas–Fort Worth — broken springs, openers, cables, tracks and panels repaired for homeowners. Call 757-908-4102 or book online.",
    heroImage: garageImage,
    intro: [
      "Across Dallas–Fort Worth, the garage is where the day starts and ends — and North Texas weather works a garage door hard. Summer heat bakes opener electronics in uninsulated garages, and spring storm season sends wind and hail against panels and tracks. When something gives, it is usually the hardest-working part in the system: a spring, a cable or the opener.",
      "Home Fix Solution covers the Dallas–Fort Worth metro with 90 verified ZIP codes — 54 in Dallas and 36 in Fort Worth. Our technicians inspect the full system, explain what failed and what it means, and repair springs, cables, rollers, tracks, panels and openers for homeowners across the metroplex.",
      "Book a two-hour appointment slot online or call 757-908-4102, Monday to Saturday, 8 AM to 7 PM. If your door is stuck, off track or will not close, the booking form also offers an Emergency Service option."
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
      "Garage door repair in Miami, FL — storm-damaged panels, broken springs, openers and tracks repaired for homeowners. Call 757-908-4102 or book online.",
    heroImage: garageImage,
    intro: [
      "Miami is tough on garage doors. Salt air corrodes springs, cables and hardware faster than almost anywhere in the country, humidity works on every moving part, and hurricane season tests every panel and track with wind and flying debris. A door that was fine in spring can be grinding, rusting or hanging crooked by fall.",
      "Home Fix Solution provides garage door repair across 63 Miami ZIP codes, from Miami Beach and Brickell to Coral Gables, Doral and Kendall. Our technicians inspect the whole system — springs, cables, rollers, tracks, panels, opener and safety sensors — explain the options in plain language, and repair what's needed to get your door running safely again.",
      "Book online in a two-hour slot or call 757-908-4102, Monday to Saturday, 8 AM to 7 PM. Stuck, off-track and storm-damaged doors can be requested as Emergency Service in the booking form."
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
      "Garage door repair in San Antonio, TX — broken springs, openers, cables and tracks repaired for local homeowners. Call 757-908-4102 or book online.",
    heroImage: garageImage,
    intro: [
      "San Antonio garages take a beating from the Texas sun. Months of triple-digit heat build up inside closed garages, ageing opener electronics, drying out lubricants and cycling springs through the hottest conditions in the country — and San Antonio's sprawling single-family neighbourhoods mean most homes depend on that door several times a day.",
      "Home Fix Solution provides garage door repair across 65 San Antonio ZIP codes, from Alamo Heights and Monte Vista out to Stone Oak, the Medical Center area and Leon Valley. Our technicians inspect the complete system, explain what failed in plain terms, and repair springs, cables, rollers, tracks, panels and openers.",
      "Book a two-hour appointment slot online or call 757-908-4102, Monday to Saturday, 8 AM to 7 PM. Doors that are stuck, off track or will not close can be booked as Emergency Service."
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
      "Garage door repair in Los Angeles, CA — springs, openers, cables, tracks and panels repaired for homeowners across the city. Call 757-908-4102 or book online.",
    heroImage: garageImage,
    intro: [
      "Los Angeles homes carry garage doors of every era: heavy wooden doors on 1920s craftsman garages, mid-century doors in the Valley-facing neighbourhoods, modern sectional doors on hillside builds. Older doors and older openers fail in older ways — fatigued springs, stretched cables, motors that have simply run their last cycle.",
      "Home Fix Solution provides garage door repair across 67 Los Angeles ZIP codes, from Downtown and Hollywood through Silver Lake, Koreatown and Highland Park to Culver City. Our technicians inspect the entire system, explain the options honestly — repair, or replacement when a door is genuinely at the end of its life — and complete the work with a full safety check.",
      "Book a two-hour appointment slot online or call 757-908-4102, Monday to Saturday, 8 AM to 7 PM. Stuck and off-track doors can be requested as Emergency Service."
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
      "Garage door repair in Phoenix, AZ — heat-worn springs, openers, cables and tracks repaired for local homeowners. Call 757-908-4102 or book online.",
    heroImage: garageImage,
    intro: [
      "A Phoenix garage in July is the hottest room in the house — and everything in it suffers. Opener circuit boards and backup batteries cook, lubricants thin and dry out, springs cycle-fatigue faster, and rubber seals bake hard. It is no surprise that Phoenix garage doors so often quit in the middle of summer, exactly when nobody wants to park outside.",
      "Home Fix Solution provides garage door repair across 51 Phoenix ZIP codes, from Downtown and Arcadia through North Phoenix and Desert Ridge to Ahwatukee and Laveen. Our technicians inspect the complete system, explain the failure and your options, and repair springs, cables, rollers, tracks, panels and openers.",
      "Book a two-hour appointment slot online or call 757-908-4102, Monday to Saturday, 8 AM to 7 PM. Doors stuck open or shut can be booked as Emergency Service."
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
      "Garage door repair in Chicago, IL — cold-snapped springs, frozen, stuck or off-track doors repaired for homeowners. Call 757-908-4102 or book online.",
    heroImage: garageImage,
    intro: [
      "Chicago winters are a garage door's hardest season. Deep cold makes spring steel brittle, so springs snap on the coldest mornings of the year — often with a bang, and often with your car trapped inside. Doors freeze to their thresholds, road salt corrodes cables and bottom hardware, and openers strain against all of it.",
      "Home Fix Solution provides garage door repair across 64 Chicago ZIP codes, from the Loop and Lincoln Park through Logan Square and Hyde Park to Beverly and Edison Park. Our technicians inspect the full system, explain what the cold has done to it, and repair springs, cables, rollers, tracks, panels and openers.",
      "Book a two-hour appointment slot online or call 757-908-4102, Monday to Saturday, 8 AM to 7 PM. A door that will not open on a January morning can be requested as Emergency Service."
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
          "Yes — a broken spring is one of the most common winter repairs, and doors that will not open can be booked as Emergency Service in our booking form or by calling 757-908-4102. Do not keep running the opener against a broken spring; it can damage the motor. Spring replacement involves high tension and is handled by a technician."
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
      "Air duct cleaning in Houston, TX — supply and return ducts, vents and registers cleaned for local homeowners. Call 757-908-4102 or book online.",
    heroImage: ductImage,
    intro: [
      "In Houston, your air conditioner — and the ductwork that carries its air — runs for most of the year. Every hour it runs, the system pulls household dust, pollen tracked in from outside, pet dander and renovation debris through returns and along duct walls. Over the years that buildup collects where you cannot see it: inside supply runs, return ducts and behind registers.",
      "Home Fix Solution provides air duct cleaning across the same 98 Houston ZIP codes we cover for chimney and dryer vent services, from Downtown and the Heights to the Energy Corridor and Alief. A visit covers your supply vents, return ducts and registers, and finishes with a review of the system — so you know exactly what was cleaned and what condition it is in.",
      "Book a two-hour appointment slot online or call 757-908-4102, Monday to Saturday, 8 AM to 7 PM. If you are booking garage door repair in Houston as well, you can request both services and we will coordinate them when we call to confirm."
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
  }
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

