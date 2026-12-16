/**
 * Structured portfolio project catalog.
 * Separated into Company and Personal projects using verified existing links
 * and screenshots from the /images directory.
 */
window.PORTFOLIO_PROJECTS = [
    // =========================================================================
    // COMPANY PROJECTS
    // =========================================================================
    {
        id: "crm",
        name: "C.R.M. System",
        subtitle: "Better Study Enterprise CRM",
        category: "company",
        categoryLabel: "Company",
        context: "Career Point University",
        shortDescription:
            "Enterprise CRM managing ~1 lakh+ leads with bulk CSV import, automated assignment, WhatsApp Business API messaging, and university API integrations.",
        overview:
            "Production CRM platform engineered for Career Point University to streamline high-volume student lead workflows, counselor operations, and university portal integrations. Built with Laravel queues, jobs, and listeners to reliably process ~1,00,000+ leads alongside real-time analytics and multi-role access control.",
        technologies: [
            "Laravel",
            "PHP",
            "MySQL",
            "REST APIs",
            "WhatsApp API",
            "Queues & Jobs",
            "RBAC"
        ],
        features: [
            "Lead management with bulk CSV import and automated counselor assignment",
            "Queue, jobs, and event listeners processing ~1 lakh+ leads asynchronously",
            "Direct lead push to external university portals via REST API integrations",
            "WhatsApp Business API integration for live chats and template messaging",
            "Campaign, Lead, and Opportunity analytics dashboards with stage segregation",
            "Follow-ups calendar, activity feeds, and opportunity tracking pipeline",
            "Role-based access control for Agents, Managers, and Administrators"
        ],
        thumbnail: "./images/CRM/0-cover.png",
        thumbnailType: "landscape",
        screenshots: [
            {
                src: "./images/CRM/0-cover.png",
                caption: "Better Study CRM Overview"
            },
            {
                src: "./images/CRM/1-dashboard-part1.png",
                caption: "User Analytics Dashboard"
            },
            {
                src: "./images/CRM/2-dashboard-part2.png",
                caption: "Lead Segregation & Follow-up Calendar"
            },
            {
                src: "./images/CRM/3-campaign-dashboard.png",
                caption: "Campaign Performance Dashboard"
            },
            {
                src: "./images/CRM/4-leads-report.png",
                caption: "Detailed Leads Report & Filtering"
            },
            {
                src: "./images/CRM/5-opportunity-summary.png",
                caption: "Opportunity Summary"
            },
            {
                src: "./images/CRM/6-opportunity-breakdown.png",
                caption: "Opportunity Pipeline Breakdown"
            }
        ],
        liveUrl: null,
        githubUrl: null
    },
    {
        id: "erp",
        name: "School ERP",
        subtitle: "Edumaven Multi-School Management",
        category: "company",
        categoryLabel: "Company",
        context: "Production • Used by 3 Schools",
        shortDescription:
            "Multi-institution School ERP handling student profiles, admission enquiries, fee collection, exams, events, and academic reporting.",
        overview:
            "Full-scale School Management ERP built to run daily academic and administrative operations across multiple institutions. Currently deployed and used by 3 schools, covering the full student lifecycle from admission enquiries and fee management to exam scheduling, marks entry, and automated result generation.",
        technologies: [
            "Laravel",
            "PHP",
            "MySQL",
            "MVC",
            "Bootstrap",
            "JavaScript"
        ],
        features: [
            "Multi-branch admin dashboard with enrollment trends and admission funnel",
            "Student management, profile tracking, and admission enquiry workflows",
            "Fees management with collection, discounts, and pending due tracking",
            "Exam creation, scheduling, marks entry, and automated result generation",
            "Event planning and institutional configuration dashboards",
            "Role-based access control for school admins, staff, and teachers",
            "Academic reports and performance analytics"
        ],
        thumbnail: "./images/ERP/0-cover.png",
        thumbnailType: "landscape",
        screenshots: [
            {
                src: "./images/ERP/0-cover.png",
                caption: "Edumaven School ERP Overview"
            },
            {
                src: "./images/ERP/1-dashboard-overview.png",
                caption: "ERP Main Dashboard Overview"
            },
            {
                src: "./images/ERP/2-fee-collection-trend.png",
                caption: "Fee Collection Trend Analytics"
            },
            {
                src: "./images/ERP/3-admission-enquiry.png",
                caption: "Admission Enquiry Management"
            },
            {
                src: "./images/ERP/4-followups-and-leads.png",
                caption: "Follow-ups & Lead Tracking"
            },
            {
                src: "./images/ERP/5-student-information.png",
                caption: "Student Information System"
            },
            {
                src: "./images/ERP/6-recent-enrollments.png",
                caption: "Recent Enrollments"
            },
            {
                src: "./images/ERP/7-fees-and-revenue.png",
                caption: "Fees & Revenue Summary"
            },
            {
                src: "./images/ERP/8-fee-receipts.png",
                caption: "Fee Receipts & Dues Tracking"
            },
            {
                src: "./images/ERP/9-configuration.png",
                caption: "System Configuration"
            },
            {
                src: "./images/ERP/10-staff-and-admins.png",
                caption: "Staff & Admin Role Management"
            },
            {
                src: "./images/ERP/11-event-planner.png",
                caption: "Event Planner"
            }
        ],
        liveUrl: null,
        githubUrl: null
    },
    // {
    //     id: "wa",
    //     name: "Wix Applications",
    //     subtitle: "Nayra Apps • Wix App Market",
    //     category: "company",
    //     categoryLabel: "Company",
    //     context: "Spanco Web Technologies",
    //     shortDescription:
    //         "MERN and Wix Velo extensions published on the Wix App Market enabling e-commerce stores to add custom Size Charts and Product FAQs without code.",
    //     overview:
    //         "Production e-commerce extensions built for the Wix App Market (Nayra Apps) using the MERN stack and Wix Velo SDK. Designed to help online store owners enrich product pages with customizable Size Chart designers and Product FAQ builders with real-time storefront syncing.",
    //     technologies: [
    //         "MongoDB",
    //         "Express.js",
    //         "React.js",
    //         "Node.js",
    //         "Wix Velo SDK"
    //     ],
    //     features: [
    //         "Interactive Size Chart Designer for e-commerce product pages",
    //         "Dynamic Product FAQ Builder with customizable styling",
    //         "Built with MERN stack integrated via Wix Velo SDK",
    //         "Custom merchant admin dashboards inside Wix",
    //         "Real-time product page updates with zero coding required"
    //     ],
    //     thumbnail: "./images/sp.jpg",
    //     thumbnailType: "landscape",
    //     screenshots: [
    //         {
    //             src: "./images/sp.jpg",
    //             caption: "Wix App Market Extensions (Size Chart & FAQ Builder)"
    //         }
    //     ],
    //     liveUrl: "https://www.wix.com/app-market/developer/nayra-apps",
    //     githubUrl: "https://github.com/Yashraj3110/wix.pricing-plan-app"
    // },

    // =========================================================================
    // PERSONAL PROJECTS
    // =========================================================================
    {
        id: "cel",
        name: "CourseEasy (Laravel)",
        subtitle: "Full-Stack E-Learning Platform",
        category: "personal",
        categoryLabel: "Personal",
        context: "Personal Full-Stack Project",
        shortDescription:
            "Complete e-learning platform featuring course catalog filters, video lecture player, quizzes, certificates, Q&A discussions, and Razorpay/Stripe checkout.",
        overview:
            "Comprehensive Laravel e-learning platform built for instructors and students. Includes a filterable course catalog, dedicated course syllabus pages, an interactive video lecture player with downloadable resources and notes, module quizzes with certificate unlocking, Q&A discussions, and integrated Razorpay/Stripe checkout.",
        technologies: [
            "Laravel",
            "PHP",
            "MySQL",
            "Tailwind CSS",
            "Razorpay / Stripe"
        ],
        features: [
            "Instructor and student dashboards with progress tracking",
            "Filterable course catalog by category, difficulty, and search",
            "Interactive lecture video player with module navigation and notes",
            "Module quizzes with score history and certificate unlock tracking",
            "Course Q&A discussion threads with student/instructor badges",
            "Paid course checkout integrated with Razorpay and Stripe"
        ],
        thumbnail: "./images/courseeasy/00 Cover.png",
        thumbnailType: "landscape",
        screenshots: [
            {
                src: "./images/courseeasy/00 Cover.png",
                caption: "CourseEasy Platform Cover"
            },
            {
                src: "./images/courseeasy/01 Landing Page.png",
                caption: "Landing Page & Popular Courses"
            },
            {
                src: "./images/courseeasy/02 Course Catalog.png",
                caption: "Filterable Course Catalog"
            },
            {
                src: "./images/courseeasy/03 Course Details.png",
                caption: "Course Details & Curriculum Overview"
            },
            {
                src: "./images/courseeasy/04 Lecture Player.png",
                caption: "Video Lecture Player & Module Sidebar"
            },
            {
                src: "./images/courseeasy/05 Assessment Dashboard.png",
                caption: "Assessment Dashboard & Certificate Status"
            },
            {
                src: "./images/courseeasy/06 Discussion Forum.png",
                caption: "Course Q&A Discussion Forum"
            }
        ],
        liveUrl: "https://c-easy.rf.gd",
        githubUrl: null
    },
    {
        id: "cbt-exam-simulator",
        name: "CBT Exam Simulator",
        subtitle: "SSC CHSL Tier 1 Test Platform",
        category: "personal",
        categoryLabel: "Personal",
        context: "Personal Full-Stack Project",
        shortDescription:
            "Authentic Computer-Based Test simulator for SSC CHSL Tier 1 featuring a live exam interface, question palette, countdown timer, and detailed analytics.",
        overview:
            "Full-stack Computer-Based Test (CBT) simulation platform designed to replicate the real SSC CHSL Tier 1 exam environment. Supports 5 years of previous year papers, full-length mocks, and subject/chapter-wise practice with a live timer, question status palette, mark-for-review workflow, fullscreen enforcement, and resume capability.",
        technologies: [
            "Laravel",
            "PHP",
            "MySQL",
            "JavaScript",
            "HTML5 / CSS3"
        ],
        features: [
            "Authentic CBT exam interface with question palette and section navigation",
            "Live countdown timer with Mark for Review and Clear Response actions",
            "Auto-save progress allowing students to resume interrupted attempts",
            "Previous Year Papers (2019-2023), Full Mock Tests, and Subject/Chapter modes",
            "Student dashboard tracking attempts, average score, and best percentile",
            "Secure exam controls with fullscreen enforcement and tab-switch detection"
        ],
        thumbnail: "./images/CBTexam/0-cover.png",
        thumbnailType: "landscape",
        screenshots: [
            {
                src: "./images/CBTexam/0-cover.png",
                caption: "CBT Exam Simulator Cover"
            },
            {
                src: "./images/CBTexam/1-home.png",
                caption: "SSC CHSL CBT Simulator Landing Page"
            },
            {
                src: "./images/CBTexam/2-student-dashboard.png",
                caption: "Student Preparation Dashboard & Recent Attempts"
            },
            {
                src: "./images/CBTexam/3-exam-library.png",
                caption: "Filterable Exam Library (PYQs, Full Mocks & Subject Tests)"
            },
            {
                src: "./images/CBTexam/4-live-exam.png",
                caption: "Live CBT Exam Interface with Timer & Question Palette"
            }
        ],
        liveUrl: "https://cbtmock.rf.gd",
        githubUrl: null
    },
    {
        id: "call-force-ai",
        name: "Call Force AI",
        subtitle: "AI Voice Calling SaaS Admin Platform",
        category: "personal",
        categoryLabel: "Personal",
        context: "Personal SaaS Project",
        shortDescription:
            "Multi-tenant AI calling platform to manage organizations, inbound/outbound SIP & Web AI agents, outbound campaigns, financial reports, and RBAC permissions.",
        overview:
            "SaaS administration platform built for managing an AI voice-calling ecosystem across multiple organizations. Enables Super Admins to monitor platform revenue vs. calling costs, configure inbound and outbound AI agents (SIP/Web with multi-language voices), launch outbound campaigns, inspect call transaction ledgers, and manage granular role permissions.",
        technologies: [
            "React.js",
            "Vite",
            "Tailwind CSS",
            "REST APIs",
            "RBAC",
            "Analytics"
        ],
        features: [
            "Super Admin dashboard with date-filtered Revenue vs. Platform Cost charts",
            "Organizations directory with status controls, filters, and CSV export",
            "AI Agents management for inbound/outbound SIP & Web voice agents",
            "Outbound calling campaigns manager with contact counts and status tracking",
            "Finance & Call Transactions ledger with per-organization profit margin summaries",
            "Granular Role & Permission Management (Super Admin, Finance, Support)"
        ],
        thumbnail: "./images/call force/0-cover.png",
        thumbnailType: "landscape",
        screenshots: [
            {
                src: "./images/call force/0-cover.png",
                caption: "Call Force AI Platform Cover"
            },
            {
                src: "./images/call force/1-dashboard.png",
                caption: "Super Admin Dashboard & Revenue vs. Platform Cost"
            },
            {
                src: "./images/call force/2-organizations.png",
                caption: "Organizations Management & CSV Export"
            },
            {
                src: "./images/call force/3-ai-agents.png",
                caption: "AI Agents Directory (SIP/Web, Inbound & Outbound)"
            },
            {
                src: "./images/call force/4-campaigns.png",
                caption: "Outbound Calling Campaigns"
            },
            {
                src: "./images/call force/5-financial-reports.png",
                caption: "Finance, Call Transactions & Org Profit Margins"
            },
            {
                src: "./images/call force/6-roles-permissions.png",
                caption: "Role & Permission Management"
            }
        ],
        liveUrl: null,
        githubUrl: null
    },
    {
        id: "narmitech-website",
        name: "NarmiTech",
        subtitle: "Elite Tech Recruitment & Web Software",
        category: "personal",
        categoryLabel: "personal",
        context: "Static Corporate Website",

        shortDescription:
            "Modern corporate website showcasing NarmiTech's two core services: elite technical recruitment and handcrafted web software development.",

        overview:
            "A premium, responsive corporate website built for NarmiTech, bringing its technical recruitment and web software services together under one digital presence. The website features a modern dark-themed interface, interactive service sections, performance-focused layouts, and clear inquiry pathways to help businesses connect with talent and build scalable digital solutions.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Responsive Web Design"
        ],

        features: [
            "Modern dark-themed corporate design with blue and green accents",
            "Responsive homepage with a prominent hero section and service highlights",
            "Dedicated technical recruitment and talent sourcing service section",
            "Web software development service showcase",
            "Client stories and contact navigation sections",
            "Interactive navigation and launch inquiry call-to-action",
            "Key business metrics and service performance highlights",
            "Connect Pricing Configurator for technical recruitment services",
            "Optimized layouts for desktop and mobile devices"
        ],

        thumbnail: "./images/NarmiTech/0-cover.png",
        thumbnailType: "landscape",

        screenshots: [
            {
                src: "./images/NarmiTech/0-cover.png",
                caption: "NarmiTech Corporate Website Overview"
            },
            {
                src: "./images/NarmiTech/1-home.png",
                caption: "Homepage with Hero Section, Business Metrics & Service Pillars"
            },
            {
                src: "./images/NarmiTech/2-connect-sourcing.png",
                caption: "Connect sourcing"
            },
            {
                src: "./images/NarmiTech/3-build-web-software.png",
                caption: "Build web software"
            },
            {
                src: "./images/NarmiTech/4-contact.png",
                caption: "Contact"
            }
        ],

        liveUrl: "https://yashraj3110.github.io/Narmi",
        githubUrl: null
    },
    {
        id: "service-booking-app",
        name: "React Native Service Booking App",
        subtitle: "HomeEase On-Demand Home Services",
        category: "personal",
        categoryLabel: "Personal",
        context: "Personal Mobile App Project",
        shortDescription:
            "Cross-platform React Native mobile app for booking home services with category discovery, promo offers, date/time slot scheduling, and booking tracking.",
        overview:
            "Consumer mobile application (HomeEase) built with React Native for discovering and scheduling on-demand home services including Home Cleaning, Plumbing, Electrician, AC Repair, and Salon at Home. Designed with an intuitive multi-tab mobile UX covering service detail pages, promo deals, time-slot booking, and order management.",
        technologies: [
            "React Native",
            "JavaScript",
            "Mobile UI/UX",
            "State Management"
        ],
        features: [
            "Location-aware home screen with search and service category grid",
            "Service details view with transparent pricing, duration, and overview",
            "Interactive date picker and available time-slot scheduling flow",
            "Offers & Deals screen featuring discount promo codes",
            "My Bookings tracker organized by Upcoming, Completed, and Cancelled",
            "Clean bottom-tab navigation across Home, Bookings, Offers, and Profile"
        ],
        thumbnail: "./images/Mobile app/0-cover.png",
        thumbnailType: "landscape",
        screenshots: [
            {
                src: "./images/Mobile app/0-cover.png",
                caption: "HomeEase Service Booking App Cover"
            },
            {
                src: "./images/Mobile app/1-home.png",
                caption: "Home Screen & Service Categories"
            },
            {
                src: "./images/Mobile app/2-service-details.png",
                caption: "Service Details & Pricing Breakdown"
            },
            {
                src: "./images/Mobile app/3-booking.png",
                caption: "Date & Time Slot Booking Flow"
            },
            {
                src: "./images/Mobile app/4-my-bookings.png",
                caption: "My Bookings Tracker (Upcoming / Completed)"
            },
            {
                src: "./images/Mobile app/5-offers.png",
                caption: "Offers & Promo Deals"
            }
        ],
        liveUrl: null,
        githubUrl: null
    },
    // {
    //     id: "cem",
    //     name: "CourseEasy (MERN)",
    //     subtitle: "MERN E-Learning Platform",
    //     category: "personal",
    //     categoryLabel: "Personal",
    //     context: "Personal Full-Stack Project",
    //     shortDescription:
    //         "MERN-based learning platform with JWT authentication, video lecture playlists, real-time progress tracking, Q&A discussions, and admin controls.",
    //     overview:
    //         "Modern MERN-stack e-learning application delivering secure JWT authentication, structured video lecture playlists, student progress tracking stored in MongoDB, certificate generation, lecture Q&A discussions, and dedicated instructor/admin controls.",
    //     technologies: [
    //         "MongoDB",
    //         "Express.js",
    //         "React.js",
    //         "Node.js",
    //         "JWT"
    //     ],
    //     features: [
    //         "React student and instructor dashboards",
    //         "JWT-secured Node.js / Express REST API",
    //         "Video lecture streaming and playlist management",
    //         "Certificate generation and MongoDB progress tracking",
    //         "Lecture Q&A discussions and admin controls"
    //     ],
    //     thumbnail: "./images/cem.jpg",
    //     thumbnailType: "landscape",
    //     screenshots: [
    //         {
    //             src: "./images/cem.jpg",
    //             caption: "CourseEasy MERN Platform Interface"
    //         }
    //     ],
    //     liveUrl: "https://course-easy.vercel.app/HomePage",
    //     githubUrl: "https://github.com/Yashraj3110/Course-Easy"
    // },
    // {
    //     id: "eb",
    //     name: "E-Buy",
    //     subtitle: "React E-Commerce Platform",
    //     category: "personal",
    //     categoryLabel: "Personal",
    //     context: "Personal Frontend Project",
    //     shortDescription:
    //         "Modular React e-commerce storefront featuring reusable UI components, category browsing, product grids, and dynamic product detail views.",
    //     overview:
    //         "Responsive e-commerce web application built with React and Tailwind CSS, structured around reusable storefront components, multi-category product listings, and dynamic product detail views.",
    //     technologies: [
    //         "React.js",
    //         "Tailwind CSS",
    //         "JavaScript"
    //     ],
    //     features: [
    //         "Reusable React storefront components",
    //         "Modern responsive product grid UI",
    //         "Category filtering and listing pages",
    //         "Dynamic product detail page view"
    //     ],
    //     thumbnail: "./images/ebuy.jpg",
    //     thumbnailType: "landscape",
    //     screenshots: [
    //         {
    //             src: "./images/ebuy.jpg",
    //             caption: "E-Buy Storefront Preview"
    //         }
    //     ],
    //     liveUrl: "https://easy-buy-six.vercel.app/",
    //     githubUrl: "https://github.com/Yashraj3110/e-buy"
    // },
    // {
    //     id: "fk",
    //     name: "Flipkart Clone",
    //     subtitle: "E-Commerce UI Clone",
    //     category: "personal",
    //     categoryLabel: "Personal",
    //     context: "Personal Frontend Project",
    //     shortDescription:
    //         "Responsive React UI clone of Flipkart featuring hero banner sliders, category scrollbars, navigation search, and product grid layouts.",
    //     overview:
    //         "Clean frontend UI replica of Flipkart's e-commerce homepage engineered in React to practice complex storefront layouts, promotional sliders, category navigation, and responsive product grids.",
    //     technologies: [
    //         "React.js",
    //         "JavaScript",
    //         "CSS3"
    //     ],
    //     features: [
    //         "Hero banner sliders and promotional strips",
    //         "Multi-column responsive product grid layouts",
    //         "Category scroll sections and search navbar",
    //         "Fully responsive mobile and desktop layout"
    //     ],
    //     thumbnail: "./images/fl.jpg",
    //     thumbnailType: "landscape",
    //     screenshots: [
    //         {
    //             src: "./images/fl.jpg",
    //             caption: "Flipkart UI Clone Homepage"
    //         }
    //     ],
    //     liveUrl: "https://flipkart-clone-delta-three.vercel.app/",
    //     githubUrl: "https://github.com/Yashraj3110/react-Flipkart-"
    // },
    // {
    //     id: "int",
    //     name: "Interior Design Template",
    //     subtitle: "Responsive Agency Showcase",
    //     category: "personal",
    //     categoryLabel: "Personal",
    //     context: "Personal Frontend Project",
    //     shortDescription:
    //         "Responsive static design agency template featuring hero banners, service sections, project gallery grid, and clean typography.",
    //     overview:
    //         "Static website template crafted for interior design studios and creative agencies, combining Bootstrap grid layouts, featured hero banners, structured service blocks, and an image gallery.",
    //     technologies: [
    //         "HTML5",
    //         "CSS3",
    //         "Bootstrap",
    //         "JavaScript"
    //     ],
    //     features: [
    //         "Featured hero banners with clean typography",
    //         "Structured service overview sections",
    //         "Responsive portfolio gallery grid",
    //         "Pure HTML, CSS, Bootstrap, and JavaScript"
    //     ],
    //     thumbnail: "./images/int.jpg",
    //     thumbnailType: "landscape",
    //     screenshots: [
    //         {
    //             src: "./images/int.jpg",
    //             caption: "Interior Design Agency Template"
    //         }
    //     ],
    //     liveUrl: "https://yashraj3110.github.io/Interior-design-Template/",
    //     githubUrl: "https://github.com/Yashraj3110/Interior-design-Template"
    // }
];
