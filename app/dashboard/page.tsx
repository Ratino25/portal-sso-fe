'use client'

import { 
  Users, 
  AppWindow, 
  Shield, 
  Clock, 
  FileText, 
  Settings,
  Building2,
  TrendingUp
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const stats = [
  {
    title: 'Total Users',
    value: '1,234',
    change: '+12.5%',
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Applications',
    value: '45',
    change: '+5.2%',
    icon: AppWindow,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'Active Sessions',
    value: '892',
    change: '+8.1%',
    icon: Clock,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
  },
  {
    title: 'Companies',
    value: '23',
    change: '+2.4%',
    icon: Building2,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
]

const menuCards = [
  {
    title: 'Users',
    description: 'Manage users and permissions',
    href: '/dashboard/users',
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Applications',
    description: 'Configure applications',
    href: '/dashboard/applications',
    icon: AppWindow,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'Roles',
    description: 'Manage roles and access',
    href: '/dashboard/roles',
    icon: Shield,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: 'Companies',
    description: 'Manage companies',
    href: '/dashboard/organizations',
    icon: Building2,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    title: 'Sessions',
    description: 'Monitor active sessions',
    href: '/dashboard/sessions',
    icon: Clock,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
  },
  {
    title: 'Audit Logs',
    description: 'View system audit logs',
    href: '/dashboard/audit-logs',
    icon: FileText,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
]

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome to Port-All SSO Management System
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.title}
              className="rounded-xl border bg-card text-card-foreground shadow"
            >
              <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="tracking-tight text-sm font-medium">
                  {stat.title}
                </div>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </div>
              <div className="p-6 pt-0">
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
                  {stat.change} from last month
                </p>
              </div>
            </div>
          )
        })}
      </div>

      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Quick Access</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {menuCards.map((card) => {
            const Icon = card.icon
            return (
              <Link key={card.href} href={card.href}>
                <div className="group rounded-xl border bg-card text-card-foreground shadow hover:shadow-lg transition-all cursor-pointer h-full">
                  <div className="p-6">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg ${card.bgColor} group-hover:scale-110 transition-transform`}>
                        <Icon className={`h-6 w-6 ${card.color}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{card.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="rounded-xl border bg-card text-card-foreground shadow">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">System Settings</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Configure system-wide settings and preferences
              </p>
            </div>
            <Link href="/dashboard/settings">
              <Button variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Open Settings
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
