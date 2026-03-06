'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { 
  LayoutDashboard, 
  Users, 
  AppWindow, 
  Shield, 
  Clock, 
  FileText, 
  Settings,
  Building2
} from 'lucide-react'
import Image from 'next/image'

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

const menuItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Users',
    href: '/dashboard/users',
    icon: Users,
  },
  {
    title: 'Applications',
    href: '/dashboard/applications',
    icon: AppWindow,
  },
  {
    title: 'Roles',
    href: '/dashboard/roles',
    icon: Shield,
  },
  {
    title: 'Companies',
    href: '/dashboard/organizations',
    icon: Building2,
  },
  {
    title: 'Sessions',
    href: '/dashboard/sessions',
    icon: Clock,
  },
  {
    title: 'Audit Logs',
    href: '/dashboard/audit-logs',
    icon: FileText,
  },
  {
    title: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
  },
]

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={cn('pb-12 border-r bg-card', className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="flex items-center space-x-3 px-4 mb-6">
            <div className="bg-gradient-to-br from-slate-900 to-slate-700 p-2 rounded-lg shadow-md">
              <Image
                src="/port-all-logo.png"
                alt="Port-All Logo"
                width={40}
                height={40}
              />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">Port-All SSO</h2>
              <p className="text-xs text-muted-foreground">Management System</p>
            </div>
          </div>
          <Separator className="my-4" />
          <ScrollArea className="h-[calc(100vh-180px)]">
            <div className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent',
                      isActive 
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.title}
                  </Link>
                )
              })}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}
