'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Globe, Download, Share2, Settings, BarChart3, Map, TrendingUp } from 'lucide-react'

interface DashboardHeaderProps {
  selectedCountries: string[]
  selectedIndicators: string[]
  selectedYearRange: [number, number]
  onCountriesChange: (countries: string[]) => void
  onIndicatorsChange: (indicators: string[]) => void
  onYearRangeChange: (range: [number, number]) => void
  onExport: () => void
  onShare: () => void
}

export function DashboardHeader({
  selectedCountries,
  selectedIndicators,
  selectedYearRange,
  onCountriesChange,
  onIndicatorsChange,
  onYearRangeChange,
  onExport,
  onShare
}: DashboardHeaderProps) {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="flex flex-col space-y-4">
          {/* Main Title */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Globe className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Polikriz Analiz Platformu
                </h1>
                <p className="text-sm text-gray-600">
                  Çok boyutlu kriz göstergelerini analiz edin ve karşılaştırın
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={onShare}>
                <Share2 className="h-4 w-4 mr-2" />
                Paylaş
              </Button>
              <Button variant="outline" size="sm" onClick={onExport}>
                <Download className="h-4 w-4 mr-2" />
                Dışa Aktar
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Ayarlar
              </Button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview" className="flex items-center space-x-2">
                <BarChart3 className="h-4 w-4" />
                <span>Genel Bakış</span>
              </TabsTrigger>
              <TabsTrigger value="comparison" className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4" />
                <span>Karşılaştırma</span>
              </TabsTrigger>
              <TabsTrigger value="maps" className="flex items-center space-x-2">
                <Map className="h-4 w-4" />
                <span>Haritalar</span>
              </TabsTrigger>
              <TabsTrigger value="simulation" className="flex items-center space-x-2">
                <Settings className="h-4 w-4" />
                <span>Simülasyon</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Ülkeler</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Ülke seçin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Ülkeler</SelectItem>
                  <SelectItem value="tur">Türkiye</SelectItem>
                  <SelectItem value="usa">ABD</SelectItem>
                  <SelectItem value="deu">Almanya</SelectItem>
                  <SelectItem value="chn">Çin</SelectItem>
                  <SelectItem value="jpn">Japonya</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Göstergeler</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Gösterge seçin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Göstergeler</SelectItem>
                  <SelectItem value="economy">Ekonomi</SelectItem>
                  <SelectItem value="environment">Çevre</SelectItem>
                  <SelectItem value="health">Sağlık</SelectItem>
                  <SelectItem value="demographics">Demografi</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Yıl Aralığı</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="2020-2024" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2020-2024">2020-2024</SelectItem>
                  <SelectItem value="2015-2024">2015-2024</SelectItem>
                  <SelectItem value="2010-2024">2010-2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

