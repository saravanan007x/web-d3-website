import type { LucideIcon } from 'lucide-react'
import { Blocks, ChartNoAxesCombined, CodeXml, Globe2, Network, Workflow } from 'lucide-react'

export type Service = { id: string; title: string; description: string; capabilities: string[]; icon: LucideIcon; number: string }

export const services: Service[] = [
  { id: 'custom-software', number: '01', icon: CodeXml, title: 'Custom Software Development', description: 'Custom web applications and business software designed around specific operational requirements.', capabilities: ['Business management software', 'Internal administrative systems', 'Customer and employee portals', 'Workflow applications', 'API development and integration'] },
  { id: 'erp', number: '02', icon: Network, title: 'ERP & Enterprise Solutions', description: 'Connected systems designed to centralize operations and improve visibility across departments.', capabilities: ['Inventory management', 'Procurement management', 'Production planning', 'Warehouse management', 'Billing and reporting', 'Role-based administration'] },
  { id: 'web', number: '03', icon: Globe2, title: 'Website & E-Commerce Development', description: 'Responsive digital experiences that communicate business value and support customer enquiries.', capabilities: ['Corporate websites', 'E-commerce platforms', 'Product catalogue websites', 'Business landing pages', 'Booking platforms', 'Website redesign'] },
  { id: 'automation', number: '04', icon: Workflow, title: 'AI & Business Automation', description: 'Thoughtful workflows and automation designed to reduce repetitive administrative tasks.', capabilities: ['Workflow automation', 'Document processing', 'Email and notification automation', 'AI-assisted business tools', 'System integration', 'Approval workflows'] },
  { id: 'analytics', number: '05', icon: ChartNoAxesCombined, title: 'Data Analytics & Business Intelligence', description: 'Transform business data into clear, useful information for management decisions.', capabilities: ['Management dashboards', 'Sales analytics', 'Inventory analytics', 'Operational reporting', 'KPI monitoring', 'Custom reports and visualization'] },
  { id: 'crm', number: '06', icon: Blocks, title: 'CRM & Customer Management', description: 'Systems designed to manage enquiries, customers, follow-ups, bookings, and sales opportunities.', capabilities: ['Lead management', 'Customer records', 'Sales pipelines', 'Booking management', 'Membership management', 'Renewal tracking'] },
]
