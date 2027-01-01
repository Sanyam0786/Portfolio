import { images } from "../src/assets";
import { ProjectItem } from "../src/types";

export const projects: ProjectItem[] = [
  // {
  //   id: "veliyx",
  //   title: "Veliyx & Veliyx Driver",
  //   role: "Product UI Engineer",
  //   description:
  //     "Ride booking, parcel delivery, and food ordering apps with live GPS tracking, real-time driver updates, and seamless booking flows for both users and drivers.",
  //   tags: ["React Native", "TypeScript", "Maps", "Socket.io", "Redux Toolkit"],
  //   demo: { store: "", web: "", available: true },
  //   coverColor: "bg-gradient-to-br from-cyan-500 via-sky-600 to-indigo-700",
  //   highlights: [
  //     "Designed and built the complete UI for two production apps from scratch",
  //     "Integrated Google Maps with real-time socket-based driver location updates",
  //     "Implemented ride, parcel, and food booking flows with address auto-fill and map tap selection",
  //     "Added background GPS tracking for Android using foreground services",
  //   ],
  //   features: [
  //     "Live GPS tracking with animated marker movement and color-coded route polylines",
  //     "Fresh booking and active-trip resume flows with real-time screen updates",
  //     "Stripe payments, TanStack Query, and Redux Toolkit integration",
  //     "Real-time ride room communication with socket-based updates",
  //   ],
  //   challenges: [
  //     {
  //       problem:
  //         "Keeping driver and rider experiences synchronized during live trips with continuous location updates",
  //       solution:
  //         "Built real-time socket-driven state updates and animated map transitions to keep both sides in sync",
  //     },
  //     {
  //       problem:
  //         "Maintaining accurate GPS tracking while the driver app runs in the background on Android",
  //       solution:
  //         "Implemented foreground services to ensure location emissions continue reliably in the background",
  //     },
  //   ],
  //   impact: [
  //     { value: "2 Apps", label: "User & Driver Experience" },
  //     { value: "Live", label: "GPS Tracking" },
  //     { value: "Real-time", label: "Ride Updates" },
  //   ],

  //   coverImage: images.img_veliyx,

  //   screenshots: [
  //     images.img_veliyx1,
  //     images.img_veliyx2,
  //     images.img_veliyx3,
  //     images.img_veliyx4,
  //     images.img_veliyx5,
  //     images.img_veliyx6,
  //     images.img_veliyx7,
  //     images.img_veliyx8,
  //     images.img_veliyx9,
  //     images.img_veliyx10,
  //     images.img_veliyx11,
  //     images.img_veliyx12,
  //     images.img_veliyx13,
  //     images.img_veliyx14,
  //   ],
  // },

  // {
  //   id: "soulsync",
  //   title: "SoulSync (React Native)",
  //   role: "React Native Developer",
  //   description:
  //     "An offline-first personal analytics engine that transforms daily journaling into meaningful behavioral insights using on-device data processing and pattern detection.",

  //   tags: [
  //     "React Native",
  //     "TypeScript",
  //     "SQLite",
  //     "Offline-First",
  //     "Analytics",
  //   ],

  //   demo: { store: "", web: "", available: false },

  //   coverColor: "bg-gradient-to-br from-indigo-500 to-blue-600",

  //   coverImage: images.img_soulsync, // add asset

  //   screenshots: [
  //     images.img_soulsync1,
  //     images.img_soulsync2,
  //     images.img_soulsync3,
  //     images.img_soulsync4,
  //     images.img_soulsync5,
  //     images.img_soulsync6,
  //   ],

  //   highlights: [
  //     "Offline-first journaling with complete on-device data privacy",
  //     "Mood tracking with time-based analytics and trend visualization",
  //     "Insight engine generating behavioral patterns from user entries",
  //     "Correlation analysis between mood, tags, and activity patterns",
  //   ],

  //   features: [
  //     "Daily journaling with mood tagging and custom categories",
  //     "Local database storage using optimized schema design",
  //     "Analytics dashboard with mood trends and activity insights",
  //     "Streak tracking and consistency monitoring",
  //     "Tag-based analysis to identify positive and negative triggers",
  //     "Time-based pattern detection (daily/weekly behavior)",
  //     "Fully offline functionality with zero backend dependency",
  //   ],

  //   challenges: [
  //     {
  //       problem:
  //         "Generating meaningful insights without relying on external APIs or AI services",
  //       solution:
  //         "Designed a rule-based analytics engine using statistical patterns and correlation logic computed entirely on-device",
  //     },
  //     {
  //       problem:
  //         "Efficiently querying and processing large amounts of local journal data",
  //       solution:
  //         "Implemented optimized SQLite queries with indexed fields and precomputed analytics for smooth performance",
  //     },
  //     {
  //       problem:
  //         "Transforming raw user data into understandable and actionable insights",
  //       solution:
  //         "Built an interpretation layer that converts analytics into human-readable summaries and behavioral observations",
  //     },
  //   ],
  //   demo: {
  //     store: {
  //       ios: "https://apps.apple.com/us/app/soulsync-private-journal/id6780445597",
  //       android:
  //         "https://play.google.com/store/apps/details?id=com.soulsyncapp",
  //     },
  //   },

  //   impact: [
  //     { value: "100%", label: "Offline & Private" },
  //     { value: "Real Insights", label: "Behavior Analysis" },
  //     { value: "Zero API", label: "Fully Local Processing" },
  //     { value: "Smart", label: "Data Interpretation" },
  //   ],
  // },

  // {
  //   id: "catchndealz",
  //   title: "Catchndealz (React Native)",
  //   role: "React Native Developer",
  //   description:
  //     "A social-first e-commerce platform combining shopping with gamified experiences like live auctions, raffles, and real-time deal interactions.",
  //   tags: ["React Native", "TypeScript", "Realtime", "Firebase"],
  //   demo: { store: "", web: "", available: true },
  //   coverColor: "bg-gradient-to-br from-orange-500 to-red-500",

  //   // The existing single image becomes the cover
  //   coverImage: images.img_catchndealz,

  //   // Add individual mobile screenshots here
  //   screenshots: [
  //     images.img_catchndealz1,
  //     images.img_catchndealz2,
  //     images.img_catchndealz3,
  //     images.img_catchndealz4,
  //     images.img_catchndealz5,
  //   ],
  //   demo: {
  //     store: {
  //       ios: "https://apps.apple.com/us/app/catchndealz-market/id6471849927",
  //       android:
  //         "https://play.google.com/store/apps/details?id=com.catchndealz",
  //     },
  //   },

  //   highlights: [
  //     "Live auctions with real-time chat and bidding system",
  //     "Make-an-offer feature with instant accept/reject updates",
  //     "Raffle-based (Waffle) system with winner tracking",
  //     "Flash sales with countdown timers to boost engagement",
  //   ],
  //   features: [
  //     "Real-time deals, auctions, and raffles",
  //     "Category-based browsing with filters",
  //     "Add-to-cart and instant buy flow",
  //     "Gift card and promotional checkout support",
  //     "Pickup and doorstep delivery tracking",
  //     "Guest browsing with login-on-action",
  //     "Unified dashboard for orders, auctions, and raffles",
  //   ],
  //   challenges: [
  //     {
  //       problem:
  //         "Managing real-time interactions across auctions, chat, and bidding without lag",
  //       solution:
  //         "Optimized state handling and integrated real-time updates using efficient event-driven architecture",
  //     },
  //     {
  //       problem:
  //         "Handling multiple purchase flows (auction win, raffle win, direct buy)",
  //       solution:
  //         "Designed a unified checkout system adaptable to different transaction types",
  //     },
  //   ],
  //   impact: [
  //     { value: "Real-time", label: "User Engagement Boost" },
  //     { value: "Multi-flow", label: "Commerce System" },
  //     { value: "High", label: "User Interaction" },
  //   ],
  // },

  // {
  //   id: "gridsun-monitor",
  //   title: "GridSun Monitor (React Native)",
  //   role: "React Native Developer",
  //   description:
  //     "A solar installation and maintenance management app enabling real-time lead tracking, installation workflows, and AMC lifecycle management for both employees and customers.",
  //   tags: ["React Native", "TypeScript", "Barcode Scanner"],
  //   demo: { store: "", web: "", available: true },
  //   coverColor: "bg-gradient-to-br from-yellow-400 to-green-600",

  //   coverImage: images.img_gs, // add asset
  //   screenshots: [
  //     images.img_gs1,
  //     images.img_gs2,
  //     images.img_gs3,
  //     images.img_gs4,
  //     images.img_gs5,
  //   ],
  //   demo: {
  //     store: {
  //       ios: "https://apps.apple.com/in/app/gridsun-monitor/id6760114324",
  //       android:
  //         "https://play.google.com/store/apps/details?id=com.gridsun.monitor",
  //     },
  //   },

  //   highlights: [
  //     "Pin-code based lead discovery for field employees",
  //     "Step-based installation workflow with photo uploads",
  //     "Barcode scanning for solar panels and inverters",
  //     "AMC tracking with automated reminders & notifications",
  //   ],

  //   features: [
  //     "Lead import and centralized admin management",
  //     "Real-time photo sync to admin dashboard",
  //     "Role-based access (User & Employee)",
  //     "Installation tracking with stage validation",
  //     "AMC lifecycle tracking with renewal alerts",
  //     "Support ticket system with notifications",
  //     "User onboarding via installation ID linking",
  //   ],

  //   challenges: [
  //     {
  //       problem:
  //         "Ensuring real-time sync of images and installation data from field locations with poor connectivity",
  //       solution:
  //         "Implemented optimized upload queues with retry mechanisms and background syncing",
  //     },
  //     {
  //       problem:
  //         "Managing multiple roles (employee & user) with different flows and permissions",
  //       solution:
  //         "Designed a role-based navigation and access control system for clear separation of workflows",
  //     },
  //     {
  //       problem:
  //         "Tracking physical assets (solar panels, inverters) accurately",
  //       solution:
  //         "Integrated barcode scanning and mapped scanned items to installation records",
  //     },
  //   ],

  //   impact: [
  //     { value: "2 Roles", label: "User & Employee System" },
  //     { value: "Real-time", label: "Field Data Sync" },
  //     { value: "End-to-End", label: "Installation Lifecycle" },
  //     { value: "Automated", label: "AMC Reminders" },
  //   ],
  // },

  {
    id: "kyora-iq",
    status: "live",
    title: "Kyora IQ",
    role: "React Native Developer",
    description:
      "A service marketplace app connecting users with cybersecurity and cloud experts, featuring real-time chat, booking workflows, and role-based experiences.",
    tags: ["React Native", "TypeScript", "Firebase", "Realtime", "Dark Mode"],
    coverColor: "bg-gradient-to-br from-purple-500 to-indigo-600",

    coverImage: images.img_cyberboss,
    screenshots: [
      images.img_cyberboss1,
      images.img_cyberboss2,
      images.img_cyberboss3,
      images.img_cyberboss4,
      images.img_cyberboss5,
    ],
    demo: {
      store: {
        ios: "https://apps.apple.com/us/app/kyora-iq/id6749854798",
        android: "https://play.google.com/store/apps/details?id=com.cyberboss",
      },
    },

    highlights: [
      "Dual-role system (User & Consultant) with separate workflows",
      "Real-time chat using Firebase between users and experts",
      "Service booking flow for cybersecurity and cloud consulting",
      "Full dark mode & light mode theming across the app",
    ],

    features: [
      "Expert discovery and service listing",
      "Booking and scheduling with consultants",
      "Real-time messaging with push updates",
      "Role-based navigation and dashboards",
      "Dark mode / Light mode toggle with persistent theme",
      "User profile and consultant service management",
    ],

    challenges: [
      {
        problem:
          "Maintaining seamless real-time chat experience with consistent message sync",
        solution:
          "Integrated Firebase real-time database with optimized listeners and state handling",
      },
      {
        problem:
          "Designing a flexible UI that supports both dark and light themes across all screens",
        solution:
          "Implemented centralized theming system with dynamic styles and global state",
      },
      {
        problem:
          "Handling two distinct user roles with different journeys in a single app",
        solution:
          "Built role-based navigation stacks and conditional rendering for clean separation",
      },
    ],

    impact: [
      { value: "2 Roles", label: "User & Consultant" },
      { value: "Realtime", label: "Chat System" },
      { value: "End-to-End", label: "Booking Flow" },
      { value: "Dynamic", label: "Theming System" },
    ],
  },
  {
    id: "miogo-wellness",
    status: "live",
    title: "MioGo Wellness",
    role: "React Native Developer",
    description:
      "A wellness companion app that helps users log sleep, mood, activity and diet, sync data from Apple Health and Health Connect, manage supplements and plans, and get guidance from Mio, an in-app AI coach.",
    tags: [
      "React Native",
      "TypeScript",
      "HealthKit",
      "Health Connect",
      "AI Chat",
      "Redux Toolkit",
      "TanStack Query",
      "Firebase",
    ],
    coverColor: "bg-gradient-to-br from-indigo-400 to-violet-600",

    coverImage: images.img_miogo,
    screenshots: [
      images.img_miogo1,
      images.img_miogo2,
      images.img_miogo3,
      images.img_miogo4,
      images.img_miogo5,
    ],
    demo: {
      store: {
        ios: "https://apps.apple.com/in/app/miogo-wellness/id6774163296",
        android: "https://play.google.com/store/apps/details?id=com.miogo",
      },
    },

    highlights: [
      "Apple Health and Health Connect integration for sleep, workout and heart data",
      "Custom sleep-detection logic that picks the primary sleep session from fragmented samples",
      "AI coach chat with source links and suggested follow-up questions",
      "Weekly and monthly insights for sleep, emotion, activity and diet",
    ],

    features: [
      "Email sign up, verification, login and password reset",
      "Guided onboarding questionnaire and profile setup",
      "Daily logging for sleep, emotion, activity and diet",
      "Wellness score, today's priority and AI insight on the home screen",
      "Recommended plans with like, remind-me-later and learn-more actions",
      "Supplement tracking with add, activate and remove controls",
      "AI coach chat with paginated history",
      "Push notifications with Firebase Cloud Messaging and Notifee",
      "Profile photo upload to AWS S3",
      "Remote-configured app update prompt using Firestore",
    ],

    challenges: [
      {
        problem:
          "Health platforms return sleep as many fragmented samples, including naps and short wake-ups, so a simple sum gives misleading results",
        solution:
          "Grouped samples into 7 PM to 7 PM sleep days, merged gaps of up to one hour, and scored each cluster on duration, continuity and timing to select the primary sleep",
      },
      {
        problem:
          "Supporting two health platforms with different APIs, permission models and availability",
        solution:
          "Built a shared health service and platform-specific data hooks for HealthKit and Health Connect, with fallbacks for denied permissions or a missing Health Connect app",
      },
      {
        problem:
          "Keeping health data and home screen insights fresh when users return to the app",
        solution:
          "Refetched data on screen focus and app foreground, then synced health metrics to the backend with TanStack Query mutations",
      },
      {
        problem:
          "Resuming users at the right step across sign up, profile setup, onboarding and health connection",
        solution:
          "Derived the initial route from persisted Redux state, and handled expired sessions centrally with an Axios interceptor",
      },
    ],

    impact: [
      { value: "Weekly & Monthly", label: "Trend Insights" },
      { value: "2 Platforms", label: "Health Data Sync" },
      { value: "4-in-1", label: "Sleep, Mood, Activity & Diet" },
      { value: "AI Coach", label: "Guided Support" },
    ],
  },
  {
    id: "mindprint-studio",
    status: "live",
    title: "MindPrint Studio",
    role: "React Native Developer",
    description:
      "A parent-focused app that scans a child's colored pages and turns them into encouraging AI-powered insights, creativity scores and progress reports, supported by a web admin panel for managing coloring book content.",
    tags: [
      "React Native",
      "TypeScript",
      "Vision Camera",
      "ML Kit",
      "RevenueCat",
      "Firebase",
      "AWS S3",
      "TanStack Query",
      "Admin Panel",
    ],
    coverColor: "bg-gradient-to-br from-lime-400 to-emerald-600",

    coverImage: images.img_mindprint,
    screenshots: [
      images.img_mindprint1,
      images.img_mindprint2,
      images.img_mindprint3,
      images.img_mindprint4,
      images.img_mindprint5,
      images.img_mindprint6,
    ],
    demo: {
      store: {
        ios: "https://apps.apple.com/sa/app/mindprint-studio/id6775724281",
        android: "https://play.google.com/store/apps/details?id=com.mindprint",
      },
    },

    highlights: [
      "Camera and gallery scanning that identifies each coloring page from its printed code",
      "AI-generated report with creativity scores, insights and tips for next time",
      "Progress report with score trends across past scans",
      "Subscriptions with a 7-day free trial and a parental check before purchase",
      "Web admin panel for managing coloring templates and page codes",
    ],

    features: [
      "Google and Apple sign-in",
      "Intro walkthrough and profile setup",
      "Coloring page capture from camera or gallery",
      "Completion, creativity, color and detail scores with an overall score",
      "Encouragement message, key insights and suggestions for each scan",
      "Paginated scan history",
      "Trend insights and progress graph",
      "Monthly and yearly subscriptions with purchase restore",
      "Profile editing, logout and account deletion",
      "Remote-configured app update prompt using Firestore",
      "Admin panel: template uploads, QR code mapping and coloring book page management",
      "Admin panel: scan activity, generated reports and basic usage analytics",
    ],

    challenges: [
      {
        problem:
          "Matching a photo of a colored page to the correct template without asking the parent to pick it",
        solution:
          "Read the page's printed code on the device with ML Kit, then sent the page ID and image to the backend for analysis",
      },
      {
        problem:
          "Camera sessions failing on iOS after leaving the scan screen and returning to it",
        solution:
          "Remounted the camera with fresh native outputs on each screen focus and rechecked permissions when the app returned to the foreground",
      },
      {
        problem:
          "Large camera photos slowing down uploads before analysis could start",
        solution:
          "Resized and compressed images on the device before uploading them to AWS S3",
      },
      {
        problem:
          "A crash on the New Architecture (Fabric) when closing the subscription screen",
        solution:
          "Removed the gradient view from the tree and delayed navigation by two frames so Fabric could settle before the screen closed",
      },
    ],

    impact: [
      { value: "AI Scanning", label: "Creativity Insights" },
      { value: "4 Scores", label: "Per Artwork Report" },
      { value: "7-Day", label: "Free Trial" },
      { value: "Trends", label: "Progress Tracking" },
    ],
  },
  {
    id: "whatnot2eat",
    status: "live",
    title: "WhatNot2Eat Gluten + Scanner",
    role: "React Native Developer",
    description:
      "A food scanning app for Australian shoppers that checks products for gluten, dairy, soy, additives and more by barcode or search, and suggests better alternatives. Available in Australia only.",
    tags: [
      "React Native",
      "TypeScript",
      "Vision Camera",
      "Barcode Scanner",
      "Firebase",
      "AWS S3",
      "TanStack Query",
      "Redux Toolkit",
    ],
    coverColor: "bg-gradient-to-br from-orange-400 to-rose-500",

    coverImage: images.img_whatnot2eat,
    screenshots: [
      images.img_whatnot2eat1,
      images.img_whatnot2eat2,
      images.img_whatnot2eat3,
      images.img_whatnot2eat4,
      images.img_whatnot2eat5,
      images.img_whatnot2eat6,
    ],
    demo: {
      store: {
        ios: "https://apps.apple.com/au/app/id6799020581",
        android:
          "https://play.google.com/store/apps/details?id=com.foodintol.whatnottoeatapp",
      },
    },

    highlights: [
      "Live barcode scanning that opens the product result straight from the camera",
      "Clear product rating with additives, anti-nutrients and ingredient flags",
      "Top 20 better-rated products by category",
      "Community product submissions with photos of the label and ingredients",
    ],

    features: [
      "Google and Apple sign-in with profile setup",
      "Barcode scanning with camera permission handling",
      "Product and fresh produce search with paginated results",
      "Detail pages for additives and anti-nutrients, including early signs and possible effects",
      "Category browsing with Top 20 product lists",
      "Recent searches and full search history",
      "Submit a missing product with photos",
      "Profile editing, logout and account deletion",
      "Remote-configured app update prompt using Firestore",
    ],

    challenges: [
      {
        problem:
          "The camera reports the same barcode many times a second, which can open the product screen repeatedly",
        solution:
          "Locked the scanner after the first valid code and replaced the scanner screen with the product result",
      },
      {
        problem:
          "Uploading product photos without exposing storage credentials in the app",
        solution:
          "Requested presigned URLs from the backend and uploaded images straight to AWS S3, with file size checks before upload",
      },
      {
        problem: "Handling products that are not yet in the database",
        solution:
          "Designed a not-found screen that offers Top 20 products, a return to scan or search, and a guided product submission",
      },
      {
        problem:
          "Keeping search history accurate across scanning, searching and browsing",
        solution:
          "Tagged each product request with its source and refreshed the cached history with TanStack Query after scans and searches",
      },
    ],

    impact: [
      { value: "Community", label: "Product Submissions" },
      { value: "Top 20", label: "Picks by Category" },
      { value: "Barcode", label: "Scan & Check" },
      { value: "Australian App", label: "Product Focus" },
    ],
  },

  {
    id: "ventari",
    status: "live",
    title: "Ventari",
    role: "React Native & Web Developer",
    description:
      "A multi-tenant SaaS work execution platform for service businesses, where teams raise requests, assign and schedule work, capture photo proof and track progress across iOS, Android and web.",
    tags: [
      "React Native",
      "React",
      "TypeScript",
      "TanStack Start",
      "Tailwind CSS",
      "SaaS",
      "RevenueCat",
      "Firebase",
      "TanStack Query",
      "AWS S3",
    ],
    coverColor: "bg-gradient-to-br from-blue-500 to-blue-800",

    coverImage: images.img_ventari,
    screenshots: [
      images.img_ventari1,
      images.img_ventari2,
      images.img_ventari3,
      images.img_ventari4,
      images.img_ventari5,
      images.img_ventari6,
    ],
    demo: {
      store: {
        ios: "https://apps.apple.com/in/app/ventari-app/id6810964888",
        android: "https://play.google.com/store/apps/details?id=com.ventari",
      },
      web: "https://web.ventari.app",
    },

    highlights: [
      "Mobile apps and web dashboard with role-based experiences for admins, managers and employees",
      "Full work lifecycle from request and approval to assignment, execution and completion",
      "Company subscriptions through RevenueCat, with in-app purchase on mobile and web billing in the browser",
      "Public request link that lets a company's customers submit work requests without signing in",
    ],

    features: [
      "Company registration, email verification and subscription plans",
      "Work creation with checklists, priority, dates, location and photos",
      "Work request submission, approval and rejection",
      "Step-by-step task submission with notes and photo evidence",
      "Calendar and organisation timeline views",
      "Team, location and reusable template management",
      "AI assistant for questions about work records",
      "Guided product tours for sign up, admins and employees",
      "English and Spanish language support",
      "Push notifications and notification inbox on mobile",
      "Web dashboard with overview charts, feature toggles and plan management",
      "Light and dark themes on the web",
    ],

    challenges: [
      {
        problem:
          "Three roles needing different navigation, actions and data within one app",
        solution:
          "Built role-based tabs and screens, with company feature flags that show or hide modules such as locations, templates and AI",
      },
      {
        problem:
          "Subscription status could lag on the backend right after a purchase, leaving paid users blocked",
        solution:
          "Combined backend status with RevenueCat entitlements and re-checked the profile after each purchase",
      },
      {
        problem:
          "A company can subscribe on mobile or web, but a store purchase cannot be managed from the browser",
        solution:
          "Detected which store the active subscription came from and showed the right management path for it",
      },
      {
        problem:
          "Uploading several evidence photos without exposing storage credentials",
        solution:
          "Used batch presigned URLs to upload images directly to AWS S3",
      },
      {
        problem: "Helping new teams learn a multi-step workflow",
        solution:
          "Added guided tours with demo cards so managers and employees can practise before creating real work",
      },
    ],

    impact: [
      { value: "3 Roles", label: "Admin, Manager & Employee" },
      { value: "3 Platforms", label: "iOS, Android & Web" },
      { value: "Multi-Tenant", label: "SaaS Architecture" },
      { value: "AI", label: "Work Assistant" },
    ],
  },

  {
    id: "tuck",
    status: "live",
    title: "Tuck",
    role: "React Developer",
    description:
      "A B2B gift card platform where companies give their employees discounted gift cards through branded portals, with client, commission and pricing management for administrators.",
    tags: [
      "React",
      "TypeScript",
      "TanStack Query",
      "JWT Auth",
      "Role Based Access Control",
      "White-Label",
    ],
    coverColor: "bg-gradient-to-br from-teal-400 to-cyan-600",

    coverImage: images.img_tuck,
    screenshots: [
      images.img_tuck1,
      images.img_tuck2,
      images.img_tuck3,
      images.img_tuck4,
      images.img_tuck5,
      images.img_tuck6,
      images.img_tuck7,
      images.img_tuck8,
      images.img_tuck9,
      images.img_tuck10,
      images.img_tuck11,
      images.img_tuck12,
      images.img_tuck13,
      images.img_tuck14,
    ],
    demo: { web: "" },

    highlights: [
      "White-label client portals with dynamic theming for each company",
      "Employee marketplace for buying discounted gift cards",
      "Admin dashboard for managing clients and commissions",
      "Support for 150+ gift card providers",
    ],

    features: [
      "Client onboarding and management",
      "Commission-based pricing setup",
      "Custom pricing and discount management",
      "Branded portals for each client company",
      "Gift card browsing and purchase for employees",
      "JWT authentication with role-based access control",
    ],

    challenges: [
      {
        problem:
          "Giving every client company its own branded portal without maintaining separate apps",
        solution:
          "Used dynamic theming so a shared codebase can present each company's branding",
      },
      {
        problem:
          "Handling different commissions and discounts across client companies",
        solution:
          "Built admin controls to manage commission-based and custom pricing per client",
      },
      {
        problem: "Keeping admin, client and employee access properly separated",
        solution: "Applied JWT authentication with role-based access control",
      },
    ],

    impact: [
      { value: "150+", label: "Gift Card Providers" },
      { value: "White-Label", label: "Client Portals" },
      { value: "B2B", label: "Employee Rewards" },
      { value: "Custom", label: "Pricing & Discounts" },
    ],
  },

  {
    id: "hua-shen-herbs",
    status: "live",
    title: "Hua Shen Herbs",
    role: "React Developer",
    description:
      "An online herbal medicine portal that uses AI to analyze questionnaire responses and a tongue photo. Patients review any potential contradictions the AI flags, then choose a herbal recommendation or a live Zoom consultation with a practitioner.",
    tags: [
      "React",
      "Stripe",
      "TanStack Query",
      "React Router",
      "AWS S3",
      "Firebase",
      "Subscriptions",
      "HealthTech",
      "AI",
    ],
    coverColor: "bg-gradient-to-br from-emerald-700 to-teal-900",
    coverImage: images.img_yingyang,
    screenshots: [],
    demo: {
      web: "https://huashenherbs.com/",
    },

    highlights: [
      "Patients review potential contradictions flagged by AI before choosing a consultation",
      "Patients see what they will pay for each option before saving a card",
      "Practitioners review the intake before any charge is made",
      "Subscribers can report symptom changes and upload a new tongue photo each month",
    ],

    features: [
      "Health questionnaire and tongue photo upload",
      "AI review of questionnaire responses and the uploaded photo",
      "Option to confirm the results or flag a contradiction and regenerate the plan",
      "Comparison of written recommendations and live Zoom consultations with itemized fees",
      "New and saved card support through Stripe",
      "Online scheduling for Zoom consultations",
      "Recommendation review with an approval deadline and options to accept or decline",
      "Delivery address selection and management",
      "Monthly subscription enrollment through hosted checkout",
      "Check-in forms with symptom ratings and tongue photo uploads",
      "Assessment and order updates while patients wait for their next check-in",
    ],

    challenges: [
      {
        problem:
          "Patients needed to provide a payment method before the practitioner knew the final charge.",
        solution:
          "Stripe SetupIntents save the card without charging it. The payment screen explains how the fee changes if the patient accepts or declines the recommendation.",
      },
      {
        problem:
          "Stripe could save the card successfully even if the portal failed to record the confirmation.",
        solution:
          "A retry dialog lets patients resend the confirmation without entering their card details again.",
      },
      {
        problem:
          "Returning to the payment page could prompt patients to authorize the same card twice.",
        solution:
          "The portal tracks card authorization for each questionnaire submission and shows a confirmation when patients return.",
      },
      {
        problem:
          "Patients could open a monthly check-in link before their assessment or order was ready.",
        solution:
          "The portal validates the link token and shows the current assessment or order status until the check-in form becomes available.",
      },
    ],

    impact: [
      { value: "AI", label: "Contradiction Detection" },
      { value: "Live", label: "Zoom Consultations" },
      { value: "72h", label: "Decision Window" },
      { value: "Monthly", label: "Patient Check-ins" },
    ],
  },

  {
    id: "right-home-solutions",
    status: "live",
    title: "Right Home Solutions",
    role: "Full Stack Developer",
    description:
      "A real estate website and admin panel for a property owner who sells and rents out houses and land. Visitors browse listings and send inquiries, while the admin manages properties, leads, website content, and monthly rent from one place. The base design was created with Lovable AI and developed into a full product on Supabase.",
    tags: [
      "React",
      "TypeScript",
      "Supabase",
      "Edge Functions",
      "MailerSend",
      "TanStack Query",
      "Tailwind CSS",
      "Lovable AI",
      "CMS",
      "Real Estate",
    ],
    coverColor: "bg-gradient-to-br from-slate-800 to-red-900",
    coverImage: images.img_righthome,
    screenshots: [],
    demo: {
      web: "https://righthomesolutions.net/",
    },

    highlights: [
      "Public property website with an admin panel behind a secure login",
      "Built-in CMS so the client can update website content without a developer",
      "Automatic emails to the insurance contact when a house is added, rented, or sold",
      "Monthly rent tracking with proof of payment, late fees, and overdue notices",
      "Printable and downloadable rent reports and legal notices",
    ],

    features: [
      "Property listings with search and filters by status, city, bedrooms, and price",
      "Property detail pages with image galleries, maps, and inquiry forms",
      "Sell Your House form for seller leads",
      "Email updates for subscribers when listings change",
      "Admin controls for properties, inquiries, and seller leads",
      "CMS for banners, the About section, testimonials, contacts, social links, and footer",
      "Tenant records, documents, and month-by-month payment history",
      "Rent tracking for paid, pending, late, and overdue payments",
      "Paid and unpaid rent reports with print and PDF export",
      "Late notices and notice-to-pay documents generated from tenant records",
    ],

    challenges: [
      {
        problem:
          "The insurance provider had to be told whenever a house was added, rented, or sold, which was easy to forget.",
        solution:
          "The admin panel detects these property events and triggers an email through a Supabase Edge Function and MailerSend.",
      },
      {
        problem:
          "The client needed to see which tenants had not paid without checking each record by hand.",
        solution:
          "The dashboard calculates rent status from due dates, payments, and postmark dates and flags overdue rent on screen and by email.",
      },
      {
        problem:
          "Late fees had to carry over to the next month without being charged twice.",
        solution:
          "The fee logic adds late charges to the following month's record and clears stale fees from paid records.",
      },
      {
        problem:
          "The client did not want to depend on a developer for everyday website changes.",
        solution:
          "The admin panel includes CMS controls for homepage slides, page content, testimonials, and contact details.",
      },
    ],

    impact: [
      { value: "Maps", label: "Property Locations" },
      { value: "CMS", label: "Client-Managed Content" },
      { value: "Seller", label: "Lead Pipeline" },
      { value: "Emails", label: "Listing Alerts" },
    ],
  },

  {
    id: "tennispreneur",
    status: "live",
    title: "Tennispreneur",
    role: "React Developer",
    description:
      "A web platform where tennis players log matches and track goals, while coaches review performance dashboards and give feedback on journal entries. The switch from Stripe payment links to RevenueCat Web Billing preserved access for existing subscribers.",
    tags: [
      "React",
      "Firebase",
      "Firestore",
      "RevenueCat",
      "Web Billing",
      "Redux Toolkit",
      "Data Visualization",
      "SaaS",
      "SportsTech",
    ],
    coverColor: "bg-gradient-to-br from-lime-700 to-emerald-900",
    coverImage: images.img_tennispreneur,
    screenshots: [],
    demo: {
      web: "https://www.tennispreneurwebapp.com/login",
    },

    highlights: [
      "Separate experiences for players and coaches",
      "Payments moved from Stripe payment links to RevenueCat Web Billing",
      "Existing and new subscribers handled by one access check",
      "Match statistics with practice and tournament comparisons",
      "Firebase-powered data and authentication with real-time coach updates",
    ],

    features: [
      "Google and Apple sign-in",
      "Match journal entries and history",
      "Dashboards for win/loss ratio, sets, and match types",
      "Goal tracking against achieved results",
      "Coach dashboard with player list and unread journal counts",
      "Coach comments on player journals",
      "Player and coach invitations",
      "AI-assisted report notes and PDF reports sent by email",
      "Pro and Elite subscription plans with monthly and yearly billing",
      "Subscription management through RevenueCat's hosted page",
    ],

    challenges: [
      {
        problem:
          "Moving to a new payment system risked locking out customers who had already paid.",
        solution:
          "The access check reads existing Firestore subscription records first, then falls back to RevenueCat for new purchases.",
      },
      {
        problem:
          "A successful purchase might not be reflected in Firestore right away.",
        solution:
          "When RevenueCat shows an active entitlement that Firestore is missing, the website writes it back to the subscription record.",
      },
      {
        problem:
          "Hardcoded prices and plans could drift from what the billing system actually sells.",
        solution:
          "Plans and prices are loaded from RevenueCat offerings, and only available products can be purchased.",
      },
      {
        problem:
          "Coaches needed to spot new player journals without opening every profile.",
        solution:
          "Real-time Firestore listeners show an unread count for each player.",
      },
    ],

    impact: [
      { value: "RevenueCat", label: "Payment Revamp" },
      { value: "2 Roles", label: "Player and Coach" },
      { value: "Firestore", label: "Full Backend on Firebase" },
      { value: "PDF", label: "Emailed Reports" },
    ],
  },
];
