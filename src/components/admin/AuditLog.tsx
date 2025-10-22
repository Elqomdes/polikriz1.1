'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, Download, Filter } from 'lucide-react'

interface AuditEntry {
  id: string
  timestamp: string
  user: string
  action: string
  resource: string
  details: string
  ipAddress: string
  userAgent: string
  status: 'success' | 'error' | 'warning'
}

export function AuditLog() {
  const [auditEntries] = useState<AuditEntry[]>([
    {
      id: '1',
      timestamp: '2024-01-20T10:30:00Z',
      user: 'admin@polikriz.com',
      action: 'LOGIN',
      resource: 'Authentication',
      details: 'Successful login from 192.168.1.100',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      status: 'success'
    },
    {
      id: '2',
      timestamp: '2024-01-20T10:25:00Z',
      user: 'analyst@polikriz.com',
      action: 'DATA_EXPORT',
      resource: 'Export',
      details: 'Exported GDP data for Turkey (2020-2024)',
      ipAddress: '192.168.1.101',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      status: 'success'
    },
    {
      id: '3',
      timestamp: '2024-01-20T10:20:00Z',
      user: 'admin@polikriz.com',
      action: 'USER_CREATE',
      resource: 'User Management',
      details: 'Created new user: viewer@polikriz.com',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      status: 'success'
    },
    {
      id: '4',
      timestamp: '2024-01-20T10:15:00Z',
      user: 'analyst@polikriz.com',
      action: 'SIMULATION_RUN',
      resource: 'Simulation',
      details: 'Ran Game Theory simulation: Nash Equilibrium Analysis',
      ipAddress: '192.168.1.101',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      status: 'success'
    },
    {
      id: '5',
      timestamp: '2024-01-20T10:10:00Z',
      user: 'viewer@polikriz.com',
      action: 'DATA_ACCESS',
      resource: 'Data',
      details: 'Accessed time series data for multiple countries',
      ipAddress: '192.168.1.102',
      userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
      status: 'success'
    },
    {
      id: '6',
      timestamp: '2024-01-20T10:05:00Z',
      user: 'admin@polikriz.com',
      action: 'DATA_UPLOAD',
      resource: 'Data Management',
      details: 'Uploaded new dataset: economic_indicators_2024.csv',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      status: 'success'
    },
    {
      id: '7',
      timestamp: '2024-01-20T10:00:00Z',
      user: 'analyst@polikriz.com',
      action: 'LOGIN_FAILED',
      resource: 'Authentication',
      details: 'Failed login attempt with invalid password',
      ipAddress: '192.168.1.101',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      status: 'error'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [actionFilter, setActionFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [userFilter, setUserFilter] = useState('all')

  const filteredEntries = auditEntries.filter(entry => {
    const matchesSearch = 
      entry.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.details.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesAction = actionFilter === 'all' || entry.action === actionFilter
    const matchesStatus = statusFilter === 'all' || entry.status === statusFilter
    const matchesUser = userFilter === 'all' || entry.user === userFilter

    return matchesSearch && matchesAction && matchesStatus && matchesUser
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-600 bg-green-100'
      case 'error': return 'text-red-600 bg-red-100'
      case 'warning': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'success': return 'Başarılı'
      case 'error': return 'Hata'
      case 'warning': return 'Uyarı'
      default: return status
    }
  }

  const getActionLabel = (action: string) => {
    switch (action) {
      case 'LOGIN': return 'Giriş'
      case 'LOGOUT': return 'Çıkış'
      case 'DATA_EXPORT': return 'Veri Dışa Aktarma'
      case 'DATA_UPLOAD': return 'Veri Yükleme'
      case 'USER_CREATE': return 'Kullanıcı Oluşturma'
      case 'USER_UPDATE': return 'Kullanıcı Güncelleme'
      case 'SIMULATION_RUN': return 'Simülasyon Çalıştırma'
      case 'DATA_ACCESS': return 'Veri Erişimi'
      case 'LOGIN_FAILED': return 'Başarısız Giriş'
      default: return action
    }
  }

  const uniqueUsers = [...new Set(auditEntries.map(entry => entry.user))]
  const uniqueActions = [...new Set(auditEntries.map(entry => entry.action))]

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64"
                />
              </div>

              <Select value={actionFilter} onValueChange={setActionFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Eylem Seç" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Eylemler</SelectItem>
                  {uniqueActions.map(action => (
                    <SelectItem key={action} value={action}>
                      {getActionLabel(action)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Durum Seç" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Durumlar</SelectItem>
                  <SelectItem value="success">Başarılı</SelectItem>
                  <SelectItem value="error">Hata</SelectItem>
                  <SelectItem value="warning">Uyarı</SelectItem>
                </SelectContent>
              </Select>

              <Select value={userFilter} onValueChange={setUserFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Kullanıcı Seç" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Kullanıcılar</SelectItem>
                  {uniqueUsers.map(user => (
                    <SelectItem key={user} value={user}>{user}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex space-x-2">
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filtrele
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Dışa Aktar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Log Entries */}
      <Card>
        <CardHeader>
          <CardTitle>Denetim Günlüğü ({filteredEntries.length} kayıt)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredEntries.map(entry => (
              <div key={entry.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <h3 className="font-medium text-gray-900">
                      {getActionLabel(entry.action)}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(entry.status)}`}>
                      {getStatusLabel(entry.status)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date(entry.timestamp).toLocaleString('tr-TR')}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-2">
                  <div>
                    <span className="font-medium">Kullanıcı:</span>
                    <span className="ml-2">{entry.user}</span>
                  </div>
                  <div>
                    <span className="font-medium">Kaynak:</span>
                    <span className="ml-2">{entry.resource}</span>
                  </div>
                  <div>
                    <span className="font-medium">IP Adresi:</span>
                    <span className="ml-2">{entry.ipAddress}</span>
                  </div>
                  <div>
                    <span className="font-medium">Tarayıcı:</span>
                    <span className="ml-2 truncate max-w-xs">
                      {entry.userAgent.split(' ')[0]}
                    </span>
                  </div>
                </div>

                <div className="text-sm text-gray-700">
                  <span className="font-medium">Detaylar:</span>
                  <span className="ml-2">{entry.details}</span>
                </div>
              </div>
            ))}
          </div>

          {filteredEntries.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              Filtrelere uygun kayıt bulunamadı
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex justify-center">
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" disabled>
            Önceki
          </Button>
          <Button variant="outline" size="sm" className="bg-blue-600 text-white">
            1
          </Button>
          <Button variant="outline" size="sm">
            2
          </Button>
          <Button variant="outline" size="sm">
            3
          </Button>
          <Button variant="outline" size="sm">
            Sonraki
          </Button>
        </div>
      </div>
    </div>
  )
}

