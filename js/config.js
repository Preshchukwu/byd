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
    }
  ]
};
