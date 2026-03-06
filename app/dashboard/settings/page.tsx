'use client'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Configure system-wide settings and preferences
        </p>
      </div>

      <Separator />

      <div className="space-y-6">
        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-2">General Settings</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Configure general system settings
            </p>
            <Button variant="outline">Configure</Button>
          </div>
        </div>

        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-2">Security Settings</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Manage security policies and configurations
            </p>
            <Button variant="outline">Configure</Button>
          </div>
        </div>

        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-2">Integration Settings</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Configure third-party integrations
            </p>
            <Button variant="outline">Configure</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
