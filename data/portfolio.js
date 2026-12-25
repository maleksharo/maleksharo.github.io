/* ==========================================================================
   ALL SITE CONTENT LIVES HERE.
   To add a project, add one object to `projects` (see ADD_PROJECT_PROMPT.md).
   Nothing in index.html, style.css or app.js needs to change for new content.

   Text conventions
   - *word* inside a title, headline or statement renders as an italic accent.
   - Leave a field out (or empty) and the site simply does not show it.

   Project fields
   - id         unique, kebab-case; also the folder name in assets/img/projects/
   - type       "mobile" (phone mock-up) | "web" (browser frame) | "tool" (terminal)
   - featured   true  = full chapter on the page
                false = compact row in the "More work" list
   - hidden     true  = kept in this file but not shown anywhere
   - name       display name; `title` is the same with an optional *accent*
   - nameAr     optional Arabic name, drawn large behind the title
   - group      optional small label, e.g. the product family
   - kind       a few words under the name in the project index
   - hook       optional end of the hero sentence "I build apps that help people …"
   - color      accent colour (hex). Used for glow and highlights on a dark page,
                so pick the brand's most vivid colour. Too-dark colours are
                lightened automatically.
   - splash     phone screen background when there are no screenshots
   - icon       square app icon, 384px PNG
   - cover      optional app screen for the phones at the top of the page. App
                screens are 624x1386 WebP files in the project's image folder
   - screens    screenshots; when present they replace the splash and cycle
   - tagline, summary (string or array of paragraphs)
   - meta       [{ label, value }]  role, company, period, platforms …
   - facts      [{ value, label }]  up to 4 numbers, counted in the code
   - challenge  string              what makes the product hard to get right
   - journeys   [{ label, steps: [{ title, text, screen }] }]  "How it works". The
                steps also play inside the phone: `screen` is the real app
                screen of a step, and a step without one shows its text.
                `label` is the tab name, needed only with several journeys
   - highlights [{ title, text }]   user-facing features
   - engineering [{ title, text }]  "under the hood" notes (a plain string works too)
   - stack      [string]
   - badges     [string]            up to 3 short labels floating by the mock-up
   - links      [{ label, url, kind }]  kind: appstore | play | github | web
   - terminal   [{ kind, text }]    for type "tool"; kind: cmd | out | ok | dim
   ========================================================================== */

