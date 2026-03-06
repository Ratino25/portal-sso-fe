'use client'

import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

export default function SessionsPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Active Sessions</h1>
        <p className="text-muted-foreground mt-2">
          Monitor and manage active user sessions
        </p>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search sessions..."
            className="pl-10"
          />
        </div>
      </div>

      <div className="rounded-xl border bg-card text-card-foreground shadow">
        <div className="p-6">
          <p className="text-muted-foreground text-center py-12">
            Session monitoring interface will be implemented here
          </p>
        </div>
      </div>
    </div>
  )
}
