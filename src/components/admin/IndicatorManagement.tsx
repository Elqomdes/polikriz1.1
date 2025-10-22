'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Edit, Trash2, Eye } from 'lucide-react'
import { Indicator } from '@/types'

export function IndicatorManagement() {
  const [indicators, setIndicators] = useState<Indicator[]>([
    {
      id: 'gdp_growth',
      name: 'GDP Growth Rate',
      description: 'Annual percentage change in gross domestic product',
      unit: '%',
      category: 'Economy',
      source: 'World Bank',
      dataQuality: 'high',
      scope: ['global'],
      lastUpdated: '2024-01-15',
      version: '1.0'
    },
    {
      id: 'inflation',
      name: 'Inflation Rate',
      description: 'Annual percentage change in consumer price index',
      unit: '%',
      category: 'Economy',
      source: 'IMF',
      dataQuality: 'high',
      scope: ['global'],
      lastUpdated: '2024-01-10',
      version: '1.0'
    }
  ])

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedQuality, setSelectedQuality] = useState('all')

  const filteredIndicators = indicators.filter(indicator => {
    const categoryMatch = selectedCategory === 'all' || indicator.category === selectedCategory
    const qualityMatch = selectedQuality === 'all' || indicator.dataQuality === selectedQuality
    return categoryMatch && qualityMatch
  })

  const categories = [...new Set(indicators.map(i => i.category))]
  const qualityLevels = ['high', 'medium', 'low']

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'high': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Filters and Actions */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex space-x-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Kategori Seç" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Kategoriler</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedQuality} onValueChange={setSelectedQuality}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Kalite Seviyesi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tüm Kaliteler</SelectItem>
                  {qualityLevels.map(quality => (
                    <SelectItem key={quality} value={quality}>
                      {quality === 'high' ? 'Yüksek' : quality === 'medium' ? 'Orta' : 'Düşük'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Yeni Gösterge
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Indicators List */}
      <div className="space-y-4">
        {filteredIndicators.map(indicator => (
          <Card key={indicator.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-medium text-gray-900">
                      {indicator.name}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getQualityColor(indicator.dataQuality)}`}>
                      {indicator.dataQuality === 'high' ? 'Yüksek' : 
                       indicator.dataQuality === 'medium' ? 'Orta' : 'Düşük'}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-3">{indicator.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Kategori:</span>
                      <span className="ml-2 font-medium">{indicator.category}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Birim:</span>
                      <span className="ml-2 font-medium">{indicator.unit}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Kaynak:</span>
                      <span className="ml-2 font-medium">{indicator.source}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Versiyon:</span>
                      <span className="ml-2 font-medium">{indicator.version}</span>
                    </div>
                  </div>
                  
                  <div className="mt-3 text-xs text-gray-500">
                    Son güncelleme: {new Date(indicator.lastUpdated).toLocaleDateString('tr-TR')}
                  </div>
                </div>

                <div className="flex space-x-2 ml-4">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add New Indicator Form */}
      <Card>
        <CardHeader>
          <CardTitle>Yeni Gösterge Ekle</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gösterge Adı
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Örn: GDP Growth Rate"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kategori
              </label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Kategori seçin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="economy">Ekonomi</SelectItem>
                  <SelectItem value="environment">Çevre</SelectItem>
                  <SelectItem value="health">Sağlık</SelectItem>
                  <SelectItem value="demographics">Demografi</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Açıklama
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Gösterge açıklaması"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Birim
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Örn: %"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kaynak
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Örn: World Bank"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Veri Kalitesi
              </label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Kalite seviyesi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">Yüksek</SelectItem>
                  <SelectItem value="medium">Orta</SelectItem>
                  <SelectItem value="low">Düşük</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline">İptal</Button>
            <Button className="bg-blue-600 hover:bg-blue-700">Kaydet</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

