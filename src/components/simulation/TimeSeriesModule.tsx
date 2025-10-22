'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TimeSeriesConfig, SimulationScenario } from '@/types'

interface TimeSeriesModuleProps {
  onSaveScenario: (scenario: Omit<SimulationScenario, 'id' | 'createdAt' | 'updatedAt'>) => void
  onRunSimulation: (scenario: SimulationScenario) => void
  isRunning: boolean
}

export function TimeSeriesModule({ onSaveScenario, onRunSimulation, isRunning }: TimeSeriesModuleProps) {
  const [config, setConfig] = useState<TimeSeriesConfig>({
    model: 'ARIMA',
    variables: ['GDP', 'Inflation'],
    lags: 2,
    shockType: 'impulse',
    shockMagnitude: 1,
    horizon: 20
  })

  const [scenarioName, setScenarioName] = useState('')
  const [scenarioDescription, setScenarioDescription] = useState('')

  const handleSave = () => {
    if (!scenarioName.trim()) return

    onSaveScenario({
      name: scenarioName,
      description: scenarioDescription,
      type: 'time-series',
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
      type: 'time-series',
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
          <CardTitle>Zaman Serisi Simülasyonu</CardTitle>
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
                placeholder="Örn: ARIMA Şok Analizi"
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
                    <SelectItem value="ARIMA">ARIMA</SelectItem>
                    <SelectItem value="VAR">VAR</SelectItem>
                    <SelectItem value="VECM">VECM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gecikme Sayısı: {config.lags}
                </label>
                <Slider
                  value={[config.lags]}
                  onValueChange={([value]) => setConfig(prev => ({ ...prev, lags: value }))}
                  min={1}
                  max={10}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Şok Türü
                </label>
                <Select 
                  value={config.shockType} 
                  onValueChange={(value: any) => setConfig(prev => ({ ...prev, shockType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="impulse">Impulse</SelectItem>
                    <SelectItem value="step">Step</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Şok Büyüklüğü: {config.shockMagnitude}
                </label>
                <Slider
                  value={[config.shockMagnitude]}
                  onValueChange={([value]) => setConfig(prev => ({ ...prev, shockMagnitude: value }))}
                  min={0.1}
                  max={5}
                  step={0.1}
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tahmin Ufku: {config.horizon} dönem
              </label>
              <Slider
                value={[config.horizon]}
                onValueChange={([value]) => setConfig(prev => ({ ...prev, horizon: value }))}
                min={5}
                max={50}
                step={1}
                className="w-full"
              />
            </div>
          </div>

          {/* Variables */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Değişkenler</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {config.variables.map((variable, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={variable}
                    onChange={(e) => {
                      const newVariables = [...config.variables]
                      newVariables[index] = e.target.value
                      setConfig(prev => ({ ...prev, variables: newVariables }))
                    }}
                    className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                  <button
                    onClick={() => {
                      const newVariables = config.variables.filter((_, i) => i !== index)
                      setConfig(prev => ({ ...prev, variables: newVariables }))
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
                    variables: [...prev.variables, 'Yeni Değişken'] 
                  }))
                }}
                className="px-3 py-1 border border-dashed border-gray-300 rounded text-sm text-gray-500 hover:border-gray-400"
              >
                + Ekle
              </button>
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