window.PORTFOLIO = {
  profile: {
    name: "Malek Sharo",
    fullName: "Muhammad Malek Sharo",
    initials: "MS",
    role: "Flutter Developer",
    location: "Damascus, Syria",
    email: "mhd.maleksharo@gmail.com",

    headline: "I build apps that help people",
    lede:
      "Software engineer and Flutter developer. Since 2020 I have shipped 15+ apps to the App Store and Google Play, across healthcare, travel and commerce, and led small teams along the way.",

    stats: [
      { value: "15+", label: "Apps published" },
      { value: "2020", label: "Shipping Flutter since" },
      { value: "4", label: "Countries worked with" },
    ],

    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/malek-shero-21aa293a5", kind: "linkedin" },
      { label: "GitHub", url: "https://github.com/maleksharo", kind: "github" },
    ],

    statement:
      "I am a software engineer who turns *Flutter* into products people use every day: booking a doctor, buying a bus seat, running a pharmacy. I care about *clean architecture*, apps that feel native in *Arabic and English*, and releases that go out without drama.",

    capabilities: [
      {
        title: "Cross-platform apps",
        text: "Flutter and Dart for iOS and Android, from the first commit to the store listing. More than 15 apps published so far.",
      },
      {
        title: "Architecture that lasts",
        text: "Feature-first clean architecture, Bloc and Cubit, dependency injection and typed errors. Code a team can keep growing in.",
      },
      {
        title: "Leading small teams",
        text: "Team lead on two product teams: planning, code standards, mentoring junior developers and owning the release.",
      },
      {
        title: "The hard parts",
        text: "Payment gateways, real-time chat and tracking, maps, push, on-device AI, white-label builds and right-to-left layouts.",
      },
    ],

    experience: [
      {
        period: "2025 — Present",
        role: "Flutter Developer",
        company: "Ayat Group · Damascus",
        text: "Delivered features across the DomeCare apps (patient, clinic and pharma) and built Mosafer, an intercity bus booking app with online payment, where I wrote the full test suite.",
      },
      {
        period: "2024 — 2025",
        role: "Team Lead & Flutter Developer",
        company: "Tessafold · Remote, Germany",
        text: "Led a team of two delivering 3+ apps to both stores. Built Cruiz, a car rental marketplace that began as two flavored apps, and Grshaen, a savings-group app with a wallet. Ran projects from planning to release and mentored junior developers.",
      },
      {
        period: "2022 — 2024",
        role: "Team Lead & Flutter Developer",
        company: "Joy Box · Damascus",
        text: "Led Flutter development for 75% of the company's apps. Built 6+ published apps, an on-device medicine recognition system and a pharmacy management system used by 150+ pharmacies.",
      },
      {
        period: "2021 — Present",
        role: "Freelance Flutter Developer",
        company: "Your System OÜ · Remote, France",
        text: "Delivered 5+ apps, among them Dr. Bob and a wholesale ordering app published under four brands from one codebase. Now rebuilding that platform as Your System, a multi-tenant app with flavors and more than 2,600 automated tests.",
      },
      {
        period: "2020 — 2021",
        role: "Freelance Flutter Developer",
        company: "Digital Vise · Remote, Dubai",
        text: "Added 5+ major features to an existing store app and kept it updated on both stores.",
      },
      {
        period: "2021",
        role: "BSc, Information Technology Engineering",
        company: "Damascus University",
        text: "",
      },
    ],

    toolbox: [
      {
        title: "Languages & frameworks",
        items: ["Flutter", "Dart", "OOP", "Clean Code"],
      },
      {
        title: "Architecture & state",
        items: ["Clean Architecture", "MVVM", "SOLID", "Bloc", "Cubit", "Dependency injection (get_it, injectable)", "auto_route", "Either / typed failures"],
      },
      {
        title: "Data & services",
        items: ["REST APIs", "Dio", "Firebase Messaging", "Crashlytics", "Analytics", "Google Maps", "Location tracking", "Secure storage", "Biometrics", "Retrofit", "Hive", "Firebase Auth", "Pusher", "Sentry"],
      },
      {
        title: "Product features",
        items: ["Payment gateways", "Real-time chat", "Push notifications", "On-device AI (SSD MobileNet, YOLOv8)", "Flutter flavors / white-label", "Localization & RTL", "Barcode & QR scanning", "Local notifications", "Deep links"],
      },
      {
        title: "Quality & delivery",
        items: ["Unit, bloc & widget tests", "mocktail", "bloc_test", "Azure Pipelines", "Codemagic", "Firebase App Distribution", "Google Play", "App Store", "Git", "Jira", "Bitbucket", "Claude", "Cursor", "Whole-app flow tests", "GitHub Actions", "GitLab"],
      },
    ],

    contact: {
      title: "Have an app in mind? *Let's build it.*",
      note: "I am open to Flutter roles and freelance projects. The fastest way to reach me is email.",
    },
  },

  projects: [
    /* ------------------------------------------------------------------ */
    {
      id: "domecare",
      type: "mobile",
      featured: true,
      name: "DomeCare",
      title: "Dome*Care*",
      nameAr: "دوم كير",
      group: "DomeCare platform · Patient app",
      kind: "Healthcare for patients",
      hook: "see a doctor.",
      color: "#5B95FF",
      splash: "#065EEA",
      icon: "assets/img/projects/domecare/icon.png",
      cover: "assets/img/projects/domecare/appointments.webp",
      screens: [],
      tagline: "A patient's whole health life in one app: find care, book it, keep the records.",
      summary: [
        "DomeCare is the patient side of a healthcare network. People find doctors, clinics, labs, radiology centres and pharmacies, book appointments, read their medical reports and order medicines.",
        "It also looks after the everyday part of health: medication reminders, health calculators and logs, and family members whose accounts one person manages.",
      ],
      meta: [
        { label: "Role", value: "Flutter Developer · feature work" },
        { label: "Company", value: "Ayat Group" },
        { label: "Period", value: "2025 — Present" },
        { label: "Platforms", value: "iOS · Android" },
      ],
      facts: [
        { value: "5", label: "Kinds of care to find" },
        { value: "4", label: "Health calculators" },
        { value: "2", label: "Languages, with RTL" },
      ],
      challenge:
        "Finding care, booking it, keeping the reports and remembering the medicine are four different jobs. The app has to hold them together, for one person or for a whole family, in two languages that read in opposite directions.",
      journeys: [
        {
          steps: [
            { title: "Search for care", text: "Filter doctors, clinics, labs, radiology centres and pharmacies, or look around on the map.", screen: "assets/img/projects/domecare/home.webp" },
            { title: "Book a free slot", text: "Open the doctor's calendar, choose a time that is still free and send the booking." },
            { title: "Follow the visit", text: "The booking stays in the app, where the patient can follow it.", screen: "assets/img/projects/domecare/appointments.webp" },
            { title: "Read the report", text: "Diagnoses, medications, allergies and follow-ups, grouped by the doctor who wrote them." },
            { title: "Take the medicine", text: "Order it to an address and set reminders, even for several medications at once.", screen: "assets/img/projects/domecare/medications.webp" },
          ],
        },
      ],
      highlights: [
        { title: "Find care on a map", text: "Search doctors and facilities with filters, or browse a Google Map with its own marker for each kind of facility." },
        { title: "Book appointments", text: "Pick a doctor, choose a free slot on the calendar and follow the booking." },
        { title: "Medical reports", text: "Reports grouped by doctor, with diagnoses, medications, allergies, follow-ups and attached files." },
        { title: "Medicines", text: "Find a drug by voice or barcode, order it with a cart and delivery address, and set reminders for several medications at once." },
        { title: "Health calculators", text: "BMI, daily calories, water intake and pregnancy calculators, plus blood glucose and blood pressure logs with charts." },
        { title: "Family accounts", text: "Add relatives and manage their health profiles from one login." },
      ],
      engineering: [
        { title: "Three layers in every feature", text: "Data, domain and presentation are kept apart. Use cases hold the rules, Bloc and Cubit drive the screens, and get_it wires them together." },
        { title: "One place for network errors", text: "A single Dio-based HTTP layer turns timeouts, socket errors and server errors into typed failures, so a screen handles a known case instead of a raw exception." },
        { title: "Sign-in and alerts", text: "Phone sign-in with a one-time code, biometrics through local_auth, and Firebase push shown with local notifications." },
        { title: "Two reading directions", text: "Arabic and English, with full right-to-left layouts and not only translated text." },
        { title: "Releases from a pipeline", text: "Azure Pipelines switches the environment, raises the build number and sends a signed APK to Firebase App Distribution." },
      ],
      stack: ["Flutter", "Dart", "Bloc", "get_it", "Dio", "Google Maps", "Firebase", "fl_chart", "speech_to_text", "Barcode scanner", "easy_localization"],
      badges: ["Voice & barcode drug search", "Arabic + English, RTL", "Live on both stores"],
      links: [
        { label: "App Store", url: "https://apps.apple.com/us/app/domecare/id6745508527", kind: "appstore" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.ayatapps.domecaree.patient", kind: "play" },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "domecare-clinic",
      type: "mobile",
      featured: true,
      name: "DomeCare Clinic",
      title: "DomeCare *Clinic*",
      nameAr: "دوم كير",
      group: "DomeCare platform · Doctor app",
      kind: "Clinic management for doctors",
      hook: "run a clinic.",
      color: "#4DBBFF",
      splash: "#065EEA",
      icon: "assets/img/projects/domecare-clinic/icon.png",
      cover: "assets/img/projects/domecare-clinic/requests.webp",
      screens: [],
      tagline: "The doctor's side: appointments, patient files and prescriptions, in a pocket.",
      summary: [
        "The companion app for doctors and clinics on the DomeCare network. It runs the appointment calendar and the clinic schedule, and keeps each doctor's patient list and records close at hand.",
        "Writing a prescription becomes a search-and-tap job, with a drug database behind it and templates for the ones a doctor writes most often.",
      ],
      meta: [
        { label: "Role", value: "Flutter Developer · feature work" },
        { label: "Company", value: "Ayat Group" },
        { label: "Period", value: "2025 — Present" },
        { label: "Platforms", value: "iOS · Android" },
      ],
      facts: [
        { value: "25", label: "Bloc and Cubit classes" },
        { value: "5", label: "Ways to find a drug" },
        { value: "2", label: "Languages, with RTL" },
      ],
      challenge:
        "The calendar, the patient's file and the prescription all belong to the same visit. On a phone they have to follow one another naturally, with a full drug database behind them that a doctor can filter or simply scan.",
      journeys: [
        {
          steps: [
            { title: "Set the hours", text: "Working hours and session length are set by the doctor and shape the clinic's schedule.", screen: "assets/img/projects/domecare-clinic/profile.webp" },
            { title: "Answer requests", text: "Approve or reject each request, book a patient directly, or cancel several visits at once.", screen: "assets/img/projects/domecare-clinic/requests.webp" },
            { title: "Open the file", text: "Health info, current medications and past prescriptions of the patient, on DomeCare or outside it." },
            { title: "Write the prescription", text: "Search the drug database, or scan a box, and add each medicine to the patient's prescription.", screen: "assets/img/projects/domecare-clinic/prescription.webp" },
            { title: "Keep it as a template", text: "A prescription the doctor writes often is saved once and used again for the next case." },
          ],
        },
      ],
      highlights: [
        { title: "Appointment calendar", text: "Approve or reject requests, book a patient into a free slot, or cancel several appointments at once." },
        { title: "Clinic schedule", text: "Working hours and session length, set by the doctor." },
        { title: "Patient files", text: "Add patients who are on DomeCare or outside it, then see health info, medications and prescription history, and export records." },
        { title: "Prescriptions", text: "Create and edit prescriptions linked to a patient, and save templates for repeat cases." },
        { title: "Drug search", text: "Filter by therapeutic class, dosage form, indication or manufacturer, or scan a barcode." },
        { title: "Verified doctors", text: "Sign-up with an account type, a degree upload, certificates and specialties." },
      ],
      engineering: [
        { title: "Results, not exceptions", text: "Each use case returns Either<Failure, T>: a result or a typed failure. 25 Bloc and Cubit classes sit on top and only translate that into screens." },
        { title: "One HTTP manager", text: "Timeouts, connection errors and HTTP status codes are mapped to typed failures in a single place, built on Dio." },
        { title: "Quick and private access", text: "Biometrics through local_auth, and Firebase push shown with local notifications." },
        { title: "Two reading directions", text: "Arabic and English, with full right-to-left layouts." },
        { title: "Releases from a pipeline", text: "Azure Pipelines builds the release for Firebase App Distribution and pushes the version bump back to the repository." },
      ],
      stack: ["Flutter", "Dart", "Bloc", "get_it", "Dio", "dartz", "Google Maps", "Firebase", "Barcode scanner", "table_calendar", "easy_localization"],
      badges: ["Prescription templates", "Barcode drug lookup", "Live on both stores"],
      links: [
        { label: "App Store", url: "https://apps.apple.com/us/app/domecare-clinic/id6743701023", kind: "appstore" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.ayatapps.domecaree.business", kind: "play" },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "domecare-pharma",
      type: "mobile",
      featured: true,
      name: "DomeCare Pharma",
      title: "DomeCare *Pharma*",
      nameAr: "دوم كير",
      group: "DomeCare platform · B2B ordering",
      kind: "Pharmacy and warehouse ordering",
      hook: "stock a pharmacy.",
      color: "#FCA100",
      splash: "#065EEA",
      icon: "assets/img/projects/domecare-pharma/icon.png",
      screens: [],
      tagline: "Ordering between pharmacies and drug warehouses: live when online, still working when not.",
      summary: [
        "A B2B app that connects pharmacies with drug warehouses. Pharmacies browse stock and offers, fill carts and place orders; warehouses receive those requests in real time, manage stock, publish offers and run their staff and sales representatives.",
        "Connections are not guaranteed, so the app carries an encrypted local copy of the catalogue and keeps searching and building carts offline.",
      ],
      meta: [
        { label: "Role", value: "Flutter Developer · feature work" },
        { label: "Company", value: "Ayat Group" },
        { label: "Period", value: "2025 — Present" },
        { label: "Platforms", value: "iOS · Android" },
      ],
      facts: [
        { value: "~170", label: "Use cases" },
        { value: "44", label: "Blocs and Cubits" },
        { value: "2", label: "Account types, one app" },
      ],
      challenge:
        "Two very different users share this app, and the connection cannot be taken for granted. An order has to reach the warehouse live and be handled by one person only, while a pharmacy must still be able to search and fill a cart with no signal at all.",
      journeys: [
        {
          label: "Pharmacy",
          steps: [
            { title: "Find the drug", text: "Search the catalogue and compare which warehouses have it, online or from the copy on the phone." },
            { title: "Check the offers", text: "See the discounts each warehouse has published before deciding where to order." },
            { title: "Fill a cart", text: "Build a cart alone, or a shared one. A cart can also be filled with no connection." },
            { title: "Place the order", text: "Check out, and the request appears at the warehouse in real time." },
            { title: "Return if needed", text: "An order that has to go back is returned from the app as well." },
          ],
        },
        {
          label: "Warehouse",
          steps: [
            { title: "An order arrives", text: "It shows up live, with a time limit to accept it." },
            { title: "One person takes it", text: "The order is locked while someone handles it, so two people do not work on the same request." },
            { title: "Keep stock current", text: "Quantities are managed in the same app that receives the orders." },
            { title: "Publish an offer", text: "Step by step: the items, the discount values, then the expiry date." },
            { title: "Run the sales team", text: "Add representatives and set profit margins per product, per drug or by a custom rule." },
          ],
        },
      ],
      highlights: [
        { title: "Live order requests", text: "Warehouses get incoming orders in real time, with a time limit to accept and a lock so only one person handles each order." },
        { title: "Pharmacy ordering", text: "Browse warehouses, compare where a drug is available, fill a cart or a shared cart, check out and return orders." },
        { title: "Stock & offers", text: "Warehouses manage stock and publish discount offers step by step: items, values, expiry date." },
        { title: "Sales representatives", text: "Add and manage reps and set profit margins per product, drug or custom rule." },
        { title: "Points store", text: "Reward points with history, expiry and a store to spend them in." },
        { title: "Offline mode", text: "Download a data snapshot, then search drugs, offers and warehouses and build a cart with no connection." },
      ],
      engineering: [
        { title: "A catalogue that works offline", text: "The bundled catalogue is AES-decrypted, unzipped and imported into an encrypted SQLCipher database, then kept fresh with incremental pulls instead of full downloads." },
        { title: "Two people, one order", text: "A SignalR hub sends lock, unlock and preview events as broadcast streams, so the other screens learn that an order is taken." },
        { title: "Straight to the right screen", text: "Deep links open products, offers, warehouses, orders and notifications. Home-screen quick actions change with the account type." },
        { title: "Room to grow", text: "Clean architecture per feature, with about 170 use cases, 15 Blocs and 29 Cubits." },
        { title: "Releases from a pipeline", text: "Azure Pipelines builds each release and sends it to Firebase App Distribution." },
      ],
      stack: ["Flutter", "Dart", "Bloc", "SignalR", "Drift", "SQLCipher", "Dio", "Firebase", "app_links", "Google Maps", "Barcode scanner"],
      badges: ["Offline-first, encrypted", "Real-time via SignalR", "Two account types"],
      links: [],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "mosafer",
      type: "mobile",
      featured: true,
      name: "Mosafer",
      title: "Mosa*fer*",
      nameAr: "مسافر",
      group: "Travel · Bus tickets",
      kind: "Bus tickets between cities",
      hook: "catch a bus.",
      color: "#00FFB0",
      splash: "#1D243A",
      icon: "assets/img/projects/mosafer/icon.png",
      iconPlain: true,
      screens: [],
      tagline: "Intercity bus tickets: pick a seat, pay, and travel with the ticket on your phone.",
      summary: [
        "Mosafer sells bus seats between governorates. A passenger searches a route and a date, picks seats on a live seat map, adds the passengers and pays. The ticket then lives in the app, ready to share or download as a PDF.",
        "Refunds, notifications and support are handled in the app as well, in Arabic and English, in light and dark.",
      ],
      meta: [
        { label: "Role", value: "Flutter Developer" },
        { label: "Company", value: "Ayat Group" },
        { label: "Period", value: "2025 — Present" },
        { label: "Platforms", value: "iOS · Android" },
      ],
      facts: [
        { value: "1,000+", label: "Automated tests" },
        { value: "140", label: "Test files" },
        { value: "9", label: "Feature modules" },
        { value: "3", label: "Steps to book" },
      ],
      challenge:
        "A seat can be sold only once, and a payment can stay pending, fail or be cancelled. The booking has to hold the seat while the passenger pays, release it if they leave, and always end in a state the passenger understands.",
      journeys: [
        {
          steps: [
            { title: "Choose a trip", text: "Search by route and date to see the buses between two governorates." },
            { title: "Pick the seats", text: "Tap free seats on a live seat map. They are held while the booking is being completed." },
            { title: "Add passengers", text: "Fill in the people who will travel on those seats." },
            { title: "Pay", text: "Pay online inside the app, or by Sham Cash with the receipt uploaded." },
            { title: "Travel", text: "The ticket is on the phone with its status and barcode, ready to share or save as a PDF." },
          ],
        },
      ],
      highlights: [
        { title: "Seat map booking", text: "Three steps: seats, passengers, payment. Seats are held during checkout and released if the passenger backs out." },
        { title: "Online payment", text: "Pay through Paymera in an in-app web view or by Sham Cash with a receipt upload. Pending, failed and cancelled payments each have their own path." },
        { title: "Tickets that travel", text: "Every ticket carries a status and a barcode. Share it as an image, or download the PDF and open it inside the app." },
        { title: "Refunds", text: "Ask for a refund from the ticket, attach a receipt and follow the request to its result." },
        { title: "Fast sign-in", text: "Phone number and OTP, with the SMS code read automatically. Biometrics confirm sensitive changes." },
        { title: "Light and dark", text: "Two full themes, two languages and right-to-left layouts throughout." },
      ],
      engineering: [
        { title: "Errors as values", text: "One HTTP manager throws typed failures, and every layer above it returns Either. A payment that fails is a case the code must handle, not an exception it can forget." },
        { title: "A session that expires once", text: "auto_route guards the signed-in screens. When several requests fail together because the session ended, the expiry is handled once and not once per request." },
        { title: "A full test suite", text: "I wrote the test suite: more than 1,000 unit, bloc and widget test cases in 140 files, with flutter_test, mocktail and bloc_test." },
        { title: "Nothing ships untested", text: "Azure Pipelines runs the analysis and the whole test suite before any release build, then sends the build to Firebase App Distribution." },
        { title: "Nine separate features", text: "Feature-first clean architecture: each feature has its own data sources, repositories, use cases and Blocs." },
        { title: "Release hygiene", text: "The token lives in secure storage, Crashlytics and Analytics report from the field, and release builds are minified with R8." },
      ],
      stack: ["Flutter", "Dart", "Bloc", "auto_route", "get_it", "Dio", "dartz", "Firebase", "Secure storage", "pdfrx", "mocktail", "bloc_test"],
      badges: ["1,000+ automated tests", "Seat map checkout", "Light + dark, RTL"],
      links: [],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "dr-bob",
      type: "mobile",
      featured: true,
      name: "Dr. Bob",
      title: "Dr. *Bob*",
      nameAr: "د. بوب",
      group: "Kids · Oral hygiene",
      kind: "Tooth-brushing game for kids",
      hook: "brush their teeth.",
      color: "#FFD700",
      splash: "#FFFFFF",
      icon: "assets/img/projects/dr-bob/icon.png",
      cover: "assets/img/projects/dr-bob/welcome.webp",
      iconPlain: true,
      screens: [],
      tagline: "A brushing coach for children: two minutes, twice a day, and a gold coin to earn.",
      summary: [
        "Dr. Bob turns tooth-brushing into a daily game. Each child has a profile and a month drawn as a map, one stop per day. Tapping today starts a session of about two minutes, led by a video, and the day's coin turns from silver to gold once both sessions are done.",
        "Parents manage their children from one account, set reminders and follow the month in a brushing history. A dentist's number, typed in or scanned from a QR code, loads the videos prepared for that dentist. Everything is downloaded once, so sessions also work offline, in Arabic, English and French.",
      ],
      meta: [
        { label: "Role", value: "Flutter Developer" },
        { label: "Company", value: "Your System OÜ" },
        { label: "Period", value: "2025 — 2026" },
        { label: "Platforms", value: "iOS · Android" },
      ],
      facts: [
        { value: "2", label: "Brushings for a gold coin" },
        { value: "3", label: "Languages" },
        { value: "10", label: "Reminders per child" },
        { value: "8", label: "Avatars to choose from" },
      ],
      challenge:
        "Brushing is the same short routine every day, which is exactly what a child loses interest in. The app has to make it something to come back for, keep working without a connection, and leave parents with a record they can follow.",
      journeys: [
        {
          label: "Child",
          steps: [
            { title: "Open the month", text: "A map with one coin for every day. It scrolls to today, and today's coin is the only one that can be tapped.", screen: "assets/img/projects/dr-bob/month.webp" },
            { title: "Brush with the video", text: "A full-screen video sets the pace for about two minutes, and the screen stays awake.", screen: "assets/img/projects/dr-bob/brushing.webp" },
            { title: "Win half a coin", text: "After the first brushing, the silver coin of the day turns half gold.", screen: "assets/img/projects/dr-bob/half-coin.webp" },
            { title: "Finish the coin", text: "The second brushing of the day turns it fully gold." },
            { title: "Watch the month fill up", text: "The history counts brushings, perfect days and partial days." },
          ],
        },
        {
          label: "Parent",
          steps: [
            { title: "Start right away", text: "Begin as a guest or with an account, then choose the language and the orientation.", screen: "assets/img/projects/dr-bob/welcome.webp" },
            { title: "Add the children", text: "A name and an avatar for each child, all under one account.", screen: "assets/img/projects/dr-bob/children.webp" },
            { title: "Download once", text: "Videos and pictures are saved on the phone, so brushing also works offline." },
            { title: "Add the dentist", text: "Type the dentist's number or scan the QR code to load the videos prepared for that dentist." },
            { title: "Set the reminders", text: "Up to ten times a day, separately for each child." },
          ],
        },
      ],
      highlights: [
        { title: "A map of the month", text: "Every day is a stop on the map. Tap today to brush and watch its coin go from silver to half gold to gold." },
        { title: "Guided sessions", text: "A full-screen video leads each session of about two minutes, and the screen stays awake until it ends." },
        { title: "A profile for each child", text: "Parents add children with a name and an avatar under one account, or start as a guest and sign in later." },
        { title: "Brushing history", text: "The coin counter opens the month at a glance: sessions, perfect days and partial days, synced with the account." },
        { title: "Daily reminders", text: "Up to ten reminder times for each child, with a warning when the phone's battery saving would block them." },
        { title: "The dentist's content", text: "Type the dentist's number or scan the QR code to load the videos set up for that dentist." },
      ],
      engineering: [
        { title: "Downloaded once, then offline", text: "A download manager fetches the videos, coin artwork and map backgrounds for the chosen language and orientation. On later launches it compares file URLs, so only what changed on the server is fetched again." },
        { title: "Catching a damaged video", text: "The size of each video is saved when it is downloaded. At launch and before playing, the file is compared with that record. A broken or incomplete one is removed instead of being played, and the download page fetches it again." },
        { title: "When phone and server disagree", text: "Progress is kept per child on the phone and on the server. The two are merged day by day: the higher count wins, and never more than two." },
        { title: "Reminders under battery saving", text: "Reminders use alarm-clock scheduling with time zones and are registered again each time the app starts. The parent is warned when Android battery saving would block them." },
        { title: "Two orientations, two maps", text: "Portrait and landscape each have their own positions for the days of the month, and their own videos." },
        { title: "An inbox behind every push", text: "Firebase push feeds an in-app inbox with an unread badge, paging and delete." },
      ],
      stack: ["Flutter", "Dart", "Cubit", "Dio", "Firebase Messaging", "Local notifications", "video_player", "mobile_scanner", "audioplayers", "easy_localization"],
      badges: ["Two minutes, twice a day", "Works offline", "Live on both stores"],
      links: [
        { label: "App Store", url: "https://apps.apple.com/us/app/dr-bob/id6757376984", kind: "appstore" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.itieit.drpop", kind: "play" },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "purchasing-platform",
      type: "mobile",
      featured: true,
      name: "Shamiate",
      title: "Sham*iate*",
      nameAr: "شاميات",
      group: "White-label · B2B ordering",
      kind: "Wholesale ordering for shops",
      hook: "fill their shelves.",
      color: "#2AC06B",
      splash: "#005826",
      icon: "assets/img/projects/purchasing-platform/icon.png",
      screens: [],
      tagline: "A wholesale ordering app for shops, published under four brands from one codebase.",
      summary: [
        "Shamiate lets shop owners order from a wholesaler on their phone. They browse the catalogue by category or brand, scan a barcode to find a product, fill a cart and confirm the order. Invoices stay in the app, each with its PDF.",
        "The app is also on Google Play as Souk Delices, MKS Pharma and Maison Luxury, each with its own name, colours and catalogue, and with the features that brand uses. It began in 2021 as a procurement and inventory tool with requests for quotation, approval workflows and web-socket chat, before it became the ordering app it is today.",
      ],
      meta: [
        { label: "Role", value: "Flutter Developer" },
        { label: "Company", value: "Your System OÜ" },
        { label: "Period", value: "2021 — 2026" },
        { label: "Platforms", value: "iOS · Android" },
      ],
      facts: [
        { value: "4", label: "Brands on Google Play" },
        { value: "10", label: "Feature modules" },
        { value: "3", label: "Languages" },
        { value: "2021", label: "In development since" },
      ],
      challenge:
        "A shop owner wants to refill the shelves in a few minutes. Each wholesaler wants that same app under their own name, with their own colours, catalogue and features. The work has to serve both, without starting again for every brand.",
      journeys: [
        {
          label: "Shop",
          steps: [
            { title: "Find the product", text: "Browse by category or brand, search by name, or scan a barcode.", screen: "assets/img/projects/purchasing-platform/shamiate.webp" },
            { title: "Set the quantity", text: "Straight from the list, up to what is in stock, and the cart counter follows." },
            { title: "Check the cart", text: "Price per piece and per box, then the subtotal, taxes, delivery and total.", screen: "assets/img/projects/purchasing-platform/cart.webp" },
            { title: "Choose the shop", text: "An owner with several shops picks the one to deliver to, then confirms the order." },
            { title: "Keep the invoice", text: "Filter invoices by payment status and download any of them as a PDF." },
          ],
        },
        {
          label: "Warehouse",
          steps: [
            { title: "Open an order", text: "The list shows the customer, the date and the status of each order to prepare." },
            { title: "Scan a product", text: "Its line comes up. A product that is not in the order raises a warning." },
            { title: "Enter what was picked", text: "The quantity cannot go above what the shop ordered." },
            { title: "See what is missing", text: "Green for complete, orange for partial and red for nothing picked." },
            { title: "Confirm", text: "The preparation is validated, and a supervisor can check it afterwards." },
          ],
        },
        {
          label: "Brands",
          steps: [
            { title: "Shamiate", text: "Food and drinks for shops, in green, with a Home tab of its own.", screen: "assets/img/projects/purchasing-platform/shamiate.webp" },
            { title: "Souk Delices", text: "The same list and cart in navy, with a different catalogue.", screen: "assets/img/projects/purchasing-platform/souk.webp" },
            { title: "MKS Pharma", text: "This brand adds a France and UAE filter above the products.", screen: "assets/img/projects/purchasing-platform/mks-pharma.webp" },
            { title: "Maison Luxury", text: "Gold accents and a different catalogue, on the same screens.", screen: "assets/img/projects/purchasing-platform/maison-luxury.webp" },
          ],
        },
      ],
      highlights: [
        { title: "Catalogue", text: "Browse by category or brand, or search by name. Each row has the photo, the price and the quantity to add, so a shop can order without leaving the list." },
        { title: "Scan to find", text: "Point the camera at a barcode and the catalogue shows that product." },
        { title: "Cart and checkout", text: "Change quantities, see the subtotal, taxes and delivery, choose the shop to deliver to and confirm. A wishlist keeps products for later." },
        { title: "Invoices", text: "Go through past invoices and download any of them as a PDF." },
        { title: "Order preparation", text: "Warehouse staff open an order, scan a product to find its line, enter the quantity picked and confirm the preparation." },
        { title: "Business sign-up", text: "A company registers with its SIRET number. Sign-up goes on only when the number matches a company, whose name and address are then filled in." },
      ],
      engineering: [
        { title: "Four brands from one base", text: "Each brand has its own git branch, with its app name, bundle ID, icon, colours and server, and shows only the features it uses. The successor, Your System, replaces the branches with build flavors." },
        { title: "One scanner, two jobs", text: "A single scanner screen hands the code to whoever opened it: the catalogue searches with it, the preparation finds an order line. It accepts one detection per tap, so a product is not read twice." },
        { title: "The language follows the account", text: "At launch the app asks for the language saved on the account and falls back to the last one used on the phone. Changing it in the settings saves it on the account too." },
        { title: "Only companies can sign up", text: "The lookup starts when the 14th digit of the SIRET number is typed. If a company is found, its name and billing address are filled in; if not, the sign-up stops there." },
        { title: "Invoices behind the login", text: "The PDF is downloaded with the user's own session, then opened in the phone's viewer." },
        { title: "A long history", text: "The first generations, from 2021, covered procurement: direct, solo and collaborative requests, vendor proposals, purchase orders, receiving, stock operations and multi-step approval cycles." },
      ],
      stack: ["Flutter", "Dart", "Bloc", "Cubit", "Dio", "json_serializable", "mobile_scanner", "easy_localization", "cached_network_image", "Lottie"],
      badges: ["4 brands, one codebase", "Scan to find", "On Google Play"],
      links: [
        { label: "Shamiate", url: "https://play.google.com/store/apps/details?id=com.itieit.purchasing_app", kind: "play" },
        { label: "Souk Delices", url: "https://play.google.com/store/apps/details?id=com.togetzr.soukdelices", kind: "play" },
        { label: "MKS Pharma", url: "https://play.google.com/store/apps/details?id=com.togetzr.mkspharma", kind: "play" },
        { label: "Maison Luxury", url: "https://play.google.com/store/apps/details?id=com.togetzr.maisonLuxury", kind: "play" },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "your-system",
      type: "mobile",
      featured: true,
      name: "Your System",
      title: "Your *System*",
      group: "Multi-tenant · Shop and stock",
      kind: "Shop and stockroom in one app",
      hook: "run a warehouse.",
      color: "#6A8DFF",
      splash: "#102250",
      icon: "assets/img/projects/your-system/icon.png",
      cover: "assets/img/projects/your-system/catalogue.webp",
      screens: [],
      tagline: "A wholesaler's shop and stockroom in one app, branded for each company that uses it.",
      summary: [
        "Your System is the mobile side of a business platform for wholesalers. Shops order from a catalogue and scan products straight into the cart. Stock staff use the same app to receive deliveries, count shelves, move stock between locations and prepare orders.",
        "Each company is a workspace, and the menus follow what that workspace uses. The generic app also takes its colours and logo from it, while branded builds such as Shamiate and Souk Delices come from the same codebase with their own look. It is built to take over from the earlier per-brand apps.",
      ],
      meta: [
        { label: "Role", value: "Flutter Developer" },
        { label: "Company", value: "Your System OÜ" },
        { label: "Period", value: "2026 — Present" },
        { label: "Platforms", value: "Android" },
      ],
      facts: [
        { value: "2,600+", label: "Automated tests" },
        { value: "207", label: "Test files" },
        { value: "23", label: "Feature modules" },
        { value: "7", label: "Android flavors" },
      ],
      challenge:
        "Shops, stock staff and managers open the same app, in companies with different modules, colours and rules. Each person should see only their own tools, and a weak signal in the stockroom should not cost anyone their work.",
      journeys: [
        {
          label: "Order",
          steps: [
            { title: "Browse or search", text: "The catalogue opens as a list or as a grid, whichever suits the shop.", screen: "assets/img/projects/your-system/catalogue.webp" },
            { title: "Scan to add", text: "A scan adds the product to the cart or simply opens it, depending on the workspace setting.", screen: "assets/img/projects/your-system/list.webp" },
            { title: "Adjust the cart", text: "Order by the piece or by the box, and change quantities at any time.", screen: "assets/img/projects/your-system/product.webp" },
            { title: "Confirm", text: "Check the totals on one last screen before the order leaves.", screen: "assets/img/projects/your-system/confirm.webp" },
            { title: "Reopen it later", text: "Past orders stay in the app, each with a summary to print." },
          ],
        },
        {
          label: "Receive",
          steps: [
            { title: "Open the delivery", text: "Choose one that is expected, or create it from the supplier." },
            { title: "Scan to find the line", text: "The product just unpacked comes up in the list." },
            { title: "Enter what arrived", text: "Quantities, with lots and packs where the product needs them." },
            { title: "Mark what did not", text: "Missing products are recorded in the same place." },
            { title: "Close the receipt", text: "Confirm it for the office or validate the stock, depending on the user's rights." },
          ],
        },
        {
          label: "Count",
          steps: [
            { title: "Open the session", text: "Staff see the stock counts assigned to them." },
            { title: "Scan the shelf", text: "The location's barcode opens the list of what should be there." },
            { title: "Scan the product", text: "The entry sheet opens for that item." },
            { title: "Enter the count", text: "With the lot or serial number, and a flag when something looks wrong." },
            { title: "Send it", text: "A count that could not be sent stays on the phone, ready to sync later." },
          ],
        },
      ],
      highlights: [
        { title: "Shop and cart", text: "Browse the catalogue as a list or a grid, order by the piece or by the box, check out, and reopen past orders with a printable summary." },
        { title: "Scan to cart", text: "Each barcode scan adds a unit or a box to the cart, like a till, or simply finds the product, depending on the workspace setting." },
        { title: "Inventory and lots", text: "Edit products, prices, pack barcodes and shelf locations, and track lots with expiry and alert dates." },
        { title: "Stock counts", text: "Scan a location, count its lines by lot or serial number, flag anomalies, and sync counts that are still waiting to be sent." },
        { title: "Receiving and transfers", text: "Receive a delivery line by line with lots and packs, or move stock from one location to another." },
        { title: "Order preparation", text: "Open an order, scan a product to bring up its line, enter the quantity and validate the preparation." },
      ],
      engineering: [
        { title: "One codebase, seven flavors", text: "Each Android flavor has its own application ID, name and signing key. The generic one also reads its colours and logo from the workspace while it runs, so a company gets its own look without a build of its own." },
        { title: "One rule for every menu", text: "A menu opens only when the workspace has the module and the user has the right. The drawer and the route guards ask the same access policy." },
        { title: "A count survives a lost signal", text: "Each count gets its own ID and is saved on the phone before it is sent. If sending fails it stays in the list, and a later sync sends it again under the same ID." },
        { title: "Fast scanning, one request at a time", text: "Scans made while a request is on its way wait and leave together in the next batch. A failed batch is retried with the same ID, so the server can recognise it." },
        { title: "Whole journeys, no server", text: "Of the 2,600 test cases, more than 600 are flows that boot the real app and replace only the network with an in-memory fake. A call the fake does not know is reported as a failure." },
        { title: "Boundaries kept by a test", text: "Clean architecture across 23 features: Retrofit clients, repositories returning Either, use cases and Cubits. A test fails when one feature imports another's internals." },
        { title: "Checked on every push", text: "GitHub Actions runs formatting, analysis and every test, and a second workflow builds the signed app bundle. The session token stays in the platform keystore, and crash reports go to Sentry only in builds that opt in." },
      ],
      stack: ["Flutter", "Dart", "Cubit", "auto_route", "injectable", "Retrofit", "dartz", "Hive", "Secure storage", "Sentry", "mocktail", "GitHub Actions"],
      badges: ["2,600+ tests", "7 Android flavors", "Branding per workspace"],
      links: [],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "cruiz",
      type: "mobile",
      featured: true,
      name: "Cruiz",
      title: "Cru*iz*",
      nameAr: "كروز",
      group: "Mobility · Car rental",
      kind: "Car rental marketplace",
      hook: "rent a car.",
      color: "#FF4747",
      splash: "#660202",
      icon: "assets/img/projects/cruiz/icon.png",
      screens: [],
      tagline: "A car rental marketplace: find a car nearby, book it, pay, and talk to its owner.",
      summary: [
        "Cruiz connects people who need a car with owners and rental agencies who have one. A renter searches by city, dates or map, filters the results, books a car with pickup or delivery and pays in the app.",
        "Hosts use the same app to list their cars, answer booking requests and follow their monthly income. Both sides verify their identity with documents, and they talk through a built-in chat.",
      ],
      meta: [
        { label: "Role", value: "Team Lead & Flutter Developer" },
        { label: "Company", value: "Tessafold" },
        { label: "Period", value: "2025" },
        { label: "Platforms", value: "iOS · Android" },
      ],
      facts: [
        { value: "17", label: "Feature modules" },
        { value: "18", label: "Cubits" },
        { value: "3", label: "Ways to search" },
        { value: "2", label: "Roles, one app" },
      ],
      challenge:
        "A renter and a host want different things from the same booking. The app has to verify both of them, carry the payment and let them talk. It began as two apps and became one, so both sides now have to fit in the same place.",
      journeys: [
        {
          label: "Renter",
          steps: [
            { title: "Search nearby", text: "By city and dates, on the map, or with filters for price, make, seats, fuel and gearbox." },
            { title: "Plan the trip", text: "Set dates and times, then pick the car up or have it delivered to a point on the map." },
            { title: "Send the request", text: "The total is shown before anything is sent, and the host answers from their side." },
            { title: "Pay in the app", text: "Once the host accepts, the payment page opens inside the app and the booking joins the upcoming trips." },
            { title: "Drive, then rate", text: "Message the host with text, photos and files, then rate the trip." },
          ],
        },
        {
          label: "Host",
          steps: [
            { title: "Prove who you are", text: "Hosts and renters both verify their identity with documents." },
            { title: "List the car", text: "Photos from every side, existing damage, documents and the kilometres allowed." },
            { title: "Set the terms", text: "Discounts, cancellation terms, and the dates when the car is not available." },
            { title: "Answer requests", text: "Accept or decline each booking and sort out the details in the chat." },
            { title: "Follow the income", text: "See profit month by month and keep the payout account up to date." },
          ],
        },
      ],
      highlights: [
        { title: "Search three ways", text: "By city and dates, on a Google Map, or through filters for price, type, make, seats, year, fuel and gearbox." },
        { title: "Book with delivery", text: "Pick trip dates and times, choose pickup or delivery to a point on the map, and see the total before sending the request." },
        { title: "Pay in the app", text: "Once the host accepts, pay on the gateway's page inside the app and follow the booking as ongoing, upcoming or previous." },
        { title: "Chat and reviews", text: "Message the other side with text, photos and files in real time, then rate the trip." },
        { title: "List a car", text: "Hosts add photos from every side, existing damage, documents, allowed kilometres, discounts, cancellation terms and blocked dates." },
        { title: "Host dashboard", text: "Accept or decline requests, see profit month by month and keep the bank account for payouts up to date." },
      ],
      engineering: [
        { title: "Two apps became one", text: "It started as two flavored apps on one codebase, one for renters and one for hosts. They were later merged into a single app that switches role with the account." },
        { title: "Knowing that a payment is done", text: "The payment runs in a web view that watches the gateway's redirects, which is how the app tells a paid booking from a cancelled one." },
        { title: "Chat that stays private", text: "Messages travel over Pusher private channels, and each channel is authorised with the user's own session." },
        { title: "Seventeen features, one shape", text: "Retrofit clients, repositories returning Either, use cases and 18 Cubits, wired with get_it and injectable. A small generator script scaffolds the files of each new feature." },
        { title: "Many ways in", text: "Sign-in by email, mobile number or Google account, push shown through local notifications, and Branch links that open a shared car in the app." },
      ],
      stack: ["Flutter", "Dart", "Cubit", "auto_route", "injectable", "Retrofit", "dartz", "Hive", "Google Maps", "Pusher", "Firebase", "Branch"],
      badges: ["Renter and host in one app", "Real-time chat", "Arabic + English, RTL"],
      links: [],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "grshaen",
      type: "mobile",
      featured: true,
      name: "Grshaen",
      title: "Grsh*aen*",
      nameAr: "قرشين",
      group: "Fintech · Savings groups",
      kind: "Savings groups with a wallet",
      hook: "save together.",
      color: "#D98F39",
      splash: "#FFFFFF",
      icon: "assets/img/projects/grshaen/icon.png",
      iconPlain: true,
      screens: [],
      tagline: "Savings circles on a phone: join a group, pay each month, receive the pot on your turn.",
      summary: [
        "Grshaen puts the savings circle on a phone: a group pays in every month and one member receives the whole amount each round. A user joins a public group or creates a private one with people from their contacts, chooses the month they want to be paid, and pays the instalments from a wallet.",
        "Because money is involved, identity is checked through Saudi Arabia's Nafath app and a member's financial standing is reviewed before a join request is approved. Points earned along the way unlock a premium account that can open public groups.",
      ],
      meta: [
        { label: "Role", value: "Team Lead & Flutter Developer" },
        { label: "Company", value: "Tessafold" },
        { label: "Period", value: "2025" },
        { label: "Platforms", value: "iOS · Android" },
      ],
      facts: [
        { value: "40+", label: "Use cases" },
        { value: "27", label: "Routes" },
        { value: "9", label: "Cubits" },
        { value: "2", label: "Steps to open a group" },
      ],
      challenge:
        "A savings circle runs on trust: everyone keeps paying, and each member waits for their turn. The app has to show what is due, whose month it is and who is in the group, and to check people before they join.",
      journeys: [
        {
          label: "Join a group",
          steps: [
            { title: "Find a group", text: "Filter by monthly amount, length and the nearest payout turn that is still free." },
            { title: "Choose your month", text: "See the total, the instalment and the fees, then pick the month you want to be paid." },
            { title: "Pass the checks", text: "Identity is confirmed through Nafath and financial standing is reviewed before approval." },
            { title: "Pay every month", text: "Instalments are paid from the wallet, and each transaction is listed." },
            { title: "Receive the pot", text: "When the turn comes, the whole amount arrives in the wallet, ready to withdraw to a bank account." },
          ],
        },
        {
          label: "Start a group",
          steps: [
            { title: "Set the plan", text: "Choose the amount, the number of members and the dates." },
            { title: "Give it a face", text: "Add a picture and a colour, so the group is easy to recognise." },
            { title: "Invite people", text: "Pick them from the phone's contacts and see who accepts." },
            { title: "Manage requests", text: "Follow the join and leave requests, with a notification at each step." },
            { title: "Go public", text: "Points from joining and completing groups unlock premium, and with it the right to open public groups." },
          ],
        },
      ],
      highlights: [
        { title: "Find a group", text: "Browse the newest savings groups and filter by monthly amount, length and the nearest free payout turn." },
        { title: "Choose your turn", text: "See the total, the monthly instalment and the fees, pick the month you want to be paid and send a join request." },
        { title: "Create a group", text: "Set the amount, members and dates in two steps, give the group a picture and a colour, and invite people from your contacts." },
        { title: "Wallet", text: "Top up, pay instalments, receive the payout and ask for a withdrawal to a saved bank account, with every transaction listed." },
        { title: "Invitations and requests", text: "Accept or decline invitations, follow join and leave requests, and get a notification at each step." },
        { title: "Points and premium", text: "Earn points for joining and completing groups. Enough points unlock the right to open public groups." },
      ],
      engineering: [
        { title: "Top-ups on the provider's page", text: "A wallet top-up opens the payment provider's own page through a link issued by the server." },
        { title: "Waiting for Nafath", text: "Identity is confirmed in another app, so this one shows a waiting dial meanwhile, drawn with a custom painter." },
        { title: "Predictable layers", text: "Retrofit clients, repositories returning Either, more than 40 use cases and 9 Cubits, wired with get_it and injectable." },
        { title: "Sign-up and session", text: "Phone sign-up with one-time codes, a session cached in Hive, and auto_route navigation across 27 routes." },
        { title: "Keeping members informed", text: "Firebase push shown through local notifications, with an unread counter and a notification list." },
        { title: "Two reading directions", text: "Arabic and English, with right-to-left layouts." },
      ],
      stack: ["Flutter", "Dart", "Cubit", "auto_route", "injectable", "Retrofit", "dartz", "Hive", "Firebase Messaging", "flutter_contacts", "easy_localization"],
      badges: ["Nafath identity check", "In-app wallet", "Arabic + English, RTL"],
      links: [],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "online-messe",
      type: "mobile",
      featured: true,
      name: "Online-Gesund Messe",
      title: "Online-Gesund *Messe*",
      group: "Events · Online health fair",
      kind: "Online health fair",
      color: "#8CC640",
      splash: "#18181A",
      icon: "assets/img/projects/online-messe/icon.png",
      iconPlain: true,
      screens: [],
      tagline: "A German online health fair: exhibitors, lectures and offers, unlocked by your ticket.",
      summary: [
        "Online-Gesund Messe is the app of an online health fair held in German. A visitor enters the order number of their ticket and the app opens the fair: exhibitors, the lecture schedule, expert interviews, free consultations and discount vouchers.",
        "What a visitor can open depends on the ticket. Basic gives access to each day's lectures for 24 hours, VIP keeps the recordings available afterwards, and VIP Pro adds audio versions of the lectures. A ticket can be upgraded inside the app.",
      ],
      meta: [
        { label: "Role", value: "Flutter Developer · maintenance" },
        { label: "Company", value: "Tessafold" },
        { label: "Period", value: "2024" },
        { label: "Platforms", value: "iOS · Android" },
      ],
      facts: [
        { value: "30+", label: "Screens" },
        { value: "28", label: "Use cases" },
        { value: "18", label: "Blocs and Cubits" },
        { value: "3", label: "Ticket levels" },
      ],
      challenge:
        "One fair, three kinds of ticket. The app has to recognise a ticket from its order number, open exactly what that ticket includes, and let a visitor upgrade without leaving the fair.",
      journeys: [
        {
          steps: [
            { title: "Enter the ticket", text: "The order number from the purchase email opens the fair. Looking around as a guest works too." },
            { title: "Meet the exhibitors", text: "Browse from A to Z or by industry, then open products, gallery and contact details." },
            { title: "Watch the lectures", text: "Follow the schedule day by day. Each day stays open for 24 hours, and VIP keeps the recordings." },
            { title: "Ask an expert", text: "Watch the interviews and request a free consultation from an exhibitor." },
            { title: "Take the offers home", text: "Collect discount codes, vouchers, free samples and gifts." },
          ],
        },
      ],
      highlights: [
        { title: "Ticket check-in", text: "Enter the order number from the purchase email to verify a ticket, or upgrade later with a new one." },
        { title: "Exhibitors", text: "Browse exhibitors from A to Z, filter by industry, search with history, and open details, products, gallery and contact information." },
        { title: "Lectures", text: "Follow the schedule day by day and watch each lecture as video. VIP Pro holders can listen to the audio version." },
        { title: "Experts and consultations", text: "Watch expert interviews and ask an exhibitor for a free consultation." },
        { title: "Discounts and vouchers", text: "Collect the discount codes, free samples, vouchers and gifts offered by the exhibitors." },
        { title: "Account", text: "Sign up or continue as a guest, reset a password with a one-time code, and choose which notifications to receive." },
      ],
      engineering: [
        { title: "Content that follows the ticket", text: "Lectures play as video through media_kit and chewie, and as audio through just_audio. What is locked depends on the visitor's ticket level." },
        { title: "Layered and typed", text: "Data, domain and presentation layers with Retrofit, 28 use cases and 18 Blocs and Cubits, wired with get_it and injectable." },
        { title: "More than 30 screens", text: "auto_route holds the navigation together, and easy_localization provides the German interface." },
        { title: "Notifications and analytics", text: "Firebase push shown through local notifications, and Firebase Analytics." },
      ],
      stack: ["Flutter", "Dart", "Bloc", "auto_route", "injectable", "Retrofit", "dartz", "Firebase", "media_kit", "just_audio", "easy_localization"],
      badges: ["Three ticket levels", "In German", "Video and audio lectures"],
      links: [],
    },

    /* ==================================================================
       MORE WORK — from the CV. Each becomes a full chapter once the
       project (code, screenshots or details) is sent: set `featured: true`
       and fill in the remaining fields.
       ================================================================== */
    {
      id: "medicine-recognition",
      type: "mobile",
      featured: false,
      name: "AI medicine recognition",
      color: "#6FE3C1",
      year: "Joy Box · 2022 — 2024",
      tagline: "Recognising medicines on the device, mostly offline.",
      summary: "An AI-based medicine recognition system using SSD MobileNet and YOLOv8, with 90% of its functionality available offline.",
      stack: ["Flutter", "SSD MobileNet", "YOLOv8", "On-device AI"],
      links: [],
    },
    {
      id: "pharmacy-management",
      type: "mobile",
      featured: false,
      name: "Pharmacy management system",
      color: "#7FB2FF",
      year: "Joy Box · 2022 — 2024",
      tagline: "Day-to-day pharmacy operations, adopted by 150+ pharmacies.",
      summary: "A pharmacy management system adopted by more than 150 pharmacies, built to make their daily operations more efficient.",
      stack: ["Flutter", "Dart"],
      links: [],
    },
  ],
};
