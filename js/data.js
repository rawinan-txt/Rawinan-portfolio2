/* ===== Content (verified from the project repositories) ===== */
var PROFILE = {
  github: "https://github.com/rawinan-txt",
  linkedin: "https://www.linkedin.com/in/rawinan-bunsai-613912443",
  email: "rawinanbunsai@gmail.com"
};

var SKILLS = [
  {t:"Programming", tags:["Python","Java","JavaScript"]},
  {t:"Web Development", tags:["HTML","CSS","JavaScript","Node.js","Express"]},
  {t:"Database", tags:["MySQL","ER / EER Modelling","Relational Database Design"]},
  {t:"Analysis & Documentation", tags:["Business Process Analysis","Business Rules","Technical Documentation","Applied Statistics"]},
  {t:"Tools", tags:["Git","GitHub","VS Code","Figma","AI tools"]}
];

var REPO_BASE = "https://github.com/rawinan-txt/";
var PROJECTS = [
  {
    id:"condoscope", featured:true, kind:"individual", type:"Individual project",
    name:"CondoScope",
    desc:"A condo search website built on mock data. Its main feature is a 3D building explorer: you pick a unit by clicking it on a 3D model of the building, then see its price, status, floor plan and interior images. It covers 5 mock projects with 1,846 units in total.",
    role:"Individual project. I set the requirements and the design direction, reviewed each stage of the work and used AI tools to help write the code.",
    tags:[["Languages",["TypeScript"]],["Frontend",["React","Vite","Tailwind CSS","Three.js"]],["Backend",["Hono","Cloudflare Workers","D1"]],["Testing",["Vitest","Playwright"]]],
    github:REPO_BASE+"condoscope",
    demo:"https://rawinan-txt.github.io/condoscope/",
    image:{src:"assets/condoscope-explorer.jpg",alt:"CondoScope 3D building explorer with a selected unit and its price, status and unit list",caption:"3D building explorer with a unit selected",href:REPO_BASE+"condoscope/blob/main/docs/screenshots/explorer.png"},
    overview:[
      "CondoScope is a Thai-language website for searching and choosing condos. You start from the search page, open a project, then go into a 3D model of the building and click the unit you want to see its price, status, floor plan and interior images.",
      "All project names, prices and floor plans are mock data, and the interior images are AI-generated and labelled on the site. Nothing is actually for sale. The site and its API run on free tiers."
    ],
    features:[
      "Search by project name, area, province, district, price range and number of bedrooms. The filters are kept in the URL, so a search can be shared as a link.",
      "Full-screen 3D building explorer: click a unit on the building, filter units, jump to a floor, switch between dusk and daytime, and zoom out to see a whole floor.",
      "A 2D building view is used instead when the device has no WebGL, and motion is reduced when the system asks for it.",
      "Unit page with a floor plan and hotspots that open interior images.",
      "Map of Bangkok with a pin for each project, which can be switched to a list.",
      "Demo booking that is saved only in the browser.",
      "When the API is down, the site uses backup data and shows a clear Demo Fallback Mode banner.",
      "Works with a keyboard and on mobile, where the explorer panels become a bottom sheet."
    ],
    techGroups:[
      ["Programming languages",["TypeScript"]],
      ["Frontend",["React 19","Vite","Tailwind CSS","React Three Fiber (Three.js)","MapLibre with OpenFreeMap","React Router"]],
      ["Backend",["Hono with zod on Cloudflare Workers","Read-only API"]],
      ["Database",["Cloudflare D1 (SQLite)","Seed data from a mock data generator"]],
      ["Testing",["Vitest (unit tests)","Playwright end-to-end tests with axe accessibility checks"]],
      ["Deployment",["GitHub Pages","Cloudflare Workers","GitHub Actions"]]
    ],
    resp:[
      "Came up with the idea and wrote the requirements for the project.",
      "Made decisions on the design, the features and the order of the work, and reviewed each stage.",
      "Used AI tools to help write the code and tests.",
      "Set up the Cloudflare account, the GitHub Pages site and the deployment, and published the site and API."
    ],
    note:"All data is mock data. Project names are made up, interior images are AI-generated and floor plans are generic for each unit type."
  },
  {
    id:"qyntra", featured:true, kind:"individual", type:"Individual project",
    name:"QYNTRA",
    desc:"A personal research workbench for testing trading rules on historical gold (XAU/USD) prices. It runs backtests with trading costs, checks results for overfitting, and replays history candle by candle in a simulated account. It uses historical data only, with no live prices, broker or real money.",
    role:"Individual project. I set the requirements, made the design and methodology decisions, and reviewed the work. AI coding agents wrote most of the backend and frontend code under that direction.",
    tags:[["Languages",["Python","TypeScript"]],["Backend",["FastAPI","pandas","SQLite"]],["Frontend",["React","Vite","Tailwind CSS"]],["Testing",["pytest","Vitest"]]],
    github:REPO_BASE+"QYNTRA",
    demo:"",
    image:{src:"assets/qyntra-overview.jpg",alt:"QYNTRA Overview screen with a decorative gold coin, data coverage dates and quick-action cards",caption:"Overview screen (decorative render, not market data)",href:REPO_BASE+"QYNTRA/blob/main/docs/screenshots/overview.png"},
    overview:[
      "QYNTRA is a local web app for studying whether a simple trading rule holds up on historical gold prices. It downloads real hourly candles from a free historical datafeed, validates them and stores them on the computer.",
      "The goal is to make common backtesting mistakes hard to make and easy to see: using future data by accident, ignoring costs, and picking the best result from many tries. It is a personal, non-commercial project, and none of its results are investment advice."
    ],
    features:[
      "Candlestick chart with hourly, 4-hour and daily timeframes from locally stored data.",
      "Backtests for two rule types (EMA cross and RSI reversion) with spread, slippage, commission, stop loss and take profit.",
      "Parameter search on a chronological train, validation and test split, with overfitting checks and a buy-and-hold comparison.",
      "Walk-forward analysis with rolling or expanding folds.",
      "Historical paper trading: replay history one candle at a time with a simulated account. The server never sends candles past the replay point.",
      "Research library with saved results and HTML or Markdown reports."
    ],
    techGroups:[
      ["Programming languages",["Python 3.13","TypeScript"]],
      ["Backend",["FastAPI","uvicorn","pandas","pyarrow"]],
      ["Frontend",["React 19","Vite","Tailwind CSS","lightweight-charts"]],
      ["Data and storage",["Parquet files for market data","JSON files for research results","SQLite for paper trading"]],
      ["Testing",["pytest (184 tests)","Vitest (274 tests)","ESLint"]]
    ],
    resp:[
      "Came up with the idea and set the rules for the project, such as zero budget, legal data only and no use of future data.",
      "Made the design and methodology decisions and reviewed each phase.",
      "Directed AI coding agents that wrote the backend and frontend code, and managed the commits."
    ],
    note:"Market data is not included in the repository. Only the Overview screen is shown because other screens display prices from third-party data."
  },
  {
    id:"condoflow", featured:true, kind:"team", type:"Team project",
    name:"CondoFlow",
    desc:"An interactive web prototype of a condominium management system that connects admins, owners, tenants and general users. It covers units, lease contracts, invoices and payment checking, repair requests, parcels, announcements, reports and an audit log. It runs in the browser with sample data and has no real backend.",
    role:"One of six team members. Listed in the team README as Database & Data Analytics Engineer, working on the data models, the reports and audit log, and the parcel handover module.",
    tags:[["Languages",["TypeScript"]],["Frontend",["React","Vite","Tailwind CSS","Recharts"]],["Tools",["Git","GitHub"]]],
    github:REPO_BASE+"CondoFlow",
    demo:"https://aoojunhappyman.github.io/CondoFlow/",
    image:{src:"assets/condoflow-reports.png",alt:"CondoFlow Reports and Analytics screen showing five report tabs and summary figures for occupancy",caption:"Reports and Analytics screen, exported from the prototype",href:REPO_BASE+"CondoFlow/blob/main/figma-export/screens/14-admin-reports.svg"},
    overview:[
      "CondoFlow is a clickable prototype of a condominium unit and tenant management system, with a Thai interface. It has four user roles (admin, owner, tenant and general user) and covers leases, billing, repairs and parcels.",
      "It keeps sample data in the browser, so every screen can be tried without a server. Six people built it, and my part is listed under My responsibilities."
    ],
    features:[
      "Four user roles with a role and permission matrix.",
      "Units, owners, tenants and lease contracts, with a rule that blocks deleting a unit that still has an active lease.",
      "Invoices, payment submission with a slip, and an admin queue to approve or reject payments.",
      "Repair requests on a Kanban board and a table view.",
      "Parcel logging with a six-digit pickup code and QR code for handover.",
      "Reports in five tabs (occupancy, revenue, contracts, repairs and parcels) built with Recharts, with CSV export.",
      "A read-only audit log and a transaction history that can be exported to CSV.",
      "Responsive layout with light and dark mode."
    ],
    techGroups:[
      ["Programming languages",["TypeScript"]],
      ["Frontend",["React","Vite","Tailwind CSS","Recharts (charts)","Lucide React (icons)","Canvas Confetti","Hash-based routing","Responsive layout","Light and dark theme"]],
      ["Backend",["None. This is a front-end prototype."]],
      ["Database and storage",["Browser localStorage with sample data"]],
      ["Development tools",["Git","GitHub"]]
    ],
    resp:[
      "Designed the data models for the system, such as units, invoices, parcels and audit log entries.",
      "Built the reports and analytics screens with five tabs of Recharts charts.",
      "Worked on the audit log, which is read-only in the interface, and on the transaction history.",
      "Worked on the parcel module, which covers logging parcels, pickup codes and handover."
    ],
    note:"This is a prototype. Data is sample data stored in the browser, and there is no real database or server."
  },
  {
    id:"nextrend", featured:true, kind:"individual", type:"Individual project · In progress",
    name:"NexTrend",
    desc:"A dashboard that shows what people in Thailand are searching for, for anyone planning an online shop or a new product. It ranks about 190 products, services and interests by Google search interest over the past 5 years, and the data updates itself every day.",
    role:"Individual project. I set the questions the dashboard should answer, chose the data sources and the rules for what the data can and cannot claim, and used AI tools to help write the code.",
    tags:[["Languages",["Python"]],["Data",["DuckDB","Google Trends"]],["Dashboard",["Streamlit","Plotly"]],["Automation",["GitHub Actions"]]],
    github:"",
    demo:"https://nextrend-5fvspfjofja4kaexhdznl4.streamlit.app/",
    image:{src:"assets/nextrend-trends.jpg",alt:"NexTrend history page showing search interest for one keyword over a year, with spikes marked in red",caption:"Search-interest history with spikes and a median baseline",href:"https://nextrend-5fvspfjofja4kaexhdznl4.streamlit.app/"},
    overview:[
      "NexTrend answers one question: what are people in Thailand interested in right now? It is a Thai-language dashboard for people with no analytics background.",
      "It uses only free and permitted data. Every number can be traced back to a stored source file, and where the data cannot support a claim, such as age, gender or sales, the dashboard says so instead of estimating."
    ],
    features:[
      "Trend ranking of about 190 products, services, activities, fashion, food and travel keywords, sorted by fastest rising, most popular now or starting to rise.",
      "Opportunity map that splits keywords into four groups: rising, hot, cooling down and quiet.",
      "Keyword pages with a 5-year chart, monthly seasonality and links to search further on Google Trends, Shopee and TikTok.",
      "A separate page for Google Trending Now topics in Thailand.",
      "Data collected every day by GitHub Actions and published to the live dashboard.",
      "Keywords made comparable across many Google Trends requests by including the same anchor keyword in every batch."
    ],
    techGroups:[
      ["Programming languages",["Python"]],
      ["Data",["DuckDB","Google Trends (Trending Now feed and keyword interest)","httpx","pydantic"]],
      ["Dashboard",["Streamlit","Plotly"]],
      ["Testing",["pytest, run offline"]],
      ["Automation and deployment",["GitHub Actions","Streamlit Community Cloud"]]
    ],
    resp:[
      "Came up with the idea and defined what the dashboard should and should not claim.",
      "Chose the data sources and checked that their terms allow this use.",
      "Made the design decisions for a Thai audience without an analytics background.",
      "Used AI tools to help write the code and tests, and set up the daily update and the live site."
    ],
    note:"Search interest is not sales. Age and gender filters are rough target groups set by me, because Google does not publish that breakdown."
  },
  {
    id:"war-of-collegian", kind:"individual", type:"Individual project",
    name:"War of Collegian",
    desc:"A 2D auto-battle strategy game in the browser, themed on university life at Mahidol University. You build a team of characters from different faculties, deploy them during the battle and destroy the enemy base. The playable prototype has five stages and boss fights.",
    role:"Individual project. I designed the game and built the browser prototype, using AI tools to help write the code.",
    tags:[["Languages",["JavaScript","HTML","CSS"]],["Graphics",["HTML Canvas","Pixel-art sprites"]],["Testing",["Node.js test runner"]]],
    github:REPO_BASE+"War-of-Collegian",
    demo:"https://rawinan-txt.github.io/War-of-Collegian/",
    image:{src:"assets/war-of-collegian.jpg",alt:"War of Collegian title screen with faculty characters facing exam and deadline monsters",caption:"Title screen",href:"https://rawinan-txt.github.io/War-of-Collegian/"},
    overview:[
      "War of Collegian is a side-scrolling auto-battle game inspired by unit-deployment games. Each player belongs to a faculty, and characters from every faculty can be collected and used in a team.",
      "The player does not control units directly. Instead they choose the team, manage money during the battle, decide when to deploy each character and when to use an ultimate. The current version is a playable battle prototype."
    ],
    features:[
      "Team builder for six characters from different faculties, with faculty synergy bonuses.",
      "Battle money that grows over time, with an income upgrade, unit cooldowns and automatic combat.",
      "Five stages with enemy waves and boss fights.",
      "Ultimate skills, a base laser, pause and 1x or 2x speed.",
      "An optional auto-play mode that makes the same decisions a player could make, without random numbers.",
      "Pixel-art characters and animations generated by code."
    ],
    techGroups:[
      ["Programming languages",["JavaScript","HTML","CSS"]],
      ["Graphics",["HTML Canvas","Pixel-art sprite sheets generated by code"]],
      ["Testing",["29 test files run with the Node.js test runner, covering stages, combat, balance and sprites"]],
      ["Deployment",["GitHub Pages"]]
    ],
    resp:[
      "Wrote the game design document, including the core loop, the faculty system and the first version's scope.",
      "Built the playable battle prototype and published it on GitHub Pages.",
      "Used AI tools to help write the code and tests."
    ],
    note:"This is a prototype. Features such as accounts, faculty rankings and character collection are planned in the design document and are not built yet."
  },
  {
    id:"mudst-jersey", kind:"individual", type:"Individual project",
    name:"MUDST Jersey",
    desc:"A web prototype of an online store for pre-ordering MUDST jerseys for the Digital Science and Technology group at the Faculty of ICT. It has a customer storefront and an admin back office. Made for ITDS294 Fundamental of Electronic Commerce System.",
    role:"Individual project for ITDS294. I designed the store flow and the back office and built the prototype.",
    tags:[["Languages",["HTML","CSS","JavaScript"]],["Tools",["Python (build script)","GitHub Pages"]]],
    github:REPO_BASE+"DST-Jersey",
    demo:"https://rawinan-txt.github.io/DST-Jersey/",
    image:{src:"assets/mudst-jersey.jpg",alt:"MUDST Jersey storefront with two jersey designs and a pre-order progress bar",caption:"Storefront with the pre-order progress bar",href:"https://rawinan-txt.github.io/DST-Jersey/"},
    overview:[
      "MUDST Jersey is a clickable prototype of a pre-order store. Customers order a jersey during a sales round, and the shirts are produced after the round closes based on the real order count.",
      "It runs in the browser with sample data. Refreshing the page resets it, and the payment QR code and bank account are examples."
    ],
    features:[
      "Product page with front and back images, a size chart, a size helper and a custom name and number on the back.",
      "Cart, checkout by PromptPay or bank transfer with a slip upload, and order tracking.",
      "Admin overview of sales against a break-even point of 49 shirts and a target of 100.",
      "Slip checking, order status changes and tracking numbers.",
      "Production summary by design and size, with a name and number list that can be copied for the factory.",
      "Light and dark mode, and a layout that works on mobile."
    ],
    techGroups:[
      ["Programming languages",["HTML","CSS","JavaScript"]],
      ["Build",["Python script with Pillow that embeds the images into a single HTML file"]],
      ["Data",["Sample data in the browser"]],
      ["Deployment",["GitHub Pages"]]
    ],
    resp:[
      "Designed the customer flow from product page to order tracking.",
      "Designed the admin back office, including the break-even view and the production summary.",
      "Built the prototype and published it on GitHub Pages."
    ],
    note:"All data is sample data. The QR code and bank account number are examples."
  },
  {
    id:"student-life-manager", kind:"individual", type:"Individual project",
    name:"Student Life Manager",
    desc:"A web app for university students to manage their schedule, finances, study plans and GPA in one place. It runs in the browser and saves data locally. I built it as a personal project to practise web development.",
    role:"Sole developer. I planned the features, designed the interface and wrote the application with HTML, CSS and JavaScript.",
    tags:[["Languages",["HTML","CSS","JavaScript"]],["Storage",["Browser localStorage"]],["Tools",["Git","GitHub Pages","AI-assisted development"]]],
    github:REPO_BASE+"student-life-manager",
    demo:"https://rawinan-txt.github.io/student-life-manager/",
    image:{src:"assets/student-life-manager.jpg",alt:"Student Life Manager dashboard with schedule, finance and study progress panels",caption:"Dashboard",href:"https://rawinan-txt.github.io/student-life-manager/"},
    overview:[
      "Student Life Manager helps university students manage academic and personal activities in one place. It combines a dashboard, schedule, finance tracker, study planner and GPA planner in a single web page.",
      "It started as a personal learning project to explore web application development and practical problem solving. It needs no installation: open the page and start using it. Data is saved in the browser."
    ],
    features:[
      "Dashboard with an overview of daily activity and progress.",
      "Schedule for classes, tasks, exams and important events, with a calendar view.",
      "Finance tracker for income and expenses with custom categories, a monthly budget and a six-month income versus expense chart.",
      "Study plans with subjects, planned sessions, exam countdowns, a focus timer with Pomodoro presets and a weekly study chart.",
      "GPA planner to calculate GPA and plan a target.",
      "English and Thai interface, light and dark theme, and CSV export."
    ],
    techGroups:[
      ["Programming languages",["HTML","CSS","JavaScript (ES6+)"]],
      ["Frontend",["Single-page app without a framework","Hash-based routing","Responsive layout","Light and dark theming","English and Thai language switch"]],
      ["Backend",["None. The app runs fully in the browser."]],
      ["Database and storage",["Browser localStorage"]],
      ["APIs",["Web Notifications API for study reminders"]],
      ["Development tools",["Git","GitHub","GitHub Pages","AI-assisted development tools"]]
    ],
    resp:[
      "Planned the features and designed the interface.",
      "Wrote all of the HTML, CSS and JavaScript, including the charts, timer and local data storage.",
      "Published it on GitHub Pages.",
      "Used AI tools to help with coding, debugging and UI changes."
    ],
    note:"Data is stored only in the browser, so clearing site data removes it."
  },
  {
    id:"starbucks-database-systems", kind:"team", type:"Team project",
    name:"Starbucks Database Systems",
    desc:"A relational database design for a Starbucks-style beverage ordering and Starbucks Rewards membership system, made for ITDS 221 Database Management Systems at the Faculty of ICT, Mahidol University. It turns three business processes, ordering, inventory and membership, into business rules, ER/EER diagrams, a third normal form schema and a data dictionary. The repository documents the design and does not contain executable SQL.",
    role:"One of five group members who produced the Phase 2 database design report.",
    tags:[["Design",["ER/EER (Chen)","Relational schema","3NF","Data dictionary"]],["Tools",["Git","GitHub"]]],
    github:REPO_BASE+"Starbucks-Database-Systems",
    demo:"",
    image:{src:"assets/eerd-improved.png",alt:"Improved ERD/EERD diagram of the Starbucks database design",caption:"Improved ERD/EERD from the project report",href:REPO_BASE+"Starbucks-Database-Systems/blob/main/diagrams/eerd-improved.png"},
    extraLink:{label:"Project report (PDF)", href:REPO_BASE+"Starbucks-Database-Systems/blob/main/docs/project-report.pdf"},
    overview:[
      "This is the Phase 2 project for ITDS 221 Database Management Systems. The group studied how a customer orders drinks and how members collect and redeem points in Starbucks Rewards, then designed the database behind those processes.",
      "The system covers three business processes: ordering beverages, managing inventory, and the Starbucks Rewards membership. The report is written in Thai and was completed by a group of five students."
    ],
    features:[
      "Business process analysis for beverage ordering, inventory management and the rewards membership.",
      "Business rules written out for the whole system.",
      "ER/EER diagram in Chen notation, plus an improved ERD/EERD with the reasons for each change.",
      "Transform mapping from the EER model to tables in eight steps.",
      "Relational schema, followed by the schema in third normal form.",
      "Data dictionary describing every attribute of every table."
    ],
    techGroups:[
      ["Programming languages",["None. This project is database design and documentation."]],
      ["Database",["Relational model","ER/EER diagrams (Chen notation)","Transform mapping (8 steps)","Relational schema","Third normal form (3NF)","Data dictionary"]],
      ["Tables in the data dictionary",["ORDER","ORDER LINE","PRODUCT","BEVERAGE","BAKERY","PAYMENT","RECEIPT","CUSTOMER","MEMBER","EMPLOYEE","BRANCH","STOCK ITEM"]],
      ["Development tools",["Git","GitHub","PDF report"]]
    ],
    resp:[
      "Worked in a team of five on the Phase 2 database design report for ITDS 221."
    ],
    note:"The repository includes the original report, three diagram images and the data dictionary text. It does not include SQL scripts or sample data."
  }
];
