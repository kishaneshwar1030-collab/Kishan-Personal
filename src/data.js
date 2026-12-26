export const identity = {
  name: "Kishan Eshwar",
  location: "Phoenix, AZ",
  email: "kishan.eshwar1030@gmail.com",
  linkedin: "https://www.linkedin.com/in/kishan-eshwar-367203310/",
  role: "Mechanical Engineering · Barrett Honors",
  school: "Arizona State University",
};

export const education = {
  school: "Arizona State University, Barrett Honors College",
  place: "Phoenix, AZ",
  degree: "B.S. Mechanical Engineering",
  program: "Grand Challenges Scholars Program",
  gpa: "3.89",
  expected: "May 2029",
  coursework: [
    "MAE 214",
    "MAE 384",
    "MAE 241",
    "MAE 201",
    "MSE 250",
    "EEE 202 (Circuits 1)",
  ],
};

export const skills = [
  {
    id: "cad",
    label: "CAD & Design",
    items: [
      "SolidWorks",
      "Fusion 360",
      "TinkerCAD",
      "Blender",
      "Orthographic & multi-view engineering drawings",
    ],
  },
  {
    id: "code",
    label: "Programming & Analysis",
    items: [
      "MATLAB",
      "Python (automated hardware control scripts)",
      "Arduino IDE",
      "Java",
      "JavaScript",
      "HTML & CSS",
    ],
  },
  {
    id: "shop",
    label: "Hardware & Fabrication",
    items: [
      "3D printing",
      "Soldering",
      "Circuitry & sensor integration",
      "Prototyping & assembly",
      "Hand tools (sawing, drilling, sanding)",
    ],
  },
];

