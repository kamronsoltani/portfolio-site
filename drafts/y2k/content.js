/*
 * Shared content for every Y2K draft. Copied 1:1 from the live index.html / script.js
 * so each design option shows the same info. Images resolve through Cloudinary,
 * exactly like media-config.js does on the live site.
 */
(function () {
  const ROOT = "../../"; // drafts/y2k/ -> site root

  function img(localPath, w = 560) {
    const id = ("portfolio/" + localPath)
      .replace(/\.(jpe?g|png|gif|webp|avif)$/i, "")
      .split("/")
      .map((s) => encodeURIComponent(s.trim()))
      .join("/");
    return `https://res.cloudinary.com/ybzqvvbv/image/upload/f_auto,q_auto,w_${w},c_limit/${id}`;
  }

  const K = {
    ROOT,
    img,
    name: "Kamron Soltani",
    first: "Kamron",
    tagline: "mechanical engineer · tinkerer · film shooter",
    peek: "assets/images/peek/65041-1-0036.jpeg",
    email: "kamronsoltani@berkeley.edu",
    linkedin: "https://www.linkedin.com/in/kamron-soltani",
    cv: "https://www.dropbox.com/scl/fi/rn813d8ymicpj5wg9y09z/CV-Updated-1.pdf?rlkey=5bqp3jxwm713ukgkhceszfp6b&st=vtpo6kjb&dl=0",
    footnote: "Site design influenced by 1970s San Francisco Muni logo and transit graphics.",

    about: [
      "I completed my M.S. in <b>Mechanical Engineering</b> at <b>UC Berkeley</b> in May 2026. I finished my B.S. in MechE in May&nbsp;2025 and focus on <b>mechatronics</b>, <b>product design</b>, and <b>physical systems</b>, especially wearables and consumer devices.",
      "As a graduate student I taught <b>ME235</b> Microprocessor Based Mechanical Systems with Dr.&nbsp;George Anwar, worked on clean water access as a mechanical design engineer with <b>Mangrove Water</b>, and researched reconfigurable wearables sequin fabric in the <b>Morphing Matters Lab</b> with Dr.&nbsp;Lining Yao. In summer 2026 I was a research intern at <b>TUHH</b> on sensing and visualization for a soft continuum robot.",
    ],

    hobbies: [
      {
        key: "kings", label: "Sacramento Kings fan", aside: "(2002 WCF was rigged)",
        photos: ["IMG_4073", "IMG_4550", "IMG_7555", "IMG_8826"].map((f) => `assets/images/Sacramento Kings/${f}.jpeg`),
      },
      {
        key: "transit", label: "transit nerd",
        photos: ["000015100013", "IMG_6089", "IMG_6693", "IMG_8193", "IMG_8202", "IMG_8378", "img20231026_18294278", "img20231026_18320794"].map((f) => `assets/images/Transit Nerd/${f}.jpeg`),
      },
      { key: "ag300", label: "Van Hool AG300 enthusiast", photos: ["assets/images/Van Hool/hq720.jpg"] },
      {
        key: "sourdough", label: "sourdough baker",
        photos: ["IMG_0756", "IMG_3805", "IMG_3815", "IMG_5864", "IMG_5906", "IMG_6196", "IMG_6512", "IMG_6520", "IMG_6526", "IMG_6850", "IMG_6860", "IMG_7287"].map((f) => `assets/images/Sourdough/${f}.jpeg`),
      },
      {
        key: "lego", label: "Lego builder",
        photos: ["IMG_0878", "IMG_0880", "IMG_4542", "IMG_5990", "IMG_7205", "img20231026_18350381"].map((f) => `assets/images/Legos/${f}.jpeg`),
      },
    ],

    resume: [
      {
        date: "May 2026 to Aug 2026", title: "TUHH: soft robotics research intern", link: "project-tuhh-soft-robotics.html",
        summary: "On-robot IMU sensing, micro-ROS firmware, and a ROS 2 RViz digital twin for the MuM soft continuum arm.",
        detail: "Summer research internship at Hamburg University of Technology on the MuM tendon-driven continuum robot.",
        bullets: [
          "Built Teensy 4.1 firmware reading four LSM6DSV16X IMUs and driving six tendon servos over micro-ROS.",
          "Developed a ROS 2 Jazzy <b>continuum_twin</b> package for shape estimation and real-time RViz visualization.",
          "Documented bring-up so new lab members could flash firmware, start the agent, and launch the twin from one repo.",
        ],
      },
      {
        date: "Feb 2026 to May 2026", title: "UC Berkeley MechE: research assistant, Morphing Matters Lab",
        summary: "Soft robotics and wearables: disk sequin e-textiles with embedded electronics, with Professor Lining Yao.",
        detail: "Research assistant in the Morphing Matters Lab, building mechanically reconfigurable electronic textiles.",
        bullets: [
          "Develop soft robotics and wearables using disk sequin fabric architecture with embedded components.",
          "Study how fabric responds to movement, using mechanical deformation to reconfigure circuits on the body.",
          "Design custom PCB disks with conductive materials, transistors, sensors, and microcontrollers.",
        ],
      },
      {
        date: "Jan 2026 to May 2026", title: "UC Berkeley MechE: graduate student instructor (ME235)",
        summary: "Graduate embedded systems: microprocessor architecture, real time and multitasking code, LabVIEW, ESP-IDF (~120 students).",
        detail: "ME235 GSI for a graduate MechE course on microprocessor based systems and LabVIEW integration.",
        bullets: [
          "Facilitate weekly live labs with hands on debugging of real time and multitasking code.",
          "Create and grade assignments that push on advanced embedded concepts using the ESP-IDF stack.",
          "Help students bridge firmware, peripherals, and LabVIEW in a large enrollment section.",
        ],
      },
      {
        date: "Aug 2025 to May 2026", title: "UC Berkeley: M.S. Mechanical Engineering",
        summary: "Graduate studies in mechanical engineering with focus on mechatronics, controls, and product systems.",
        detail: "Coursework skews toward controls, mechatronics, and shipping real hardware after the degree, not only theory on paper.",
        bullets: [],
      },
      {
        date: "Jul 2025 to Sep 2025", title: "NTU Singapore: Global Connect Fellowship robotics research fellow",
        summary: "Wearable arm tracking at NTU under Prof. Xie Ming; 1 of 56 fellows selected from 4,500+ applicants.",
        detail: "Global Connect Fellowship: summer research cohort in Singapore with an international peer group.",
        bullets: [
          "Compared IMU, piezoelectric, and hybrid stacks for arm motion tracking latency and signal quality.",
          "Showed a hybrid layout (IMU on bony areas plus piezo film on joints) as the strongest low latency option.",
          "Collaborated across the cohort to sharpen methods and get perspective on hardware choices in wearables.",
        ],
        photos: [
          ["assets/images/Visual Resume/NTU/Xie Ming.jpeg", "Poster Presentation"],
          ["assets/images/Visual Resume/NTU/Certificate.jpeg", "Certificate"],
          ["assets/images/Visual Resume/NTU/000089320011.jpeg", "MBS"],
          ["assets/images/Visual Resume/NTU/000089320035.jpeg", "SG60"],
          ["assets/images/Visual Resume/NTU/000089320036.jpeg", "LADs"],
          ["assets/images/Visual Resume/NTU/000097660007.jpeg", "Ce La Vie"],
        ],
      },
      {
        date: "Aug 2025 to May 2026", title: "Mangrove Water: mechanical design engineer | Pickering Lab", link: "project-mangrove-water.html",
        summary: "Mechanical design engineer on Mangrove&rsquo;s Turi-Tap inline chlorinators for handpump integration with Professor Amy Pickering.",
        detail: "CAD, FEA and CFD, and rapid prototyping to improve performance and cost on deployed hardware.",
        bullets: [
          "Leading mechanical adaptation of Mangrove&rsquo;s Turi-Tap chlorinators for universal handpump integration.",
          "Optimizing the V2 enclosure for a 500+ unit injection molding run using UV stable PET/ASA and galvanized steel.",
          "Validated about 3 kPa head loss with CFD and checked structural and torque critical regions with FEA.",
          "Turning live field feedback from teams 7,000 miles away into fast design iterations.",
        ],
        photos: [
          ["assets/design/Mangrove/main image.png", "Turi-Tap System Render"],
          ["assets/design/Mangrove/turipump0.png", "CAD Iteration"],
          ["assets/design/Mangrove/fieldtest1.jpg", "Field Testing"],
        ],
      },
      {
        date: "Aug 2022 to May 2026", title: "Cal Aerospace SAE", link: "project-cal-aerospace-sae.html",
        summary: "Student competition aircraft team: electrical analysis, landing gear, structures lead, and graduate mechanical advisor across four competition cycles.",
        roles: [
          ["Aug 2025 to May 2026", "Graduate student mechanical advisor", "Guided design and integration strategy across propulsion, avionics, and airframe subsystems. Sat in design reviews, flagged integration risks early, and helped student leads sequence work so competition deadlines stayed sane."],
          ["Aug 2024 to May 2025", "Structures lead", "Led airframe design, analysis, and team coordination for yearly SAE competition requirements. Owned the airframe schedule, structural drawings, and how we interpreted the rules each competition cycle."],
          ["Aug 2023 to Aug 2024", "Landing gear lead", "Improved landing gear performance through SolidWorks and Ansys analysis and rapid prototyping. Led loads, test fixtures, and the fast prints that kept flight test from stalling when something broke."],
          ["Aug 2022 to Aug 2023", "Electrical team member", "Processed multi-sensor thrust data and force modeling workflows to support aircraft design decisions. Turned bench thrust measurements into plots structures could use without hand waving."],
        ],
        bullets: [],
        photos: [
          ["assets/design/Cal Aero SAE/2025 plane flying.jpeg", "Competition Flight"],
          ["assets/design/Cal Aero SAE/landing gear.png", "Landing Gear"],
          ["assets/design/Cal Aero SAE/manufacturing session.jpeg", "Build and Integration"],
        ],
      },
      {
        date: "Aug 2023 to Dec 2025", title: "UC Berkeley MechE: graduate student instructor (ME100)",
        summary: "Lead GSI for ME100: digital and analog circuits, microcontrollers, and IoT (~185 students, multiple semesters).",
        detail: "Upper division MechE technical course: fundamentals from breadboard through connected systems.",
        bullets: [
          "Weekly discussion section for homework, lab ideas, and exam prep.",
          "Nine hours of lab per week: concepts, debugging, and build help on student hardware.",
          "Authored and graded labs, homework, and exam items aligned to departmental outcomes.",
        ],
      },
      {
        date: "May 2024 to Aug 2024", title: "Siemens Mobility: ops project controls engineering intern",
        summary: "Production planning for 350+ locomotive and LRV builds: SAP, P6, material programs, and ECO driven rebaselining.",
        detail: "Ops project controls intern aligning subassemblies, labor, and material readiness across programs.",
        bullets: [
          "Ran material analysis for 15,000+ parts in SAP: availability, stock trends, and ECO impacts on forecasts.",
          "Read assembly drawings and translated new ECOs into step by step build instructions.",
          "Worked with PM, operations, and quality on shortages and line speed to protect gates.",
          "Daily reporting to 50+ stakeholders on schedule risk and assembly pacing.",
        ],
        photos: [
          ["assets/images/Visual Resume/Siemens Mobility/IMG_0080.jpeg", "Venture Car Manufacturing"],
          ["assets/images/Visual Resume/Siemens Mobility/IMG_4691.jpeg", "ALC42"],
          ["assets/images/Visual Resume/Siemens Mobility/IMG_6089.jpeg", "Intern Cohort"],
        ],
      },
      {
        date: "Aug 2023 to Jul 2024", title: "UC Berkeley CoE: peer advisor",
        summary: "Front line advising for 4,000+ CoE students on academics, petitions, and professional development.",
        detail: "Peer advisor working alongside staff advisors on policy and student success.",
        bullets: [
          "One on one and group support for degree planning, petitions, and college resources.",
          "Aligned with advisors to uphold academic standards and collegewide policy.",
          "Helped run student events and workshops with administrators on budget and logistics.",
        ],
      },
      {
        date: "Jan 2023 to May 2023", title: "UC Berkeley Dado and Maria Banatao Center for GLOBE: student consultant intern",
        summary: "Strategic consulting for NEWUP Innovative Technologies: SiC wafer repair and MOCVD process, with travel to Taiwan.",
        detail: "GLOBE cohort project with a startup partnered through Taiwan&rsquo;s ITRI ecosystem.",
        bullets: [
          "Supported strategy for SiC wafer repair and transfer of MOCVD related technology.",
          "Traveled to Taiwan and met TSMC, HTC, Quanta, ITRI, Delta Technologies, and other partners.",
          "Helped connect Berkeley engineering talent with the startup&rsquo;s growth and cross border collaboration goals.",
        ],
        photos: [
          ["assets/images/Visual Resume/GLOBE/IMG_4577.jpeg", "7/11"],
          ["assets/images/Visual Resume/GLOBE/IMG_4594.jpeg", "Fun Architecture"],
          ["assets/images/Visual Resume/GLOBE/IMG_4605.jpeg", "Night Market"],
          ["assets/images/Visual Resume/GLOBE/IMG_4621.jpeg", "Night Market II"],
          ["assets/images/Visual Resume/GLOBE/HTC Vive.jpeg", "HTC Vive"],
          ["assets/images/Visual Resume/GLOBE/Group Phoro.jpeg", "CAPRI"],
          ["assets/images/Visual Resume/GLOBE/group photo 2.jpeg", "HTC"],
          ["assets/images/Visual Resume/GLOBE/group photo 3.jpeg", "TMU Hospital"],
        ],
      },
      {
        date: "Jan 2022 to May 2024", title: "Research Technology Learning: assistant program manager",
        summary: "Led 30+ student staff and scheduling for large lecture halls, course capture, and AV support.",
        detail: "RTL: operations for auditorium tech teams supporting high enrollment courses.",
        bullets: [
          "Supervised and mentored 30+ staff weekly on hall operations and performance.",
          "Built schedules for 80+ shifts per cycle across auditoriums.",
          "Backed courses such as CS61A/B/C, Chem 1A/3A, CS188/189, and L&amp;S 110 Brilliance of Berkeley.",
          "Coordinated troubleshooting for AV systems and course capture with the student operator team.",
        ],
      },
      {
        date: "Aug 2021 to May 2025", title: "UC Berkeley: B.S. Mechanical Engineering",
        summary: "Undergraduate mechanical engineering degree with design, manufacturing, and embedded systems emphasis.",
        detail: "Undergrad mixed shop time, design studios, and firmware classes until fabrication and code felt like one loop.",
        bullets: [],
      },
    ],

    skills: [
      "3D CAD &amp; solid modeling", "FEA / CFD simulation", "Surface &amp; complex geometry", "GD&amp;T &amp; tolerance stack-ups",
      "DFM / DFA", "Rapid prototyping &amp; 3D printing", "CNC, lathe &amp; molding", "Embedded C/C++ &amp; RTOS",
      "LabVIEW &amp; instrumentation", "PID / LQR &amp; controls", "Sensing &amp; sensor fusion", "PCB design &amp; IoT",
      "Analog &amp; digital circuits", "MATLAB / Simulink", "Python &amp; scientific stack", "SAP &amp; Oracle P6",
      "Program &amp; schedule planning", "Mechatronics integration", "Wearables &amp; soft systems", "VBA &amp; office automation", "MS Project",
    ],

    projects: [
      { id: "tuhh-soft-robotics", title: "MuM Soft Robotics Visualization", label: "TUHH research · Soft robotics · 2026", summary: "IMU tracking, micro-ROS firmware, and ROS 2 RViz digital twin for a continuum arm.", img: "assets/design/TUHH-Soft-Robotics/hero.jpg", year: 2026 },
      { id: "mangrove-water", title: "Mangrove Water", label: "Water / Mechanical Design · 2026", summary: "Handpump inline chlorination: CAD, prototyping, field iteration.", img: "assets/design/Mangrove/main image.png", year: 2026 },
      { id: "morphing-dress", title: "FormaFlow Morphing Dress", label: "ME292C · Morphing materials · 2025", summary: "Wearable hemline morphing: ESP32, IMU stair detection, servos.", img: "assets/design/Formaflow/display/mainphoto.jpeg", year: 2025 },
      { id: "lmks-v1", title: "LMKS V1 light meter", label: "Embedded / Film Photography · 2025", summary: "Compact ESP32-C3 meter: custom PCB, OLED, enclosure.", img: "assets/design/LMKS/mainphoto.png", year: 2025 },
      { id: "cal-aerospace-sae", title: "CAL Aerospace SAE: RC plane", label: "Competition team · 2025", summary: "Student competition aircraft: design, build, and flight test.", img: "assets/design/Cal Aero SAE/2025 plane flying.jpeg", year: 2025 },
      { id: "smart-goniometer", title: "Smart Goniometer", label: "ME292C · Human AI Design", summary: "Dual IMU wearables, ESP32 haptics, web dashboard with Web Bluetooth.", img: "assets/design/Smart-Goniometer/1.jpeg", year: 2025 },
      { id: "esp-flight-tracker", title: "ESP Flight Tracker", label: "Embedded / aviation · 2025", summary: "ADS-B / aircraft data on ESP32: hardware &amp; firmware.", img: "assets/design/espflighttracker/4.jpg", year: 2025 },
      { id: "realtime-insole", title: "Realtime insole monitoring", label: "Wearables / MEC278 · 2025", summary: "Pressure-sensing insole for CAM walking boots.", img: "assets/design/Insole Monitor/insole 1.png", year: 2025 },
      { id: "me103-sourdough", title: "Sourdough material analysis", label: "Materials · ME103 · 2024", summary: "Compression &amp; image based strain: hydration vs protein.", img: "assets/design/Sourdough/sourdough main.png", year: 2024 },
      { id: "esp-meter", title: "ESP-Meter", label: "Embedded / film · 2025", summary: "ESP32 smart exposure meter for film photography.", img: "assets/design/ESP-Meter/ESPMeter1.png", year: 2025 },
      { id: "me226-fermiq", title: "FermIQ smart fermentation lid", label: "IoT / ME226 · 2024", summary: "Sensing and control for fermentation vessels.", img: "assets/design/FermIQ/fermiq1.png", year: 2024 },
      { id: "me100-intillifresh", title: "Intillifresh Flush Sense", label: "IoT / ME100 · 2023", summary: "ESP32 IoT smart air freshener / flush sensing.", img: "assets/design/ME100 Intilliflishsense/me1001.png", year: 2023 },
      { id: "me102b-ez-darkroom", title: "ME102B EZ-Darkroom", label: "Automation / ME102B · 2025", summary: "Automated film darkroom and scanning workflow.", img: "assets/design/102b darkroom/darkroom1.png", year: 2025 },
      { id: "e29-light-skate", title: "E29: Light Skate", label: "Manufacturing / E29 · 2022", summary: "Modular micro-mobility lighting concept.", img: "assets/design/E29/e291.png", year: 2022 },
      { id: "me235-candy-crawler", title: "ME235: Candy Crawler", label: "Controls / ME235 · 2024", summary: "LabVIEW autonomous line-follower vehicle.", img: "assets/design/ME235 /ME2351.png", year: 2024 },
      { id: "e26-windmill", title: "E26: 3D printed windmill", label: "CAD / E26 · 2021", summary: "Modeled and printed windmill: first-principles build.", img: "assets/design/e26/e262.png", year: 2021 },
    ].map((p) => ({ ...p, href: `${ROOT}project-${p.id}.html` })),
  };

  K.film = (window.KS_FILM || []).map((a) => ({ ...a, href: ROOT + a.page, cover: a.photos[0] }));
  K.allFilm = K.film.flatMap((a) => a.photos.map((p) => ({ src: p, roll: a.title })));
  K.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  K.shuffle = (arr) => arr.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  K.esc = (s) => String(s).replace(/<[^>]+>/g, "");

  /* Shared easter egg: Konami code (↑↑↓↓←→←→BA) fires a 'konami' event each page can react to. */
  const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let pos = 0;
  addEventListener("keydown", (e) => {
    pos = e.key === seq[pos] ? pos + 1 : e.key === seq[0] ? 1 : 0;
    if (pos === seq.length) { pos = 0; dispatchEvent(new Event("konami")); }
  });
  /* Typed-word eggs: dispatches 'typed:<word>' when the visitor types a word anywhere. */
  const words = ["kings", "muni", "bread", "lego", "film", "rigged", "bus", "bart", "train", "coconut", "plant", "water"];
  let buf = "";
  addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input,textarea")) return;
    if (e.key.length !== 1) return;
    buf = (buf + e.key.toLowerCase()).slice(-12);
    words.forEach((w) => { if (buf.endsWith(w)) dispatchEvent(new Event("typed:" + w)); });
  });

  window.KS = K;
})();
