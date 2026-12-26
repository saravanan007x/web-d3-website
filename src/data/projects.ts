export type Project = {
  title: string
  category: string
  status: 'completed' | 'planned' | 'concept'
  publicationApproved: boolean
  screenshots: { src: string; alt: string }[]
}

// These screenshots were supplied with an explicit request to add the projects to this portfolio.
// Do not add new client imagery or change a project's delivery status without checking it first.
export const projects: Project[] = [
  {
    title: 'Thiru Foods — Product & E-Commerce Website', category: 'E-commerce website', status: 'completed', publicationApproved: true,
    screenshots: [
      { src: '/assets/projects/thiru-foods-website/desktop.webp', alt: 'Thiru Foods website home page with millet products and shopping navigation' },
      { src: '/assets/projects/thiru-foods-website/catalog.webp', alt: 'Thiru Foods product catalogue with search, filters, and product cards' },
    ],
  },
  {
    title: 'Thiru Foods — Inventory, Warehouse & Production ERP System', category: 'Enterprise software', status: 'completed', publicationApproved: true,
    screenshots: [
      { src: '/assets/projects/thiru-foods-erp/reports.webp', alt: 'Thiru Foods ERP reports page showing production, raw material, and finished goods report groups' },
    ],
  },
  {
    title: 'Road Transport & Logistics Management System', category: 'Business software', status: 'completed', publicationApproved: true,
    screenshots: [
      { src: '/assets/projects/transport-logistics/dashboard.webp', alt: 'Transport management owner overview with operations and fleet performance panels' },
      { src: '/assets/projects/transport-logistics/reports.webp', alt: 'Transport management reports center with report categories and booking register' },
    ],
  },
  {
    title: 'Craftic Creator — Handmade Gifts Website', category: 'E-commerce website', status: 'completed', publicationApproved: true,
    screenshots: [
      { src: '/assets/projects/punitha-craftic/desktop.webp', alt: 'Craftic Creator website home page with handmade gift photography' },
      { src: '/assets/projects/punitha-craftic/catalog.webp', alt: 'Craftic Creator handmade gifts catalogue with product filters' },
    ],
  },
  {
    title: 'AARA Interior Architecture — Website Concept', category: 'Website concept', status: 'concept', publicationApproved: true,
    screenshots: [
      { src: '/assets/projects/aara-interiors/desktop.webp', alt: 'AARA Interior Architecture website concept home page' },
      { src: '/assets/projects/aara-interiors/project.webp', alt: 'AARA Interior Architecture website concept project feature' },
    ],
  },
  {
    title: 'Vibe Gaming — Website Concept', category: 'Website concept', status: 'concept', publicationApproved: true,
    screenshots: [
      { src: '/assets/projects/vibe-gaming/desktop.webp', alt: 'Vibe Gaming website concept home page with gaming controller hero' },
      { src: '/assets/projects/vibe-gaming/game-menu.webp', alt: 'Vibe Gaming website concept game menu and filtering layout' },
    ],
  },
  {
    title: 'Job Automation — Desktop Workflow Prototype', category: 'Software prototype', status: 'concept', publicationApproved: true,
    screenshots: [
      { src: '/assets/projects/job-automation/overview.webp', alt: 'Job Automation desktop prototype overview with workflow controls' },
      { src: '/assets/projects/job-automation/discovery.webp', alt: 'Job Automation desktop prototype job discovery screen with filters' },
    ],
  },
  {
    title: 'Forge AI — Fitness Platform Concept', category: 'Platform concept', status: 'concept', publicationApproved: true,
    screenshots: [
      { src: '/assets/projects/forge-ai/desktop.webp', alt: 'Forge AI fitness platform concept home page with training message and gym photography' },
      { src: '/assets/projects/forge-ai/platform.webp', alt: 'Forge AI training platform concept with workout planner and schedule panels' },
    ],
  },
  { title: 'Airind — Purchasing, Billing & Field Service Management System', category: 'Concept', status: 'planned', publicationApproved: false, screenshots: [] },
  { title: 'Vive Gaming Center — Business Website', category: 'Concept', status: 'planned', publicationApproved: false, screenshots: [] },
  {
    title: 'DUSA — Sports Court Booking System', category: 'Booking concept', status: 'concept', publicationApproved: true,
    screenshots: [
      { src: '/assets/projects/dusa-booking/desktop.webp', alt: 'DUSA sports court booking concept home page showing the academy and booking call to action' },
      { src: '/assets/projects/dusa-booking/courts.webp', alt: 'DUSA court booking concept with court map and booking summary' },
      { src: '/assets/projects/dusa-booking/slots.webp', alt: 'DUSA court booking concept showing available badminton time slots' },
    ],
  },
  { title: 'DUSA — Membership CRM & Renewal Automation System', category: 'Concept', status: 'planned', publicationApproved: false, screenshots: [] },
  {
    title: 'DUSA — Business Intelligence & Owner Dashboard', category: 'Dashboard concept', status: 'concept', publicationApproved: true,
    screenshots: [
      { src: '/assets/projects/dusa-analytics/overview.webp', alt: 'DUSA owner dashboard concept with fictional demonstration performance figures' },
      { src: '/assets/projects/dusa-analytics/reports.webp', alt: 'DUSA reports concept with demonstration revenue and court-occupancy charts' },
    ],
  },
  { title: "Vidhu's Kitchen — Cake Ordering & Baking Class Booking Platform", category: 'Concept', status: 'planned', publicationApproved: false, screenshots: [] },
]

export const publicProjects = projects.filter(project => project.status === 'completed' && project.publicationApproved && project.screenshots.length > 0)
export const publicConcepts = projects.filter(project => project.status === 'concept' && project.publicationApproved && project.screenshots.length > 0)
