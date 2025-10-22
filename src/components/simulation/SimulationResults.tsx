'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { SimulationScenario } from '@/types'
import { X, Download, Share2 } from 'lucide-react'

interface SimulationResultsProps {
  scenario: SimulationScenario
  onClose: () => void
}

export function SimulationResults({ scenario, onClose }: SimulationResultsProps) {
  const [activeTab, setActiveTab] = useState('overview')

  if (!scenario.results) {
    return null
  }

  const { results } = scenario

  const handleExport = () => {
    const dataStr = JSON.stringify(results.data, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${scenario.name}_results.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleShare = () => {
    const permalink = `${window.location.origin}?scenario=${scenario.id}`
    navigator.clipboard.writeText(permalink)
    alert('Simülasyon bağlantısı panoya kopyalandı!')
  }

  const renderChart = () => {
    if (!results.data || results.data.length === 0) return null

    switch (scenario.type) {
      case 'game-theory':
        return (
          <div className="space-y-4">
            <BarChart width={800} height={400} data={results.data.slice(0, 20)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="iteration" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="payoff1" fill="#8884d8" name="Player 1 Payoff" />
              <Bar dataKey="payoff2" fill="#82ca9d" name="Player 2 Payoff" />
            </BarChart>
          </div>
        )

      case 'time-series':
        return (
          <div className="space-y-4">
            <LineChart width={800} height={400} data={results.data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="period" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={2} name="Value" />
              <Line type="monotone" dataKey="shock" stroke="#ff7300" strokeWidth={2} name="Shock" />
            </LineChart>
          </div>
        )

      case 'panel':
        return (
          <div className="space-y-4">
            <BarChart width={800} height={400} data={results.data.slice(0, 20)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="id" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="outcome" fill="#8884d8" name="Outcome" />
            </BarChart>
          </div>
        )

      case 'spatial':
        return (
          <div className="space-y-4">
            <BarChart width={800} height={400} data={results.data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="region" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="spillover" fill="#8884d8" name="Spillover" />
              <Bar dataKey="clustering" fill="#82ca9d" name="Clustering" />
            </BarChart>
          </div>
        )

      default:
        return <div>Görselleştirme mevcut değil</div>
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div>
            <CardTitle className="text-xl">{scenario.name}</CardTitle>
            <p className="text-sm text-gray-600">{scenario.description}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="h-4 w-4 mr-2" />
              Paylaş
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Dışa Aktar
            </Button>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="overflow-y-auto max-h-[calc(90vh-120px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Genel Bakış</TabsTrigger>
              <TabsTrigger value="visualization">Görselleştirme</TabsTrigger>
              <TabsTrigger value="data">Veri</TabsTrigger>
              <TabsTrigger value="parameters">Parametreler</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium text-gray-900">Durum</h3>
                    <p className="text-2xl font-bold text-green-600 capitalize">{results.status}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium text-gray-900">İterasyon Sayısı</h3>
                    <p className="text-2xl font-bold text-blue-600">{results.metadata.iterations.toLocaleString()}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium text-gray-900">Süre</h3>
                    <p className="text-2xl font-bold text-purple-600">{results.metadata.duration}ms</p>
                  </CardContent>
                </Card>
              </div>

              {results.metadata.seed && (
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium text-gray-900 mb-2">Simülasyon Detayları</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Seed:</span>
                        <span className="ml-2 font-mono">{results.metadata.seed}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Veri Noktası:</span>
                        <span className="ml-2">{results.data.length}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Ortalama Süre:</span>
                        <span className="ml-2">{(results.metadata.duration / results.metadata.iterations).toFixed(2)}ms</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Tarih:</span>
                        <span className="ml-2">{new Date(scenario.updatedAt).toLocaleString('tr-TR')}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="visualization" className="space-y-4">
              <div className="flex justify-center">
                {renderChart()}
              </div>
            </TabsContent>

            <TabsContent value="data" className="space-y-4">
              <div className="max-h-96 overflow-auto">
                <table className="min-w-full border border-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      {results.data.length > 0 && Object.keys(results.data[0]).map((key, index) => (
                        <th key={index} className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">
                          {key}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {results.data.slice(0, 100).map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        {Object.values(row).map((value, cellIndex) => (
                          <td key={cellIndex} className="border border-gray-300 px-4 py-2 text-sm">
                            {typeof value === 'number' ? value.toFixed(2) : String(value)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {results.data.length > 100 && (
                  <p className="text-sm text-gray-600 mt-2">
                    İlk 100 satır gösteriliyor. Toplam {results.data.length} satır.
                  </p>
                )}
              </div>
            </TabsContent>

            <TabsContent value="parameters" className="space-y-4">
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-medium text-gray-900 mb-4">Simülasyon Parametreleri</h3>
                  <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm">
                    {JSON.stringify(scenario.parameters, null, 2)}
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

