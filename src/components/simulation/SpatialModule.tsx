'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SpatialConfig, SimulationScenario } from '@/types'

interface SpatialModuleProps {
  onSaveScenario: (scenario: Omit<SimulationScenario, 'id' | 'createdAt' | 'updatedAt'>) => void
  onRunSimulation: (scenario: SimulationScenario) => void
  isRunning: boolean
}

export function SpatialModule({ onSaveScenario, onRunSimulation, isRunning }: SpatialModuleProps) {
  const [config, setConfig] = useState<SpatialConfig>({
    adjacencyMatrix: {
      'Region 1': { 'Region 2': 1, 'Region 3': 0.5 },
      'Region 2': { 'Region 1': 1, 'Region 3': 1 },
      'Region 3': { 'Region 1': 0.5, 'Region 2': 1 }
    },
    spatialLags: 1,
    spatialWeights: 'binary',
    spilloverEffects: true,
    clusteringAnalysis: true
  })

  const [scenarioName, setScenarioName] = useState('')
  const [scenarioDescription, setScenarioDescription] = useState('')

  const handleSave = () => {
    if (!scenarioName.trim()) return

    onSaveScenario({
      name: scenarioName,
      description: scenarioDescription,
      type: 'spatial',
      parameters: config,
      status: 'draft'
    })

    setScenarioName('')
    setScenarioDescription('')
  }

  const handleRun = () => {
    if (!scenarioName.trim()) return

    const scenario: SimulationScenario = {
      id: `temp_${Date.now()}`,
      name: scenarioName,
      description: scenarioDescription,
      type: 'spatial',
      parameters: config,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    onRunSimulation(scenario)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Mekânsal Analiz Simülasyonu</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Scenario Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Senaryo Adı
              </label>
              <input
                type="text"
                value={scenarioName}
                onChange={(e) => setScenarioName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Örn: Bölgesel Spillover Analizi"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Açıklama
              </label>
              <input
                type="text"
                value={scenarioDescription}
                onChange={(e) => setScenarioDescription(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Senaryo açıklaması"
              />
            </div>
          </div>

          {/* Spatial Configuration */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Mekânsal Konfigürasyon</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mekânsal Ağırlık Türü
                </label>
                <Select 
                  value={config.spatialWeights} 
                  onValueChange={(value: any) => setConfig(prev => ({ ...prev, spatialWeights: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="binary">Binary</SelectItem>
                    <SelectItem value="distance">Distance</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mekânsal Gecikme: {config.spatialLags}
                </label>
                <Slider
                  value={[config.spatialLags]}
                  onValueChange={([value]) => setConfig(prev => ({ ...prev, spatialLags: value }))}
                  min={1}
                  max={5}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="spillover"
                  checked={config.spilloverEffects}
                  onChange={(e) => setConfig(prev => ({ ...prev, spilloverEffects: e.target.checked }))}
                  className="rounded"
                />
                <label htmlFor="spillover" className="text-sm font-medium text-gray-700">
                  Spillover Etkileri
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="clustering"
                  checked={config.clusteringAnalysis}
                  onChange={(e) => setConfig(prev => ({ ...prev, clusteringAnalysis: e.target.checked }))}
                  className="rounded"
                />
                <label htmlFor="clustering" className="text-sm font-medium text-gray-700">
                  Kümeleme Analizi
                </label>
              </div>
            </div>
          </div>

          {/* Adjacency Matrix */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Komşuluk Matrisi</h3>
            
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left">Bölge</th>
                    {Object.keys(config.adjacencyMatrix).map(region => (
                      <th key={region} className="border border-gray-300 px-4 py-2 text-center">
                        {region}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(config.adjacencyMatrix).map(([region, connections]) => (
                    <tr key={region}>
                      <td className="border border-gray-300 px-4 py-2 font-medium">{region}</td>
                      {Object.entries(connections).map(([connectedRegion, weight]) => (
                        <td key={connectedRegion} className="border border-gray-300 px-4 py-2">
                          <input
                            type="number"
                            value={weight}
                            onChange={(e) => {
                              const newMatrix = { ...config.adjacencyMatrix }
                              newMatrix[region] = {
                                ...newMatrix[region],
                                [connectedRegion]: Number(e.target.value)
                              }
                              setConfig(prev => ({ ...prev, adjacencyMatrix: newMatrix }))
                            }}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm text-center"
                            min="0"
                            max="1"
                            step="0.1"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-4">
            <Button onClick={handleSave} disabled={!scenarioName.trim()}>
              Senaryoyu Kaydet
            </Button>
            <Button 
              onClick={handleRun} 
              disabled={!scenarioName.trim() || isRunning}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isRunning ? 'Çalıştırılıyor...' : 'Simülasyonu Çalıştır'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