export const projects = [
  {
    id: "lightworks",
    index: "01",
    title: "ASU Lightworks Lab",
    short: "Lightworks",
    role: "Mechanical Researcher",
    dates: "Aug. 2026 – Present",
    tools: [
      "Fusion 360",
      "VSCode",
      "Couplers",
      "Systems Engineering",
    ],
    summary:
      "Transmission, thrust, and motion-control work on a sliding furnace used for high-temperature measurement.",
    metrics: [
      { label: "Min. speed", value: "0.005 mm/s" },
      { label: "Gear ratio", value: "5:1" },
      { label: "Position gain", value: "+30%" },
      { label: "Unattended run", value: "24 h" },
    ],
    bullets: [
      "Enabled a sliding furnace to move at extremely low speeds, down to 0.005 mm/s, to improve temperature measurement accuracy, by designing its transmission system with a 5:1 gear ratio.",
      "Eliminated axial load on the furnace's lead screw, improving accuracy in positional measurements by 30%, by designing a thrust bearing assembly.",
      "Wrote Python scripts that enabled automated side-to-side movement of the furnace between user-set position values, allowing experiments to run for multiple cycles without constant user input for up to 24 hours.",
    ],
  },
  {
    id: "rocketry",
    index: "02",
    title: "High-Power Rocketry",
    short: "L1 Rocket",
    role: "Level 1 Certification",
    dates: "Aug. 2026 – Present",
    tools: [
      "3D Printing",
      "Laser Cutting",
      "Fusion 360",
      "SolidWorks",
      "JB Welding",
      "Woodworking",
    ],
    summary:
      "Fiberglass high-power rocket designed for a 4,000 ft apogee and 234 m/s top speed, built through Level 1 certification.",
    metrics: [
      { label: "Certification", value: "L1" },
      { label: "Apogee", value: "4,000 ft" },
      { label: "Top speed", value: "234 m/s" },
      { label: "Airframe", value: "Fiberglass" },
    ],
    bullets: [
      "Earned a Level 1 (L1) high-power rocketry certification by building a fiberglass high-power rocket designed for an apogee of 4,000 feet and a top speed of 234 m/s.",
      "Built rocketry skills by studying principles of rocketry and space flight aerodynamics, learning flight safety procedures, and practicing body-tube fabrication, welding, and woodworking techniques.",
    ],
  },
  {
    id: "enable",
    index: "03",
    title: "eNABLE Sri Lanka",
    short: "eNABLE",
    role: "Prototype Lead · EPICS",
    dates: "Jan. 2026 – Dec. 2026",
    tools: [
      "3D Printing",
      "Communication",
      "Leadership",
      "SolidWorks",
      "Fusion 360",
    ],
    summary:
      "Led assembly and delivery of a 3D-printed prosthetic arm for a wristless client in Sri Lanka.",
    metrics: [
      { label: "Role", value: "Prototype Lead" },
      { label: "Program", value: "EPICS" },
      { label: "Method", value: "FMEA" },
      { label: "CAD", value: "Fusion 360" },
    ],
    bullets: [
      "Led assembly of a 3D-printed prosthetic arm for a wristless Sri Lankan client by managing meetings and communication between the client and a handicapped center in Sri Lanka, coordinating across stakeholders, and driving the schedule for redesigning, rebuilding, and shipping the prosthetic.",
      "Analyzed potential failure points of the arm and how they would affect the client's use by completing FMEA risk assessments of those points and their intensities.",
      "Designed connection joints to connect the arm to the hand of the prototype by modeling them in Fusion 360, and 3D modeled parts of the team's prosthetic prototype.",
    ],
  },
  {
    id: "solar",
    index: "04",
    title: "Semi-Autonomous Solar Vehicle",
    short: "Solar Vehicle",
    role: "Team Lead",
    dates: "Oct. 2025 – Dec. 2025",
    tools: ["Arduino IDE", "TinkerCAD", "Circuitry", "Soldering"],
    summary:
      "Led a team of four to design, build, and program a solar-powered vehicle with traffic-light detection.",
    metrics: [
      { label: "Team", value: "4" },
      { label: "Passengers", value: "5" },
      { label: "Sense", value: "RGB stop" },
      { label: "Power", value: "Solar" },
    ],
    bullets: [
      "Led a team of 4 to design, build, program, and prototype a solar-powered vehicle by managing the build with a detailed Gantt schedule broken down by every build day and extra build hours.",
      "Guided fabrication and assembly by producing orthographic drawings of the vehicle design with detailed measurements and scaling.",
      "Enabled traffic-light detection, slowing the vehicle after it senses a red light, by integrating an RGB light sensor with the vehicle motor and LED brake lights using Arduino IDE.",
      "Accommodated 5 passengers by building a durable wooden chassis with military-style seats and a wheelchair ramp.",
    ],
  },
  {
    id: "helmet",
    index: "05",
    title: "Automated Construction Helmet",
    short: "Helmet",
    role: "Design & Prototype",
    dates: "Sep. 2025 – Oct. 2025",
    tools: ["Arduino IDE", "TinkerCAD", "Circuitry"],
    summary:
      "Wear-detection helmet that alerts the user with sound and light when it is not being worn.",
    metrics: [
      { label: "Sense", value: "Pressure" },
      { label: "Alert", value: "Tone + LED" },
      { label: "MCU", value: "Arduino" },
      { label: "Docs", value: "Multi-view" },
    ],
    bullets: [
      "Designed and prototyped wear detection that alerts users when the helmet is not worn, with a high-pitched sound and bright light, by integrating a pressure sensor, red LED, and speaker with Arduino.",
      "Documented the design with multi-view drawings of the helmet and its circuit and electronics configuration, plus use-case, activity, and decision diagrams of the pressure sensor, LED, and speaker workflow.",
    ],
  },
];

export const campus = {
  org: "Changemaker at West Valley",
  role: "Vice Lead",
  dates: "Aug. 2026 – Present",
  tools: [
    "Media Engagement",
    "Leadership",
    "Recruitment",
    "Internal Affairs",
  ],
  bullets: [
    "Supported Changemaker scholars by guiding them in planning, organizing, and executing event ideas, and by training scholars to uphold professionalism and use verbal marketing strategies during recruitment events.",
    "Increased membership and event attendance by leading tabling events and Changemaker pitches for campus students, and by using social media recruitment strategies to inform the student body of upcoming events.",
    "Planned and hosted service events throughout each semester by leading weekly meetings with the executive team.",
  ],
};
