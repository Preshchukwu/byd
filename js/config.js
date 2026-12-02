/* Everything you'd want to edit without touching code.
   UNOFFICIAL CONCEPT REDESIGN by Precious Nwachukwu. BYD imagery and product facts come from byd.com;
   verify every spec before presenting. Zone / hotspot positions are % of the screen. */
window.SITE = {
  brand: {
    name: "BYD",
    market: "Nigeria",
    logo: "",                           // drop the official logo file here, e.g. "assets/byd-logo.svg"
    dealerEmail: "sales@example.com",   // placeholder
    endpoint: "",                       // POST target for the form; empty = mailto fallback
    conceptBy: "Precious Nwachukwu"
  },

  nav: ["Models", "Technology", "Interior", "Dealers", "Support"],

  cars: [
    /* ================= SHARK 6 (fully built journey) ================= */
    {
      id: "songplus",
      name: "BYD SONG PLUS DM-i",
      sub: "New Generation of Plug-in Hybrid SUV",
      accent: "#e8132b", glow: "#26e0ff", price: "Request a quote",
      assets: { poster: "assets/songplus/exterior.jpg", fly: "assets/songplus/fly.mp4", end: "assets/songplus/xray.png" },
      /* Details page (model.html?car=songplus). Copy and headline facts are from byd.com's Song Plus DM-i page. */
      detail: {
        eyebrow: "New generation",
        tagline: "New Generation of Plug-in Hybrid SUV",
        video: "assets/songplus/video.mp4",
        heroImg: "assets/songplus/banner-key-vision-adjust-pc.jpg",
        banner: "assets/songplus/banner-bottom-optional-adjust-pc.jpg",
        heroStats: [
          { text: "Up to 1000 km", label: "Combined range (FWD)" },
          { text: "4.5 L/100 km", label: "FWD" },
          { text: "Ocean X Face", label: "Stylish design" },
          { text: "DM-i", label: "Self-developed super hybrid system" }
        ],
        chapters: [
          { id: "exterior", nav: "Exterior", title: "All New Ocean Aesthetics",
            text: "BYD SONG PLUS is inspired by the ocean aesthetic design concept, each distinctive exterior detail makes your adventures styled.",
            img: "assets/songplus/banner-ocean-exterior-adjust-pc.jpg",
            pins: [
              { x: 39, y: 31, tag: "Roof", title: "Panoramic glass roof", text: "A wide glass roof that opens up the cabin to the sky." },
              { x: 80, y: 81, tag: "Ocean X Face", title: "Layered grille lines", text: "Horizontal fins and slim intakes give the signature Ocean X Face." },
              { x: 71, y: 75, tag: "Lighting", title: "Slim LED headlights", text: "A narrow light signature sweeping into the fender." },
              { x: 59, y: 86, tag: "Wheels", title: "Aero alloy wheels", text: "Turbine-style alloys that keep the side profile clean." },
              { x: 22, y: 45.5, tag: "Charging", title: "Plug-in ready", text: "A flush charging flap on the rear quarter." }
            ] },
          { id: "interior", nav: "Interior", title: "Spacious Interior",
            text: "Dive into elegance with a thoughtful and ocean-styled cabin.",
            img: "assets/songplus/banner-spacious-interior-pc.jpg",
            pins: [
              { x: 54, y: 48, tag: "Display", title: "Floating central screen", text: "A wide touchscreen for navigation, media and climate." },
              { x: 30, y: 46.5, tag: "Cluster", title: "Digital instrument cluster", text: "Speed and drive information in a clean digital display." },
              { x: 34, y: 57, tag: "Steering", title: "Multi-function wheel", text: "Controls grouped on the wheel, so your hands stay put." },
              { x: 66, y: 51, tag: "Ambience", title: "Ambient light line", text: "A blue light line that runs across the dash and into the doors." },
              { x: 38, y: 90, tag: "Seats", title: "Two-tone seating", text: "Light and dark upholstery with contrast stitching." }
            ] },
          { id: "safety", nav: "Safety", title: "Ultra Safe",
            text: "Advanced driving technology for ultimate safety.",
            img: "assets/songplus/banner-ultra-safe-pc.jpg",
            points: [{ t: "BYD Intelligent Driving System", d: "Erase your worries in your every journey with its smart driving assistance." }] },
          { id: "tech", nav: "Smart tech", title: "Smart Technology",
            text: "Explore your ideal journey with intelligence. Discover more possibilities in life.",
            img: "assets/songplus/banner-smart-tech-pc.jpg" }
        ]
      },
      zones: [
        { id: "front", x: 45, y: 56, w: 22, h: 11, label: "Front", tag: "Design", title: "Sculpted front", text: "Layered grille lines and slim LED headlights." },
        { id: "cabin", x: 40, y: 37, w: 20, h: 9, label: "Cabin", tag: "Interior", title: "Spacious cabin", text: "Room for five with a panoramic feel." },
        { id: "wheel", x: 36.5, y: 58, w: 9, h: 17, label: "Wheels", tag: "Chassis", title: "Aero wheels", text: "Large alloys tuned for efficiency and grip." }
      ],
      hotspots: [
        { id: "drive", label: "Drive", x: 66, y: 54, clip: "assets/songplus/room-drive.mp4", title: "Smooth power.", text: "Concept copy: confirm drivetrain details with BYD.", bullets: ["Spec to confirm", "Spec to confirm", "Spec to confirm"] },
        { id: "battery", label: "Battery", x: 48, y: 58, clip: "assets/songplus/room-battery.mp4", title: "Blade battery.", text: "Concept copy: confirm battery details with BYD.", bullets: ["Spec to confirm", "Spec to confirm", "Spec to confirm"] },
        { id: "cabin", label: "Cabin", x: 56, y: 38, clip: "assets/songplus/room-cabin.mp4", title: "Inside.", text: "Concept copy: confirm interior details with BYD.", bullets: ["Spec to confirm", "Spec to confirm", "Spec to confirm"] }
      ],
      stats: [{ text: "5", label: "Seats" }, { text: "TBC", label: "Range" }, { text: "TBC", label: "0-100 km/h" }, { text: "TBC", label: "Power" }],
      features: [], interiorImg: "assets/songplus/banner-spacious-interior-pc.jpg"
    },

    /* ================= OTHER MODELS (hero + hover zones; journey assets to come) ================= */
    {
      id: "shark6",
      name: "BYD SHARK 6",
      sub: "DMO Off-Road Hybrid Pickup",
      accent: "#e8132b",
      glow: "#26e0ff",
      price: "Request a quote",
      assets: {
        poster: "assets/shark6/exterior.jpg",   // first frame of fly.mp4 (the byd.com banner)
        fly: "assets/shark6/fly.mp4",
        end: "assets/shark6/xray.png"           // last frame of fly.mp4
      },
      zones: [
        { id: "front", x: 26.5, y: 61, w: 13.5, h: 10, label: "Front", tag: "Design",
          title: "Signature front", text: "Full-width light signature and a skid-plated bumper." },
        { id: "cabin", x: 34, y: 53.5, w: 16, h: 9, label: "Cabin", tag: "Interior",
          title: "Premium interior", text: "Dual-screen cockpit with W-HUD head-up display." },
        { id: "chassis", x: 28, y: 72, w: 17, h: 10, label: "Chassis", tag: "Engineering",
          title: "Cell-to-Chassis", text: "Battery built into the frame: +22% body rigidity." },
        { id: "bed", x: 50, y: 61, w: 6.5, h: 12, label: "Load bed", tag: "Utility",
          title: "2,500 kg towing", text: "Braked towing capacity, perfect for any lifestyle." }
      ],
      hotspots: [
        { id: "powertrain", label: "DMO powertrain", x: 68, y: 50,
          clip: "assets/shark6/room-powertrain.mp4",
          title: "Hybrid grunt.",
          text: "A Hybrid Special 1.5 L turbo engine with the BYD Blade battery: 321 kW and 650 Nm, on the world's first longitudinal EHS drive assembly.",
          bullets: ["321 kW system power", "650 Nm max torque", "0-100 km/h in 5.7 s"] },
        { id: "battery", label: "Blade battery", x: 48, y: 57,
          clip: "assets/shark6/room-battery.mp4",
          title: "Cell-to-Chassis.",
          text: "The battery is part of the structure: 22% more rigidity and a combined driving range of up to 800 km.",
          bullets: ["+22% body rigidity", "650 km WLTP combined", "800 km total range"] },
        { id: "cabin", label: "Cabin", x: 56, y: 36,
          clip: "assets/shark6/room-cabin.mp4",
          title: "Premium interior.",
          text: "A driver-first cockpit with a wide central display and W-HUD, with Mud, Sand and Snow terrain modes at your fingertips.",
          bullets: ["W-HUD head-up display", "Mud · Sand · Snow modes", "Hill Hold + Vehicle Dynamic Control"] }
      ],
      stats: [
        { n: 5.7, d: 1, suffix: "s", label: "0-100 km/h" },
        { n: 650, d: 0, suffix: "", label: "Max torque (N·m)" },
        { n: 650, d: 0, suffix: "km", label: "Combined range (WLTP)" },
        { text: "W-HUD", label: "Head-up display" }
      ],
      features: [
        { tag: "Electric Hybrid", title: "The world's first longitudinal EHS drive assembly.", img: "assets/shark6/f-ehs.png" },
        { tag: "Innovation", title: "Cell to Chassis technology increases rigidity by 22%.", img: "assets/shark6/f-chassis.png" },
        { tag: "Set Free", title: "Drive long distances with an 800 km combined driving range.", img: "assets/shark6/f-range.png" },
        { tag: "Off-road", title: "Double wishbone suspension with Mud, Sand and Snow terrain modes.", img: "assets/shark6/exterior.jpg" }
      ],
      /* Details page (model.html?car=shark6). Copy is from byd.com's Shark 6 page. */
      detail: {
        eyebrow: "DMO off-road hybrid",
        tagline: "Hybrid grunt. Built for the places roads forget.",
        chapters: [
          { id: "powertrain", nav: "Powertrain", title: "Hybrid grunt.",
            text: "A Hybrid Special 1.5 L turbo engine works with the BYD Blade battery for 321 kW and 650 Nm of maximum torque, and a 2,500 kg braked towing capacity.",
            img: "assets/shark6/xray.png",
            pins: [
              { x: 71, y: 48, tag: "Engine", title: "1.5 L turbo hybrid engine", text: "Mounted on the world's first longitudinal EHS drive assembly." },
              { x: 44, y: 53, tag: "Battery", title: "BYD Blade battery", text: "Built into the chassis: Cell to Chassis raises body rigidity by 22%." },
              { x: 31, y: 45, tag: "Rear drive", title: "Electric motor", text: "Instant electric torque, 650 N·m maximum, 0-100 km/h in 5.7 s." }
            ] },
          { id: "terrain", nav: "Off-road", title: "Even more.",
            text: "Double wishbone front and rear suspension with Mud, Sand and Snow terrain modes, plus Hill Hold Control and Vehicle Dynamic Control.",
            img: "assets/shark6/exterior.jpg",
            pins: [
              { x: 33, y: 66, tag: "Design", title: "Signature front", text: "Full-width light signature and a skid-plated bumper." },
              { x: 42, y: 57, tag: "Cabin", title: "Commanding view", text: "Dual-screen cockpit with W-HUD head-up display." },
              { x: 41, y: 76, tag: "Chassis", title: "Terrain modes", text: "Mud, Sand and Snow modes tune the drive for the surface." },
              { x: 53, y: 66, tag: "Utility", title: "2,500 kg towing", text: "Braked towing capacity, perfect for any lifestyle." }
            ] },
          { id: "interior", nav: "Interior", title: "Premium interior.",
            text: "A driver-first cockpit with a wide central display and head-up display. Concept image: replace with BYD's own interior photo.",
            img: "assets/shark6/interior.png",
            pins: [
              { x: 47, y: 59, tag: "Display", title: "Central touchscreen", text: "One wide display for navigation, media and climate." },
              { x: 21, y: 55, tag: "Cluster", title: "Digital cluster + W-HUD", text: "Speed and drive data in your line of sight." },
              { x: 93, y: 61, tag: "Detail", title: "Contrast accents", text: "Orange vent surrounds and stitching lift the dark cabin." }
            ] },
          { id: "technology", nav: "Technology", type: "features", title: "Engineered, not assembled.", text: "" }
        ]
      },
      interiorImg: "assets/shark6/interior.png"
    },
    {
      id: "denzaz",
      name: "DENZA Z Spider",
      sub: "Electric Spider · Triple motor",
      accent: "#e8132b", glow: "#26e0ff", price: "Request a quote",
      assets: { poster: "assets/denzaz/front.jpg", fly: "assets/denzaz/fly.mp4", end: "assets/denzaz/xray.png" },
      zones: [
        { id: "front", x: 77, y: 56, w: 9, h: 16, label: "Front", tag: "Design", title: "Sculpted nose", text: "Slim LED headlights and a low, wide stance." },
        { id: "cabin", x: 42, y: 42, w: 24, h: 16, label: "Cabin", tag: "Interior", title: "Open-top cabin", text: "A drop-top Spider with white and teal seats." },
        { id: "wheel", x: 65, y: 63, w: 12, h: 24, label: "Wheels", tag: "Performance", title: "Yellow calipers", text: "Multi-spoke alloys with yellow brake calipers." }
      ],
      hotspots: [
        { id: "motors", label: "Triple motor", x: 66, y: 54, clip: "assets/denzaz/room-motors.mp4", title: "1604 PS.", text: "The same triple-motor power as the DENZA Z debut at Goodwood, now in a drop-top form.", bullets: ["1604 PS triple-motor power", "Relentless performance", "Open-top thrills"] },
        { id: "charging", label: "FLASH Charging", x: 48, y: 58, clip: "assets/denzaz/room-charging.mp4", title: "10% to 97% in 9 minutes.", text: "Open-top thrills shouldn't mean compromise: FLASH Charging keeps you moving.", bullets: ["10%-97% in 9 minutes", "FLASH Charging", "No compromise"] },
        { id: "cabin", label: "Cabin", x: 56, y: 38, clip: "assets/denzaz/room-cabin.mp4", title: "Technology Drives Elegance.", text: "Concept copy: confirm interior details with BYD.", bullets: ["Drop-top Spider", "White and teal seats", "Spec to confirm"] }
      ],
      stats: [{ text: "1,604 PS", label: "Triple-motor power" }, { text: "9 min", label: "10%-97% FLASH Charging" }, { text: "3", label: "Electric motors" }, { text: "Spider", label: "Drop-top body" }],
      features: [
        { tag: "Performance", title: "1604 PS of triple-motor power on the open road.", img: "assets/denzaz/side.jpg" },
        { tag: "FLASH Charging", title: "10%-97% in just 9 minutes.", img: "assets/denzaz/top.jpg" },
        { tag: "Spider", title: "The same relentless performance in a drop-top form.", img: "assets/denzaz/rear.jpg" },
        { tag: "Philosophy", title: "Technology Drives Elegance.", img: "assets/denzaz/front.jpg" }
      ],
      detail: {
        eyebrow: "Triple-motor Spider",
        tagline: "Born to perform, built to win.",
        heroImg: "assets/denzaz/side.jpg",
        banner: "assets/denzaz/rear.jpg",
        heroStats: [
          { text: "1,604 PS", label: "Triple-motor power" },
          { text: "9 min", label: "10%-97% FLASH Charging" },
          { text: "3", label: "Electric motors" },
          { text: "Spider", label: "Drop-top body" }
        ],
        chapters: [
          { id: "design", nav: "Design", title: "Drop-top elegance.", text: "The DENZA Z Spider brings the Goodwood debut car to the open road, with a sculpted nose, a long bonnet and an open cabin.",
            img: "assets/denzaz/top.jpg", ratio: "1/1",
            pins: [
              { x: 16.7, y: 67, tag: "Badge", title: "DENZA Z", text: "A low, wide nose with the DENZA Z plate and badge." },
              { x: 41.2, y: 66, tag: "Lights", title: "Slim LED headlights", text: "Sharp light signature set into the sculpted front wings." },
              { x: 29.6, y: 55.3, tag: "Bonnet", title: "Vented bonnet", text: "A long bonnet with a central vent." },
              { x: 68.5, y: 38, tag: "Cabin", title: "Open-top cabin", text: "White and teal seats with yellow accents, open to the sky." }
            ] },
          { id: "performance", nav: "Performance", title: "Born to perform.", text: "The same 1604 PS triple-motor power comes to the open road, delivering the same relentless performance in a drop-top form.",
            img: "assets/denzaz/side.jpg", ratio: "1/1",
            pins: [
              { x: 71.1, y: 61.6, tag: "Brakes", title: "Yellow calipers", text: "Multi-spoke alloys with bright yellow brake calipers." },
              { x: 59, y: 56, tag: "Aero", title: "Side intake", text: "A sculpted side vent behind the front wheel." },
              { x: 34, y: 54, tag: "Charging", title: "FLASH Charging", text: "10%-97% in 9 minutes, because open-top thrills shouldn't mean compromise." },
              { x: 21, y: 55, tag: "Rear", title: "Low, wide tail", text: "Slim LED tail lights and a compact rear deck." }
            ],
            points: [
              { t: "1604 PS", d: "Triple-motor power, the same as the DENZA Z debut at Goodwood." },
              { t: "FLASH Charging", d: "10%-97% in 9 minutes." },
              { t: "Technology Drives Elegance", d: "Performance and design, without compromise." }
            ] },
          { id: "road", nav: "Open road", title: "Made for the coast road.", text: "A drop-top that never gives up its performance.",
            img: "assets/denzaz/coast.jpg", ratio: "1/1",
            pins: [
              { x: 46, y: 45, tag: "Cockpit", title: "Driver-first cockpit", text: "A wrap-around cockpit with a steering wheel built for the open road." },
              { x: 74, y: 43.5, tag: "Rear deck", title: "Vented rear deck", text: "Sculpted rear deck with air vents." },
              { x: 81.5, y: 56, tag: "Lights", title: "Light signature", text: "Slim red LED tail lights." },
              { x: 65.7, y: 65, tag: "Wheels", title: "Alloy wheels", text: "Multi-spoke alloys with yellow brake calipers." }
            ] },
          { id: "technology", nav: "Technology", type: "features", title: "Technology drives elegance.", text: "" }
        ]
      },
      interiorImg: "assets/denzaz/top.jpg"
    },
    {
      id: "altior",
      name: "YANGWANG ALTIOR",
      sub: "Flagship electric luxury · 1,000+ km",
      accent: "#e8132b", glow: "#26e0ff", price: "Request a quote",
      assets: { poster: "assets/altior/side.jpg", fly: "assets/altior/fly.mp4", end: "assets/altior/xray.png" },
      zones: [
        { id: "front", x: 21.5, y: 55, w: 5.5, h: 11, label: "Front", tag: "Design", title: "Jewellery-inspired grille", text: "A front grille inspired by fine jewellery." },
        { id: "cabin", x: 41, y: 50, w: 30, h: 13, label: "Cabin", tag: "Interior", title: "Zero-gravity rear seats", text: "Aviation-style rear seats with Suzhou embroidery upholstery." },
        { id: "wheel", x: 27, y: 66, w: 9, h: 18, label: "Wheels", tag: "Detail", title: "Polished wheel covers", text: "Sculpted, mirror-polished wheels with a signature centre cap." }
      ],
      hotspots: [
        { id: "battery", label: "Blade Battery", x: 48, y: 58, clip: "assets/altior/room-battery.mp4", title: "Second-Generation Blade Battery.", text: "More than 1,000 km of all-electric range, powered by the e⁴ Platform.", bullets: ["1,000+ km all-electric range", "Second-Generation Blade Battery", "e⁴ Platform"] },
        { id: "platform", label: "e⁴ Platform", x: 66, y: 54, clip: "assets/altior/room-platform.mp4", title: "A higher expression of power.", text: "Concept copy: confirm platform details with BYD.", bullets: ["e⁴ Platform", "Spec to confirm", "Spec to confirm"] },
        { id: "cabin", label: "Cabin", x: 56, y: 38, clip: "assets/altior/room-cabin.mp4", title: "Every surface rewards closer attention.", text: "Hand-polished Yellow Hetian jade details, Suzhou embroidery upholstery and aviation-style zero-gravity rear seats.", bullets: ["Yellow Hetian jade details", "Suzhou embroidery upholstery", "Zero-gravity rear seats"] }
      ],
      stats: [{ text: "1,000+ km", label: "All-electric range" }, { text: "2nd Gen", label: "Blade Battery" }, { text: "e⁴", label: "Platform" }, { text: "Zero-gravity", label: "Rear seats" }],
      features: [
        { tag: "Range", title: "Second-Generation Blade Battery with more than 1,000 km of all-electric range.", img: "assets/altior/tail.jpg" },
        { tag: "Platform", title: "Powered by the e⁴ Platform.", img: "assets/altior/wheel.jpg" },
        { tag: "Craft", title: "Hand-polished Yellow Hetian jade details.", img: "assets/altior/handle.jpg" },
        { tag: "Rear seats", title: "Aviation-style zero-gravity rear seats.", img: "assets/altior/rear-seats.jpg" },
        { tag: "Upholstery", title: "Suzhou embroidery upholstery.", img: "assets/altior/cockpit.jpg" }
      ],
      detail: {
        eyebrow: "Flagship electric luxury",
        tagline: "A higher expression of power.",
        heroImg: "assets/altior/side.jpg",
        banner: "assets/altior/front.jpg",
        heroStats: [
          { text: "1,000+ km", label: "All-electric range" },
          { text: "2nd Gen", label: "Blade Battery" },
          { text: "e⁴", label: "Platform" },
          { text: "Zero-gravity", label: "Rear seats" }
        ],
        chapters: [
          { id: "design", nav: "Design", title: "Named for “higher”.", text: "Altior is the Latin word for “higher”: an embodiment of premium lifestyle, from the jewellery-inspired front grille to hand-polished Yellow Hetian jade details.",
            img: "assets/altior/side.jpg",
            pins: [
              { x: 23, y: 63, tag: "Front", title: "Slim light signature", text: "Narrow lights set beside a jewellery-inspired grille." },
              { x: 55.6, y: 53.4, tag: "Roofline", title: "Two-tone body", text: "A bronze body under a dark roof and bonnet." },
              { x: 36.6, y: 66.4, tag: "Detail", title: "Chrome side vent", text: "A polished chrome accent behind the front wheel." },
              { x: 30.1, y: 71.8, tag: "Wheels", title: "Polished wheel covers", text: "Sculpted wheels finished to a mirror shine." },
              { x: 74, y: 63.4, tag: "Rear", title: "Long, calm rear", text: "A clean, upright tail with slim LED lights." }
            ],
            points: [
              { t: "1,000+ km", d: "All-electric range." },
              { t: "Second-Generation Blade Battery", d: "Powering the flagship." },
              { t: "e⁴ Platform", d: "The foundation beneath the Altior." }
            ] },
          { id: "front", nav: "Presence", title: "Arrive in style.", text: "A commanding face with a jewellery-inspired grille and doors that open to the cabin.",
            img: "assets/altior/front.jpg",
            pins: [
              { x: 49.3, y: 62, tag: "Grille", title: "Jewellery-inspired grille", text: "A diamond-pattern grille framed in chrome." },
              { x: 49.3, y: 56, tag: "Emblem", title: "Gold emblem", text: "A gold emblem set at the top of the grille." },
              { x: 36.3, y: 56.9, tag: "Lights", title: "Light signature", text: "Slim LED lights wrap into the front corners." },
              { x: 68, y: 55, tag: "Doors", title: "Rich door trim", text: "Tan and cream trim lines the opened door cards." }
            ] },
          { id: "interior", nav: "Interior", title: "Every surface rewards closer attention.", text: "A wide display, a cream and tan cockpit and warm wood trim.",
            img: "assets/altior/dashboard.jpg",
            pins: [
              { x: 73, y: 55.5, tag: "Display", title: "Wide central display", text: "A panoramic screen spans the dashboard." },
              { x: 39.8, y: 50.4, tag: "Cockpit", title: "Cream and tan steering wheel", text: "A two-tone wheel with the signature emblem." },
              { x: 55.6, y: 72, tag: "Console", title: "Warm wood and leather", text: "A trimmed centre console between the front seats." }
            ] },
          { id: "rear", nav: "Rear seats", title: "Zero-gravity comfort.", text: "Aviation-style zero-gravity rear seats, wrapped in Suzhou embroidery upholstery.",
            img: "assets/altior/rear-seats.jpg",
            pins: [
              { x: 46, y: 54.7, tag: "Seats", title: "Zero-gravity rear seats", text: "Aviation-style seats with a footrest." },
              { x: 66.7, y: 63, tag: "Comfort", title: "Fold-out footrest", text: "A leg rest that extends for full recline." },
              { x: 14, y: 41.5, tag: "Upholstery", title: "Suzhou embroidery", text: "Embroidered quilting on the door panel." },
              { x: 57, y: 8, tag: "Sky", title: "Panoramic roof", text: "Light pours in through the roof glass." }
            ] },
          { id: "technology", nav: "Craft", type: "features", title: "A higher expression of power.", text: "" }
        ]
      },
      interiorImg: "assets/altior/dashboard.jpg"
    }
  ]
};
