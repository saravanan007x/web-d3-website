import type { LucideIcon } from 'lucide-react'
import { BriefcaseBusiness, Building2, CakeSlice, Factory, GraduationCap, Hammer, Package, ShoppingBag, Truck, Utensils, Warehouse, Wrench } from 'lucide-react'

export type Industry = { title: string; description: string; icon: LucideIcon }
export const industries: Industry[] = [
  { title: 'Manufacturing', description: 'Production plans, bills of materials, work orders, and stock visibility.', icon: Factory },
  { title: 'Food Processing & FMCG', description: 'Batch records, inventory, procurement, and distribution workflows.', icon: Package },
  { title: 'Road Transport & Logistics', description: 'Bookings, trips, dispatch, settlements, and freight reporting.', icon: Truck },
  { title: 'Warehousing & Distribution', description: 'Warehouse movement, stock allocation, orders, and delivery coordination.', icon: Warehouse },
  { title: 'Engineering & Industrial Equipment', description: 'Equipment records, quotations, service history, and maintenance.', icon: Hammer },
  { title: 'Field Service & Maintenance', description: 'Technician scheduling, service requests, and maintenance contracts.', icon: Wrench },
  { title: 'Retail & E-Commerce', description: 'Product catalogues, online ordering, customer journeys, and sales data.', icon: ShoppingBag },
  { title: 'Sports & Recreation', description: 'Booking, membership, renewals, and operational dashboards.', icon: Building2 },
  { title: 'Restaurants, Bakeries & Food', description: 'Ordering, bookings, product catalogues, and back-office workflows.', icon: Utensils },
  { title: 'Professional Services', description: 'Leads, projects, approvals, documents, and client communication.', icon: BriefcaseBusiness },
  { title: 'Education & Training', description: 'Course bookings, enrolment, schedules, and learner administration.', icon: GraduationCap },
  { title: 'Startups & Growing SMEs', description: 'Flexible digital foundations built around evolving processes.', icon: CakeSlice },
]
