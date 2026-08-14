const projects = [
  {
    id: "loop-show",
    index: "01",
    name: "LOOP Show",
    tagline: "Event & movie ticket booking platform",
    type: "Full-Stack Web App",
    year: "2025",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "REST API"],
    summary:
      "A full ticket booking platform for events, movies, concerts and seminars across Jaffna, Colombo and Kandy — built end to end, from database schema to a browsable, bookable front end.",
    highlights: [
      "Designed the relational MySQL schema covering events, venues, seats and bookings.",
      "Built a REST API in Express.js to serve event listings, seat availability and booking creation.",
      "Implemented an interactive seat-selection flow on the React front end.",
      "Structured the booking flow so a seat is held the moment a user selects it, keeping availability accurate for other users browsing the same event.",
    ],
    role:
      "Sole developer — designed and built both the frontend and backend, and modeled the database from scratch.",
    color: "var(--accent-2)",
  },
  {
    id: "fixly",
    index: "02",
    name: "Fixly",
    tagline: "On-demand technician & electrician hiring app",
    type: "Mobile App",
    status: "In Development",
    year: "2025",
    stack: ["React Native", "Node.js", "Express.js", "MongoDB"],
    summary:
      "A mobile marketplace connecting homeowners with nearby home-service technicians — electricians, plumbers and similar trades — on demand. Built on the same nearby request-and-match pattern behind ride-hailing apps like PickMe and Uber, applied to hiring help around the house. Both the React Native app and the Node.js/Express.js/MongoDB backend are built and working end to end; polish and a few features are still ongoing.",
    highlights: [
      "Built a cross-platform mobile front end in React Native for requesting a service and browsing nearby technicians such as electricians and plumbers.",
      "Developed the Node.js/Express.js REST API layer handling service requests, technician listings and matching.",
      "Modeled technician, user and job-request data in MongoDB.",
      "Focused the UX on a fast, minimal-friction request flow suited to mobile, in the spirit of PickMe/Uber's nearby-match experience.",
      "Actively in development — core frontend and backend flows work end to end, with more features being added.",
    ],
    role:
      "Sole developer — built the React Native mobile app and the Node.js/Express.js/MongoDB backend together.",
    color: "var(--accent)",
  },
  {
    id: "bakery",
    index: "03",
    name: "Backer Best",
    tagline: "Online ordering website for a local bakery",
    type: "Full-Stack Web App",
    year: "2024",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    summary:
      "A complete ordering website built for a bakery called Backer Best — a browsable product catalog on the front end backed by a PHP/MySQL order-handling system, built so customers can place orders online instead of queuing in person at the bakery.",
    highlights: [
      "Built a responsive storefront in HTML, CSS and JavaScript for browsing the bakery's products and placing orders.",
      "Implemented the PHP backend and MySQL schema for storing products, customers and orders.",
      "Designed the ordering flow specifically to cut down the in-store queue by letting customers order ahead online.",
      "Handled the full request/response cycle from product listing to order submission and confirmation.",
    ],
    role: "Sole developer — full stack, from UI to database, for the bakery's website.",
    color: "var(--accent-2)",
  },
  {
    id: "automatio",
    index: "04",
    name: "Automatio",
    tagline: "Smart fire-exit door & smart building energy system",
    type: "IoT Prototype",
    year: "2024",
    stack: ["Arduino Uno", "ESP32", "Arduino IDE", "Blynk", "ngrok", "Python", "HTML", "CSS"],
    summary:
      "An IoT prototype combining two connected systems: an automatic fire-exit door that opens immediately when fire or smoke is detected for a fast, safe exit, and a smart-building energy layer that helps cut unnecessary electrical voltage and use power more efficiently. Built on Arduino Uno and ESP32 in the Arduino IDE, with a monitoring dashboard on the front end and a Python backend, using Blynk and ngrok to turn a local PC into a live server.",
    highlights: [
      "Built a fire/smoke-triggered automation flow that opens the exit door immediately, removing the delay of a manual response.",
      "Designed a smart-building layer that reduces electrical voltage draw and helps use energy more efficiently across the building.",
      "Programmed the Arduino Uno and ESP32 boards in the Arduino IDE to handle sensing and door/relay control.",
      "Built a monitoring dashboard in HTML/CSS on the front end, backed by a Python service on the backend.",
      "Used Blynk for IoT device connectivity and ngrok to expose a local PC as a live server hosting the dashboard.",
    ],
    role: "Designed and built the hardware, firmware and dashboard independently.",
    color: "var(--accent)",
  },
];

export default projects;
