/* Dedicated state service pages (Master Plan §5, owner instruction 2026-12-10:
   "make all the state and city different pages where we provide services").
   Coverage figures come ONLY from the owner's verified ZIP files
   (~/workspace/hfs-seo/COVERAGE.md): garage list for garage door coverage,
   the chimney/duct list for air duct, chimney and dryer vent coverage.
   HVAC, plumbing, electrical, locksmith, roofing and appliance repair are
   complete-USA coverage per the owner. Never add a state, ZIP count, review,
   price or claim that is not backed by those files or lib/reviews.ts. */

export type StateFaq = { question: string; answer: string };

export type StatePageData = {
  stateSlug: string;
  stateName: string;
  stateAbbr: string;
  title: string;
  description: string;
  heroImage: string;
  intro: string[];
  /** Verified coverage facts, one line per coverage-gated service family. */
  coverageFacts: { label: string; text: string }[];
  localHeading: string;
  localParagraphs: string[];
  faqs: StateFaq[];
};

const stateBookingFaq = (state: string): StateFaq => ({
  question: `How do I book a home service in ${state}?`,
  answer:
    "Call (737) 347-0061 or use the booking form on this page. Choose your service, add your address and ZIP, and pick a two-hour appointment slot — we are open Monday to Saturday, 8 AM to 7 PM, and we will call you within 10 minutes to confirm your booking and coverage for your exact address."
});

