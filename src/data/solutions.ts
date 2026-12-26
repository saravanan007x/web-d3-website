import type { LucideIcon } from 'lucide-react'
import { Boxes, BriefcaseBusiness, ChartColumnIncreasing, ClipboardList, Factory, FileCheck2, Globe2, Handshake, PackageCheck, Route, Settings2, UsersRound, WandSparkles } from 'lucide-react'

export type Solution = { title: string; description: string; useCase: string; icon: LucideIcon }
export const solutions: Solution[] = [
  { title: 'Field Service & AMC Management', description: 'Service requests, technician allocation, maintenance schedules, equipment history, and AMC renewals.', useCase: 'For equipment service teams coordinating recurring work.', icon: Settings2 },
  { title: 'Inventory & Warehouse Management', description: 'Stock movement, material records, warehouse operations, batch tracking, and low-stock alerts.', useCase: 'For teams tracking inventory across locations.', icon: Boxes },
  { title: 'Purchase & Supplier Management', description: 'Supplier records, requests, approvals, purchase orders, receipts, and reporting.', useCase: 'For purchasing teams that need clear approval trails.', icon: Handshake },
  { title: 'Production Management', description: 'Production planning, bills of materials, work orders, material allocation, and reporting.', useCase: 'For manufacturers managing materials and output.', icon: Factory },
  { title: 'Quotation & Costing Management', description: 'Quotation creation, revisions, cost calculations, approvals, and customer quotations.', useCase: 'For sales teams preparing complex estimates.', icon: FileCheck2 },
  { title: 'Distribution Management', description: 'Distributor records, orders, dispatch planning, distribution operations, and delivery reporting.', useCase: 'For businesses coordinating dealer networks.', icon: PackageCheck },
  { title: 'Project Management', description: 'Tasks, milestones, ownership, deadlines, documents, and progress.', useCase: 'For teams delivering work across multiple stages.', icon: ClipboardList },
  { title: 'Customer Relationship Management', description: 'Customer records, leads, enquiries, pipelines, follow-ups, and communication history.', useCase: 'For service and sales teams managing relationships.', icon: UsersRound },
  { title: 'AI & Business Process Automation', description: 'Notifications, repetitive workflows, document processing, integrations, and approvals.', useCase: 'For businesses reducing manual handoffs.', icon: WandSparkles },
  { title: 'Data Analytics & Dashboards', description: 'Business reporting, performance indicators, operational analytics, and decision-support views.', useCase: 'For leaders who need timely operational visibility.', icon: ChartColumnIncreasing },
  { title: 'Website & Custom Web Applications', description: 'Corporate websites, e-commerce, booking systems, customer portals, and tailored web applications.', useCase: 'For businesses improving their digital experience.', icon: Globe2 },
  { title: 'Integrated ERP Systems', description: 'Connected procurement, inventory, production, sales, billing, access control, and reporting.', useCase: 'For teams replacing disconnected processes.', icon: BriefcaseBusiness },
]

export const logisticsCapabilities = ['Transport booking', 'Consignment management', 'Trip planning', 'Vehicle and driver allocation', 'Dispatch and delivery management', 'Freight billing', 'Trip expenses', 'Driver and vendor settlements', 'Receivables, payables, and profitability reporting']
export const logisticsIcon = Route
