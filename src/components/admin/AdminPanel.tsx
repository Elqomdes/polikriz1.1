'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { DataManagement } from './DataManagement'
import { IndicatorManagement } from './IndicatorManagement'
import { UserManagement } from './UserManagement'
import { SystemSettings } from './SystemSettings'
import { AuditLog } from './AuditLog'
import { Shield, Database, Users, Settings, FileText } from 'lucide-react'

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState('data')

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <Shield className="h-8 w-8 mr-3 text-blue-600" />
            Admin Paneli
          </h1>
          <p className="text-gray-600 mt-2">
            Sistem yönetimi ve veri kontrolü
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="data" className="flex items-center space-x-2">
              <Database className="h-4 w-4" />
              <span>Veri Yönetimi</span>
            </TabsTrigger>
            <TabsTrigger value="indicators" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Gösterge Yönetimi</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Kullanıcı Yönetimi</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <span>Sistem Ayarları</span>
            </TabsTrigger>
            <TabsTrigger value="audit" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Denetim Günlüğü</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="data" className="mt-6">
            <DataManagement />
          </TabsContent>

          <TabsContent value="indicators" className="mt-6">
            <IndicatorManagement />
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <UserManagement />
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <SystemSettings />
          </TabsContent>

          <TabsContent value="audit" className="mt-6">
            <AuditLog />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

