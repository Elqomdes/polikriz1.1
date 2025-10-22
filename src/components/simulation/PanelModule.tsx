'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PanelConfig, SimulationScenario } from '@/types'

interface PanelModuleProps {
  onSaveScenario: (scenario: Omit<SimulationScenario, 'id' | 'createdAt' | 'updatedAt'>) => void
  onRunSimulation: (scenario: SimulationScenario) => void
  isRunning: boolean
}

export function PanelModule({ onSaveScenario, onRunSimulation, isRunning }: PanelModuleProps) {
  const [config, setConfig] = useState<PanelConfig>({
    model: 'fixed-effects',
    dependentVariable: 'GDP Growth',
    independentVariables: ['Inflation', 'Unemployment'],
    timeVariable: 'Year',
    groupVariable: 'Country',
    treatmentVariable: 'Policy Change',
    treatmentPeriod: [2020, 2022]
  })

  const [scenarioName, setScenarioName] = useState('')
  const [scenarioDescription, setScenarioDescription] = useState('')

  const handleSave = () => {
    if (!scenarioName.trim()) return

    onSaveScenario({
      name: scenarioName,
      description: scenarioDescription,
      type: 'panel',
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
      type: 'panel',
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
          <CardTitle>Panel Analizi Simülasyonu</CardTitle>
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
                placeholder="Örn: Politik Değişim Etkisi"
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

          {/* Model Configuration */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Model Konfigürasyonu</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Model Türü
                </label>
                <Select 
                  value={config.model} 
                  onValueChange={(value: any) => setConfig(prev => ({ ...prev, model: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fixed-effects">Fixed Effects</SelectItem>
                    <SelectItem value="random-effects">Random Effects</SelectItem>
                    <SelectItem value="mixed-effects">Mixed Effects</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bağımlı Değişken
                </label>
                <input
                  type="text"
                  value={config.dependentVariable}
                  onChange={(e) => setConfig(prev => ({ ...prev, dependentVariable: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Zaman Değişkeni
                </label>
                <input
                  type="text"
                  value={config.timeVariable}
                  onChange={(e) => setConfig(prev => ({ ...prev, timeVariable: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Grup Değişkeni
                </label>
                <input
                  type="text"
                  value={config.groupVariable}
                  onChange={(e) => setConfig(prev => ({ ...prev, groupVariable: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Variables */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Bağımsız Değişkenler</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {config.independentVariables.map((variable, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={variable}
                    onChange={(e) => {
                      const newVariables = [...config.independentVariables]
                      newVariables[index] = e.target.value
                      setConfig(prev => ({ ...prev, independentVariables: newVariables }))
                    }}
                    className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                  <button
                    onClick={() => {
                      const newVariables = config.independentVariables.filter((_, i) => i !== index)
                      setConfig(prev => ({ ...prev, independentVariables: newVariables }))
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                onClick={() => {
                  setConfig(prev => ({ 
                    ...prev, 
                    independentVariables: [...prev.independentVariables, 'Yeni Değişken'] 
                  }))
                }}
                className="px-3 py-1 border border-dashed border-gray-300 rounded text-sm text-gray-500 hover:border-gray-400"
              >
                + Ekle
              </button>
            </div>
          </div>

          {/* Treatment Configuration */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Müdahale Analizi</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Müdahale Değişkeni
                </label>
                <input
                  type="text"
                  value={config.treatmentVariable}
                  onChange={(e) => setConfig(prev => ({ ...prev, treatmentVariable: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Müdahale Dönemi
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={config.treatmentPeriod[0]}
                    onChange={(e) => setConfig(prev => ({ 
                      ...prev, 
                      treatmentPeriod: [Number(e.target.value), prev.treatmentPeriod[1]] 
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Başlangıç"
                  />
                  <input
                    type="number"
                    value={config.treatmentPeriod[1]}
                    onChange={(e) => setConfig(prev => ({ 
                      ...prev, 
                      treatmentPeriod: [prev.treatmentPeriod[0], Number(e.target.value)] 
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Bitiş"
                  />
                </div>
              </div>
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