export const statePages: StatePageData[] = [
  {
    stateSlug: "texas",
    stateName: "Texas",
    stateAbbr: "TX",
    title: "Home Services in Texas — Garage Door, Air Duct & More",
    description:
      "Home services in Texas — garage door repair across 442 verified ZIP codes, plus air duct, chimney and dryer vent cleaning, HVAC, plumbing and more. Call (737) 347-0061.",
    heroImage: "/site-images/garage-door-repair.jpg",
    intro: [
      "Texas is one of our deepest coverage states. Home Fix Solution provides garage door repair across 442 verified Texas ZIP codes in 72 cities, and air duct cleaning, chimney cleaning and dryer vent cleaning across 300 verified ZIP codes in Houston, San Antonio, Dallas, Austin and Fort Worth. HVAC, plumbing, electrical, locksmith, roofing and appliance repair requests are covered across the state.",
      "Texas homes put their systems through a lot: Gulf humidity on the coast, long air-conditioning seasons that load ductwork with dust, hail and storm seasons in North Texas, and garage doors cycling several times a day in single-family neighbourhoods from Houston to El Paso. Our Texas city pages below list the exact neighbourhoods and ZIP codes we serve in each metro, with local FAQs and direct booking.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, we ask for your ZIP first and confirm coverage for your exact address when we call you back."
    ],
    coverageFacts: [
      {
        label: "Garage Door Repair in Texas",
        text: "442 verified ZIP codes across 72 Texas cities — deepest in Houston (98 ZIP codes), San Antonio (65), Dallas (54), Austin (47) and Fort Worth (36)."
      },
      {
        label: "Air Duct, Chimney & Dryer Vent Cleaning in Texas",
        text: "300 verified ZIP codes across 5 Texas cities: Houston, San Antonio, Dallas, Austin and Fort Worth."
      },
      {
        label: "HVAC, Plumbing, Electrical, Locksmith, Roofing & Appliance Repair",
        text: "Covered across Texas — book online or call and we will confirm the service path for your address."
      }
    ],
    localHeading: "Serving Texas Homeowners, Metro to Metro",
    localParagraphs: [
      "Our Texas footprint is built around the state's big single-family metros. Houston is our deepest single city anywhere — 98 ZIP codes for garage door, air duct and dryer vent services. Dallas–Fort Worth adds a 90-ZIP metro cluster, San Antonio 65 ZIP codes, and Austin 47, with garage door coverage reaching a further 67 Texas cities beyond the big five.",
      "That depth matters when something breaks: a snapped garage door spring in Katy, a dust-loaded duct system in Plano, or a lint-choked dryer vent in San Antonio all book through the same simple flow — pick a two-hour slot, and we call you within 10 minutes to confirm. Current offers apply in Texas too, including HFSREPAIR10 for garage door repairs and HFSDUCT10 for air duct cleaning."
    ],
    faqs: [
      {
        question: "Which Texas cities do you cover?",
        answer:
          "Garage door repair covers 442 verified ZIP codes in 72 Texas cities, including Houston, San Antonio, Dallas, Austin and Fort Worth. Air duct cleaning, chimney cleaning and dryer vent cleaning cover 300 verified ZIP codes in Houston, San Antonio, Dallas, Austin and Fort Worth. Enter your ZIP in the booking form and we will confirm coverage for your exact address when we call back."
      },
      {
        question: "What home services can I book in Texas?",
        answer:
          "Garage door repair, air duct cleaning, chimney cleaning and dryer vent cleaning in our verified Texas coverage areas, plus HVAC, plumbing, electrical, locksmith, roofing and appliance repair across the state. Each city page below lists the services and ZIP codes covered in that metro."
      },
      {
        question: "Are there any current offers for Texas homeowners?",
        answer:
          "Yes. Mention code HFSREPAIR10 to save $10 on garage door repairs up to $150, HFSDUCT10 to save $10 on air duct cleaning, or HFSCHIMNEY10 to save $10 on chimney cleaning. Full offer details are on our coupons page."
      },
      stateBookingFaq("Texas")
    ]
  },
  {
    stateSlug: "florida",
    stateName: "Florida",
    stateAbbr: "FL",
    title: "Home Services in Florida — Garage Door, Air Duct & More",
    description:
      "Home services in Florida — garage door repair across 651 verified ZIP codes, plus air duct, chimney and dryer vent cleaning, HVAC, plumbing and more. Call (737) 347-0061.",
    heroImage: "/site-images/garage-door-repair.jpg",
    intro: [
      "Florida is our deepest garage door state. Home Fix Solution provides garage door repair across 651 verified Florida ZIP codes in 175 cities, and air duct cleaning, chimney cleaning and dryer vent cleaning across 292 verified ZIP codes in 18 cities including Miami, Jacksonville, Orlando, Fort Lauderdale and Tampa. HVAC, plumbing, electrical, locksmith, roofing and appliance repair requests are covered across the state.",
      "Florida homes run their systems year-round: air conditioning that rarely rests, salt air and humidity working on garage door hardware, and storm seasons that test panels, tracks and openers. Our Florida city pages below list the exact neighbourhoods and ZIP codes we serve in each metro, with local FAQs and direct booking.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, we ask for your ZIP first and confirm coverage for your exact address when we call you back."
    ],
    coverageFacts: [
      {
        label: "Garage Door Repair in Florida",
        text: "651 verified ZIP codes across 175 Florida cities — deepest in Miami (63 ZIP codes), Jacksonville (36), Orlando (32), Fort Lauderdale (29) and Tampa (27)."
      },
      {
        label: "Air Duct, Chimney & Dryer Vent Cleaning in Florida",
        text: "292 verified ZIP codes across 18 Florida cities, including Miami, Jacksonville, Orlando, Fort Lauderdale and Tampa."
      },
      {
        label: "HVAC, Plumbing, Electrical, Locksmith, Roofing & Appliance Repair",
        text: "Covered across Florida — book online or call and we will confirm the service path for your address."
      }
    ],
    localHeading: "Serving Florida Homeowners, Coast to Coast",
    localParagraphs: [
      "Our Florida coverage reaches from Miami and Fort Lauderdale on the Atlantic side to Tampa and St. Petersburg on the Gulf, with Orlando and Jacksonville anchoring Central and North Florida — 175 cities in the garage door network alone. Miami is the deepest Florida city at 63 ZIP codes, with dedicated garage door and air duct cleaning pages.",
      "Year-round air conditioning makes duct cleaning a non-seasonal need here, and storm-season wear makes garage door springs, cables and openers a steady source of calls. Whatever the job, booking works the same way: pick a two-hour slot online or call (737) 347-0061, and we call you within 10 minutes to confirm. Current offers apply in Florida too, including HFSREPAIR10 for garage door repairs and HFSDUCT10 for air duct cleaning."
    ],
    faqs: [
      {
        question: "Which Florida cities do you cover?",
        answer:
          "Garage door repair covers 651 verified ZIP codes in 175 Florida cities, including Miami, Jacksonville, Orlando, Fort Lauderdale and Tampa. Air duct cleaning, chimney cleaning and dryer vent cleaning cover 292 verified ZIP codes in 18 Florida cities. Enter your ZIP in the booking form and we will confirm coverage for your exact address when we call back."
      },
      {
        question: "What home services can I book in Florida?",
        answer:
          "Garage door repair, air duct cleaning, chimney cleaning and dryer vent cleaning in our verified Florida coverage areas, plus HVAC, plumbing, electrical, locksmith, roofing and appliance repair across the state. Each city page below lists the services and ZIP codes covered in that metro."
      },
      {
        question: "Are there any current offers for Florida homeowners?",
        answer:
          "Yes. Mention code HFSREPAIR10 to save $10 on garage door repairs up to $150, HFSDUCT10 to save $10 on air duct cleaning, or HFSCHIMNEY10 to save $10 on chimney cleaning. Full offer details are on our coupons page."
      },
      stateBookingFaq("Florida")
    ]
  },
  {
    stateSlug: "ohio",
    stateName: "Ohio",
    stateAbbr: "OH",
    title: "Home Services in Ohio — Garage Door, Air Duct & More",
    description:
      "Home services in Ohio — garage door repair across 313 verified ZIP codes, plus air duct, chimney and dryer vent cleaning. Call (737) 347-0061.",
    heroImage: "/site-images/garage-door-repair.jpg",
    intro: [
      "Ohio is one of our deepest garage door states. Home Fix Solution provides garage door repair across 313 verified Ohio ZIP codes in 107 cities, and air duct cleaning, chimney cleaning and dryer vent cleaning across 157 verified ZIP codes in Cincinnati, Cleveland, Dayton, Columbus and West Chester Township. HVAC, plumbing, electrical, locksmith, roofing and appliance repair requests are covered across the state.",
      "Ohio homes work their systems hard: lake-effect snow in the northeast, humid summers in the southwest, and long heating seasons everywhere that load ducts and chimneys. Our Ohio city pages below list the exact neighbourhoods and ZIP codes we serve in each metro, with local FAQs and direct booking.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, we ask for your ZIP first and confirm coverage for your exact address when we call you back."
    ],
    coverageFacts: [
      { label: "Garage Door Repair in Ohio", text: "313 verified ZIP codes across 107 Ohio cities — deepest in Cincinnati (48 ZIP codes), Cleveland (45), Dayton (33) and Columbus (30)." },
      { label: "Air Duct, Chimney & Dryer Vent Cleaning in Ohio", text: "157 verified ZIP codes across 5 Ohio cities: Cincinnati, Cleveland, Dayton, Columbus and West Chester Township." },
      { label: "HVAC, Plumbing, Electrical, Locksmith, Roofing & Appliance Repair", text: "Covered across Ohio — book online or call and we will confirm the service path for your address." }
    ],
    localHeading: "Serving Ohio Homeowners, Lake Erie to the Ohio River",
    localParagraphs: [
      "Our Ohio footprint runs from Cleveland on Lake Erie to Cincinnati on the Ohio River, with Dayton and Columbus anchoring the west and centre of the state — 107 cities in the garage door network alone. Cincinnati is the deepest Ohio city at 48 ZIP codes, with a dedicated garage door repair page, and Cleveland follows at 45.",
      "Cold winters make broken garage door springs and chimney cleaning seasonal certainties here, while humid summers keep air duct and dryer vent cleaning in demand. Whatever the job, booking works the same way: pick a two-hour slot online or call (737) 347-0061, and we call you within 10 minutes to confirm. Current offers apply in Ohio too, including HFSREPAIR10 for garage door repairs and HFSCHIMNEY10 for chimney cleaning."
    ],
    faqs: [
      { question: "Which Ohio cities do you cover?", answer: "Garage door repair covers 313 verified ZIP codes in 107 Ohio cities, including Cincinnati, Cleveland, Dayton and Columbus. Air duct cleaning, chimney cleaning and dryer vent cleaning cover 157 verified ZIP codes in Cincinnati, Cleveland, Dayton, Columbus and West Chester Township. Enter your ZIP in the booking form and we will confirm coverage for your exact address when we call back." },
      { question: "What home services can I book in Ohio?", answer: "Garage door repair, air duct cleaning, chimney cleaning and dryer vent cleaning in our verified Ohio coverage areas, plus HVAC, plumbing, electrical, locksmith, roofing and appliance repair across the state. Each city page below lists the services and ZIP codes covered in that metro." },
      { question: "Are there any current offers for Ohio homeowners?", answer: "Yes. Mention code HFSREPAIR10 to save $10 on garage door repairs up to $150, HFSDUCT10 to save $10 on air duct cleaning, or HFSCHIMNEY10 to save $10 on chimney cleaning. Full offer details are on our coupons page." },
      stateBookingFaq("Ohio")
    ]
  },
  {
    stateSlug: "california",
    stateName: "California",
    stateAbbr: "CA",
    title: "Home Services in California — Garage Door, Air Duct & More",
    description:
      "Home services in California — garage door repair across 215 verified ZIP codes, plus air duct and chimney cleaning. Call (737) 347-0061 today.",
    heroImage: "/site-images/garage-door-repair.jpg",
    intro: [
      "Home Fix Solution provides garage door repair across 215 verified California ZIP codes in Los Angeles, San Diego, San Francisco, San Jose, Sacramento and Fresno, and air duct cleaning, chimney cleaning and dryer vent cleaning across 196 verified ZIP codes in Los Angeles, San Diego, San Francisco, San Jose and Sacramento. HVAC, plumbing, electrical, locksmith, roofing and appliance repair requests are covered across the state.",
      "California homes span coastal salt air, inland heat and everything between: garage door hardware corrodes near the ocean, openers strain in valley heat, and year-round living means doors cycle constantly. Our California city pages below list the exact neighbourhoods and ZIP codes we serve, with local FAQs and direct booking.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, we ask for your ZIP first and confirm coverage for your exact address when we call you back."
    ],
    coverageFacts: [
      { label: "Garage Door Repair in California", text: "215 verified ZIP codes across 6 California cities — deepest in Los Angeles (67 ZIP codes), San Diego (36), San Francisco (32), San Jose (31) and Sacramento (30)." },
      { label: "Air Duct, Chimney & Dryer Vent Cleaning in California", text: "196 verified ZIP codes across 5 California cities: Los Angeles, San Diego, San Francisco, San Jose and Sacramento." },
      { label: "HVAC, Plumbing, Electrical, Locksmith, Roofing & Appliance Repair", text: "Covered across California — book online or call and we will confirm the service path for your address." }
    ],
    localHeading: "Serving California Homeowners, Coast to Valley",
    localParagraphs: [
      "Los Angeles is our deepest California city at 67 ZIP codes, with dedicated garage door repair and air duct cleaning pages, and coverage extends to San Diego, the Bay Area, Sacramento and Fresno. Coastal doors fight salt corrosion while inland doors face heat, dust and heavy daily cycling.",
      "Whatever the job — a snapped spring, a noisy opener, ducts due for cleaning — booking works the same way: pick a two-hour slot online or call (737) 347-0061, and we call you within 10 minutes to confirm. Current offers apply in California too, including HFSREPAIR10 for garage door repairs and HFSDUCT10 for air duct cleaning."
    ],
    faqs: [
      { question: "Which California cities do you cover?", answer: "Garage door repair covers 215 verified ZIP codes in Los Angeles, San Diego, San Francisco, San Jose, Sacramento and Fresno. Air duct cleaning, chimney cleaning and dryer vent cleaning cover 196 verified ZIP codes in Los Angeles, San Diego, San Francisco, San Jose and Sacramento. Enter your ZIP in the booking form and we will confirm coverage for your exact address when we call back." },
      { question: "What home services can I book in California?", answer: "Garage door repair, air duct cleaning, chimney cleaning and dryer vent cleaning in our verified California coverage areas, plus HVAC, plumbing, electrical, locksmith, roofing and appliance repair across the state. Each city page below lists the services and ZIP codes covered in that metro." },
      { question: "Are there any current offers for California homeowners?", answer: "Yes. Mention code HFSREPAIR10 to save $10 on garage door repairs up to $150, HFSDUCT10 to save $10 on air duct cleaning, or HFSCHIMNEY10 to save $10 on chimney cleaning. Full offer details are on our coupons page." },
      stateBookingFaq("California")
    ]
  },
  {
    stateSlug: "new-york",
    stateName: "New York",
    stateAbbr: "NY",
    title: "Home Services in New York — Garage Door, Chimney & More",
    description:
      "Home services in New York — garage door repair across 300 verified ZIP codes, plus air duct, chimney and dryer vent cleaning. Call (737) 347-0061.",
    heroImage: "/site-images/garage-door-repair.jpg",
    intro: [
      "New York is one of our deepest garage door states. Home Fix Solution provides garage door repair across 300 verified New York ZIP codes in 59 cities, and air duct cleaning, chimney cleaning and dryer vent cleaning across 203 verified ZIP codes in Albany, Brooklyn, Buffalo, Hempstead, Hicksville, Huntington, New York City and Syracuse. HVAC, plumbing, electrical, locksmith, roofing and appliance repair requests are covered across the state.",
      "New York homes work their systems hard: lake-effect snow around Buffalo and Syracuse, hard freezes upstate, and long heating seasons that load chimneys and ducts. Our New York city pages below list the exact neighbourhoods and ZIP codes we serve in each metro, with local FAQs and direct booking — including our live Brooklyn chimney cleaning page.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, we ask for your ZIP first and confirm coverage for your exact address when we call you back."
    ],
    coverageFacts: [
      { label: "Garage Door Repair in New York", text: "300 verified ZIP codes across 59 New York cities — deepest in New York City (101 ZIP codes), Brooklyn (44), Buffalo (27), Rochester (23) and Syracuse (15)." },
      { label: "Air Duct, Chimney & Dryer Vent Cleaning in New York", text: "203 verified ZIP codes across 8 New York cities: Albany, Brooklyn, Buffalo, Hempstead, Hicksville, Huntington, New York City and Syracuse." },
      { label: "HVAC, Plumbing, Electrical, Locksmith, Roofing & Appliance Repair", text: "Covered across New York — book online or call and we will confirm the service path for your address." }
    ],
    localHeading: "Serving New York Homeowners, City to Lake Country",
    localParagraphs: [
      "Our New York footprint runs from Brooklyn and the wider city — where our Brooklyn chimney cleaning page is already live — through Albany and Syracuse to Buffalo and Rochester on the lakes. Garage door coverage alone spans 59 cities, and chimney, air duct and dryer vent cleaning cover 203 verified ZIP codes across 8 cities.",
      "Cold winters make broken garage door springs and chimney cleaning seasonal certainties here, while humid summers keep air duct and dryer vent cleaning in demand. Whatever the job, booking works the same way: pick a two-hour slot online or call (737) 347-0061, and we call you within 10 minutes to confirm. Current offers apply in New York too, including HFSREPAIR10 for garage door repairs and HFSCHIMNEY10 for chimney cleaning."
    ],
    faqs: [
      { question: "Which New York cities do you cover?", answer: "Garage door repair covers 300 verified ZIP codes in 59 New York cities, including Brooklyn, Buffalo, Rochester, Syracuse and Albany. Air duct cleaning, chimney cleaning and dryer vent cleaning cover 203 verified ZIP codes in Albany, Brooklyn, Buffalo, Hempstead, Hicksville, Huntington, New York City and Syracuse. Enter your ZIP in the booking form and we will confirm coverage for your exact address when we call back." },
      { question: "What home services can I book in New York?", answer: "Garage door repair, air duct cleaning, chimney cleaning and dryer vent cleaning in our verified New York coverage areas, plus HVAC, plumbing, electrical, locksmith, roofing and appliance repair across the state. Each city page below lists the services and ZIP codes covered in that metro." },
      { question: "Are there any current offers for New York homeowners?", answer: "Yes. Mention code HFSREPAIR10 to save $10 on garage door repairs up to $150, HFSDUCT10 to save $10 on air duct cleaning, or HFSCHIMNEY10 to save $10 on chimney cleaning. Full offer details are on our coupons page." },
      stateBookingFaq("New York")
    ]
  },
  {
    stateSlug: "arizona",
    stateName: "Arizona",
    stateAbbr: "AZ",
    title: "Home Services in Arizona — Garage Door, Air Duct & More",
    description:
      "Home services in Arizona — garage door repair across 166 verified ZIP codes, plus air duct, chimney and dryer vent cleaning. Call (737) 347-0061.",
    heroImage: "/site-images/garage-door-repair.jpg",
    intro: [
      "Home Fix Solution provides garage door repair across 166 verified Arizona ZIP codes in 17 cities, and air duct cleaning, chimney cleaning and dryer vent cleaning across 97 verified ZIP codes in Phoenix, Scottsdale and Tucson. HVAC, plumbing, electrical, locksmith, roofing and appliance repair requests are covered across the state.",
      "Arizona homes face desert conditions year-round: intense sun that perishes seals, garage heat that cooks opener electronics, monsoon storms, and dust that loads ducts and dryer vents. Our Arizona city pages below list the exact neighbourhoods and ZIP codes we serve in each metro, with local FAQs and direct booking.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, we ask for your ZIP first and confirm coverage for your exact address when we call you back."
    ],
    coverageFacts: [
      { label: "Garage Door Repair in Arizona", text: "166 verified ZIP codes across 17 Arizona cities — deepest in Phoenix (51 ZIP codes), Tucson (31), Scottsdale (15) and Mesa (13)." },
      { label: "Air Duct, Chimney & Dryer Vent Cleaning in Arizona", text: "97 verified ZIP codes across 3 Arizona cities: Phoenix, Scottsdale and Tucson." },
      { label: "HVAC, Plumbing, Electrical, Locksmith, Roofing & Appliance Repair", text: "Covered across Arizona — book online or call and we will confirm the service path for your address." }
    ],
    localHeading: "Serving Arizona Homeowners, Valley to Desert South",
    localParagraphs: [
      "Phoenix is our deepest Arizona city at 51 ZIP codes, with Tucson at 31 and Scottsdale and Mesa close behind — 17 cities in the garage door network in total. Sun-facing doors age fastest here, while dust and monsoon season keep air duct and dryer vent cleaning in steady demand.",
      "Whatever the job — a snapped spring, a heat-strained opener, ducts due for cleaning — booking works the same way: pick a two-hour slot online or call (737) 347-0061, and we call you within 10 minutes to confirm. Current offers apply in Arizona too, including HFSREPAIR10 for garage door repairs and HFSDUCT10 for air duct cleaning."
    ],
    faqs: [
      { question: "Which Arizona cities do you cover?", answer: "Garage door repair covers 166 verified ZIP codes in 17 Arizona cities, including Phoenix, Tucson, Scottsdale and Mesa. Air duct cleaning, chimney cleaning and dryer vent cleaning cover 97 verified ZIP codes in Phoenix, Scottsdale and Tucson. Enter your ZIP in the booking form and we will confirm coverage for your exact address when we call back." },
      { question: "What home services can I book in Arizona?", answer: "Garage door repair, air duct cleaning, chimney cleaning and dryer vent cleaning in our verified Arizona coverage areas, plus HVAC, plumbing, electrical, locksmith, roofing and appliance repair across the state. Each city page below lists the services and ZIP codes covered in that metro." },
      { question: "Are there any current offers for Arizona homeowners?", answer: "Yes. Mention code HFSREPAIR10 to save $10 on garage door repairs up to $150, HFSDUCT10 to save $10 on air duct cleaning, or HFSCHIMNEY10 to save $10 on chimney cleaning. Full offer details are on our coupons page." },
      stateBookingFaq("Arizona")
    ]
  },

  {
    stateSlug: "pennsylvania",
    stateName: "Pennsylvania",
    stateAbbr: "PA",
    title: "Home Services in Pennsylvania — Garage Door, Air Duct & More",
    description:
      "Home services in Pennsylvania — garage door repair across 139 verified ZIP codes, plus air duct, chimney and dryer vent cleaning. Call (737) 347-0061.",
    heroImage: "/site-images/garage-door-repair.jpg",
    intro: [
      "Home Fix Solution provides garage door repair across 139 verified Pennsylvania ZIP codes in 29 cities, and air duct cleaning, chimney cleaning and dryer vent cleaning across 98 verified ZIP codes in Philadelphia and Pittsburgh. HVAC, plumbing, electrical, locksmith, roofing and appliance repair requests are covered across the state.",
      "Pennsylvania homes work their systems hard: lake-effect snow around Erie, hard freezes across the state, humid summers in the southeast, and long heating seasons that load chimneys and ducts. Our Pennsylvania city pages below list the exact neighbourhoods and ZIP codes we serve in each metro, with local FAQs and direct booking — including our live Philadelphia and Pittsburgh garage door repair pages.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, we ask for your ZIP first and confirm coverage for your exact address when we call you back."
    ],
    coverageFacts: [
      { label: "Garage Door Repair in Pennsylvania", text: "139 verified ZIP codes across 29 Pennsylvania cities — deepest in Philadelphia (50 ZIP codes), Pittsburgh (48) and Allentown (7)." },
      { label: "Air Duct, Chimney & Dryer Vent Cleaning in Pennsylvania", text: "98 verified ZIP codes across 2 Pennsylvania cities: Philadelphia (50) and Pittsburgh (48)." },
      { label: "HVAC, Plumbing, Electrical, Locksmith, Roofing & Appliance Repair", text: "Covered across Pennsylvania — book online or call and we will confirm the service path for your address." }
    ],
    localHeading: "Serving Pennsylvania Homeowners, Philly to Pittsburgh",
    localParagraphs: [
      "Our Pennsylvania footprint runs from Philadelphia and the southeast — where our Philadelphia garage door repair page is already live — through Allentown and the Lehigh Valley to Pittsburgh in the west, with 29 cities in the garage door network in total. Cold winters make broken garage door springs and chimney cleaning seasonal certainties here, while humid summers keep air duct and dryer vent cleaning in demand.",
      "Whatever the job — a snapped spring, a frozen door, ducts due for cleaning — booking works the same way: pick a two-hour slot online or call (737) 347-0061, and we call you within 10 minutes to confirm. Current offers apply in Pennsylvania too, including HFSREPAIR10 for garage door repairs, HFSDUCT10 for air duct cleaning and HFSCHIMNEY10 for chimney cleaning."
    ],
    faqs: [
      { question: "Which Pennsylvania cities do you cover?", answer: "Garage door repair covers 139 verified ZIP codes in 29 Pennsylvania cities, including Philadelphia, Pittsburgh and Allentown. Air duct cleaning, chimney cleaning and dryer vent cleaning cover 98 verified ZIP codes in Philadelphia and Pittsburgh. Enter your ZIP in the booking form and we will confirm coverage for your exact address when we call back." },
      { question: "What home services can I book in Pennsylvania?", answer: "Garage door repair, air duct cleaning, chimney cleaning and dryer vent cleaning in our verified Pennsylvania coverage areas, plus HVAC, plumbing, electrical, locksmith, roofing and appliance repair across the state. Each city page below lists the services and ZIP codes covered in that metro." },
      { question: "Are there any current offers for Pennsylvania homeowners?", answer: "Yes. Mention code HFSREPAIR10 to save $10 on garage door repairs up to $150, HFSDUCT10 to save $10 on air duct cleaning, or HFSCHIMNEY10 to save $10 on chimney cleaning. Full offer details are on our coupons page." },
      stateBookingFaq("Pennsylvania")
    ]
  },

  {
    stateSlug: "illinois",
    stateName: "Illinois",
    stateAbbr: "IL",
    title: "Home Services in Illinois — Garage Door, Air Duct & More",
    description:
      "Home services in Illinois — garage door repair across 97 verified ZIP codes, plus air duct, chimney and dryer vent cleaning. Call (737) 347-0061.",
    heroImage: "/site-images/garage-door-repair.jpg",
    intro: [
      "Home Fix Solution provides garage door repair across 97 verified Illinois ZIP codes in 7 cities, and air duct cleaning, chimney cleaning and dryer vent cleaning across 75 verified ZIP codes in Chicago, Rockford and Wheaton. HVAC, plumbing, electrical, locksmith, roofing and appliance repair requests are covered across the state.",
      "Illinois homes work their systems hard: lake-effect snow and hard freezes around Chicago, humid summers across the state, and long heating seasons that load chimneys and ducts. Our Illinois city pages below list the exact neighbourhoods and ZIP codes we serve in each metro, with local FAQs and direct booking — including our live Chicago garage door repair, air duct cleaning and chimney cleaning pages.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, we ask for your ZIP first and confirm coverage for your exact address when we call you back."
    ],
    coverageFacts: [
      { label: "Garage Door Repair in Illinois", text: "97 verified ZIP codes across 7 Illinois cities — deepest in Chicago (64 ZIP codes), Peoria (11) and Rockford (9)." },
      { label: "Air Duct, Chimney & Dryer Vent Cleaning in Illinois", text: "75 verified ZIP codes across 3 Illinois cities: Chicago (64), Rockford (9) and Wheaton (2)." },
      { label: "HVAC, Plumbing, Electrical, Locksmith, Roofing & Appliance Repair", text: "Covered across Illinois — book online or call and we will confirm the service path for your address." }
    ],
    localHeading: "Serving Illinois Homeowners, Chicago to Peoria",
    localParagraphs: [
      "Our Illinois footprint runs from Chicago and the metro — where our Chicago garage door repair, air duct cleaning and chimney cleaning pages are already live — through Rockford and Peoria to Aurora, Decatur, Bloomington and Sterling, with 7 cities in the garage door network in total. Cold winters make broken garage door springs and chimney cleaning seasonal certainties here, while humid summers keep air duct and dryer vent cleaning in demand.",
      "Whatever the job — a snapped spring, a frozen door, ducts due for cleaning — booking works the same way: pick a two-hour slot online or call (737) 347-0061, and we call you within 10 minutes to confirm. Current offers apply in Illinois too, including HFSREPAIR10 for garage door repairs, HFSDUCT10 for air duct cleaning and HFSCHIMNEY10 for chimney cleaning."
    ],
    faqs: [
      { question: "Which Illinois cities do you cover?", answer: "Garage door repair covers 97 verified ZIP codes in 7 Illinois cities, including Chicago, Peoria and Rockford. Air duct cleaning, chimney cleaning and dryer vent cleaning cover 75 verified ZIP codes in Chicago, Rockford and Wheaton. Enter your ZIP in the booking form and we will confirm coverage for your exact address when we call back." },
      { question: "What home services can I book in Illinois?", answer: "Garage door repair, air duct cleaning, chimney cleaning and dryer vent cleaning in our verified Illinois coverage areas, plus HVAC, plumbing, electrical, locksmith, roofing and appliance repair across the state. Each city page below lists the services and ZIP codes covered in that metro." },
      { question: "Are there any current offers for Illinois homeowners?", answer: "Yes. Mention code HFSREPAIR10 to save $10 on garage door repairs up to $150, HFSDUCT10 to save $10 on air duct cleaning, or HFSCHIMNEY10 to save $10 on chimney cleaning. Full offer details are on our coupons page." },
      stateBookingFaq("Illinois")
    ]
  },
  {
    stateSlug: "colorado",
    stateName: "Colorado",
    stateAbbr: "CO",
    title: "Home Services in Colorado — Garage Door, Air Duct & More",
    description:
      "Home services in Colorado — garage door repair across 83 verified ZIP codes, plus air duct, chimney and dryer vent cleaning. Call (737) 347-0061.",
    heroImage: "/site-images/garage-door-repair.jpg",
    intro: [
      "Home Fix Solution provides garage door repair across 83 verified Colorado ZIP codes in 2 cities, and air duct cleaning, chimney cleaning and dryer vent cleaning across the same 83 verified ZIP codes in Denver and Colorado Springs. HVAC, plumbing, electrical, locksmith, roofing and appliance repair requests are covered across the state.",
      "Colorado homes work their systems hard: heavy snow and hard freezes along the Front Range, hail season every spring and summer, and long heating seasons that load chimneys and ducts. Our Colorado city pages below list the exact neighbourhoods and ZIP codes we serve in each metro, with local FAQs and direct booking — including our live Denver and Colorado Springs garage door repair pages and our live Denver air duct cleaning page.",
      "Book a two-hour appointment slot online or call (737) 347-0061, Monday to Saturday, 8 AM to 7 PM. When you book, we ask for your ZIP first and confirm coverage for your exact address when we call you back."
    ],
    coverageFacts: [
      { label: "Garage Door Repair in Colorado", text: "83 verified ZIP codes across 2 Colorado cities — Denver (52 ZIP codes) and Colorado Springs (31)." },
      { label: "Air Duct, Chimney & Dryer Vent Cleaning in Colorado", text: "83 verified ZIP codes across 2 Colorado cities: Denver (52) and Colorado Springs (31)." },
      { label: "HVAC, Plumbing, Electrical, Locksmith, Roofing & Appliance Repair", text: "Covered across Colorado — book online or call and we will confirm the service path for your address." }
    ],
    localHeading: "Serving Colorado Homeowners, Denver to Colorado Springs",
    localParagraphs: [
      "Our Colorado footprint runs from Denver — where our Denver garage door repair and air duct cleaning pages are already live — to Colorado Springs, with 2 cities in the garage door network in total. Heavy snow makes broken garage door springs and chimney cleaning seasonal certainties here, while hail season and dry summers keep air duct and dryer vent cleaning in demand.",
      "Whatever the job — a snapped spring, a frozen door, ducts due for cleaning — booking works the same way: pick a two-hour slot online or call (737) 347-0061, and we call you within 10 minutes to confirm. Current offers apply in Colorado too, including HFSREPAIR10 for garage door repairs, HFSDUCT10 for air duct cleaning and HFSCHIMNEY10 for chimney cleaning."
    ],
    faqs: [
      { question: "Which Colorado cities do you cover?", answer: "Garage door repair covers 83 verified ZIP codes in 2 Colorado cities: Denver (52) and Colorado Springs (31). Air duct cleaning, chimney cleaning and dryer vent cleaning cover the same 83 verified ZIP codes in Denver and Colorado Springs. Enter your ZIP in the booking form and we will confirm coverage for your exact address when we call back." },
      { question: "What home services can I book in Colorado?", answer: "Garage door repair, air duct cleaning, chimney cleaning and dryer vent cleaning in our verified Colorado coverage areas, plus HVAC, plumbing, electrical, locksmith, roofing and appliance repair across the state. Each city page below lists the services and ZIP codes covered in that metro." },
      { question: "Are there any current offers for Colorado homeowners?", answer: "Yes. Mention code HFSREPAIR10 to save $10 on garage door repairs up to $150, HFSDUCT10 to save $10 on air duct cleaning, or HFSCHIMNEY10 to save $10 on chimney cleaning. Full offer details are on our coupons page." },
      stateBookingFaq("Colorado")
    ]
  },
];

export function getStatePage(state: string) {
  return statePages.find((page) => page.stateSlug === state);
}

export function statePagePath(page: StatePageData) {
  return `/areas-we-serve/${page.stateSlug}`;
}
