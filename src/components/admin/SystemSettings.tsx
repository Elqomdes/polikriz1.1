'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Save, RefreshCw } from 'lucide-react'

export function SystemSettings() {
  const [settings, setSettings] = useState({
    dataVersion: '1.2.3',
    lastDataUpdate: '2024-01-20T10:30:00Z',
    systemStatus: 'operational',
    cacheEnabled: true,
    cacheTTL: 3600,
    cacheMaxSize: 1000,
    exportFormats: ['csv', 'json', 'pdf'],
    maxFileSize: 50,
    retentionDays: 90,
    language: 'tr',
    theme: 'light'
  })

  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate save
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  const handleRefreshCache = async () => {
    // Simulate cache refresh
    await new Promise(resolve => setTimeout(resolve, 500))
  }

  return (
    <div className="space-y-6">
      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>Sistem Durumu</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">Operasyonel</div>
              <div className="text-sm text-gray-600">Sistem Durumu</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{settings.dataVersion}</div>
              <div className="text-sm text-gray-600">Veri Versiyonu</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {new Date(settings.lastDataUpdate).toLocaleDateString('tr-TR')}
              </div>
              <div className="text-sm text-gray-600">Son Güncelleme</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cache Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Önbellek Ayarları</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Önbellek Etkin</h3>
              <p className="text-sm text-gray-600">Sistem performansını artırmak için önbellek kullan</p>
            </div>
            <input
              type="checkbox"
              checked={settings.cacheEnabled}
              onChange={(e) => setSettings(prev => ({ ...prev, cacheEnabled: e.target.checked }))}
              className="rounded"
            />
          </div>

          {settings.cacheEnabled && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Önbellek Süresi: {settings.cacheTTL} saniye
                </label>
                <Slider
                  value={[settings.cacheTTL]}
                  onValueChange={([value]) => setSettings(prev => ({ ...prev, cacheTTL: value }))}
                  min={300}
                  max={7200}
                  step={300}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maksimum Önbellek Boyutu: {settings.cacheMaxSize} MB
                </label>
                <Slider
                  value={[settings.cacheMaxSize]}
                  onValueChange={([value]) => setSettings(prev => ({ ...prev, cacheMaxSize: value }))}
                  min={100}
                  max={5000}
                  step={100}
                  className="w-full"
                />
              </div>

              <Button variant="outline" onClick={handleRefreshCache}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Önbelleği Yenile
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {/* Export Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Dışa Aktarma Ayarları</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Desteklenen Formatlar
            </label>
            <div className="flex flex-wrap gap-2">
              {['csv', 'json', 'pdf', 'xlsx', 'png', 'svg'].map(format => (
                <label key={format} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={settings.exportFormats.includes(format)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSettings(prev => ({
                          ...prev,
                          exportFormats: [...prev.exportFormats, format]
                        }))
                      } else {
                        setSettings(prev => ({
                          ...prev,
                          exportFormats: prev.exportFormats.filter(f => f !== format)
                        }))
                      }
                    }}
                    className="rounded"
                  />
                  <span className="text-sm">{format.toUpperCase()}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Maksimum Dosya Boyutu: {settings.maxFileSize} MB
            </label>
            <Slider
              value={[settings.maxFileSize]}
              onValueChange={([value]) => setSettings(prev => ({ ...prev, maxFileSize: value }))}
              min={10}
              max={200}
              step={10}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Veri Saklama Süresi: {settings.retentionDays} gün
            </label>
            <Slider
              value={[settings.retentionDays]}
              onValueChange={([value]) => setSettings(prev => ({ ...prev, retentionDays: value }))}
              min={30}
              max={365}
              step={30}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      {/* Interface Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Arayüz Ayarları</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dil
              </label>
              <Select 
                value={settings.language} 
                onValueChange={(value) => setSettings(prev => ({ ...prev, language: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tr">Türkçe</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tema
              </label>
              <Select 
                value={settings.theme} 
                onValueChange={(value) => setSettings(prev => ({ ...prev, theme: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Açık</SelectItem>
                  <SelectItem value="dark">Koyu</SelectItem>
                  <SelectItem value="auto">Otomatik</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Güvenlik Ayarları</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Oturum Süresi (dakika)
              </label>
              <input
                type="number"
                defaultValue={60}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="15"
                max="480"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maksimum Başarısız Giriş
              </label>
              <input
                type="number"
                defaultValue={5}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="3"
                max="10"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input type="checkbox" id="twoFactor" className="rounded" />
            <label htmlFor="twoFactor" className="text-sm font-medium text-gray-700">
              İki faktörlü kimlik doğrulama zorunlu
            </label>
          </div>

          <div className="flex items-center space-x-2">
            <input type="checkbox" id="httpsOnly" className="rounded" defaultChecked />
            <label htmlFor="httpsOnly" className="text-sm font-medium text-gray-700">
              Sadece HTTPS bağlantılarına izin ver
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button 
          onClick={handleSave} 
          disabled={isSaving}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {isSaving ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Kaydediliyor...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Ayarları Kaydet
            </>
          )}
        </Button>
      </div>
    </div>
  )
}

