'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { GameTheoryConfig, SimulationScenario } from '@/types'

interface GameTheoryModuleProps {
  onSaveScenario: (scenario: Omit<SimulationScenario, 'id' | 'createdAt' | 'updatedAt'>) => void
  onRunSimulation: (scenario: SimulationScenario) => void
  isRunning: boolean
}

export function GameTheoryModule({ onSaveScenario, onRunSimulation, isRunning }: GameTheoryModuleProps) {
  const [config, setConfig] = useState<GameTheoryConfig>({
    players: ['Player 1', 'Player 2'],
    strategies: {
      'Player 1': ['Strategy A', 'Strategy B'],
      'Player 2': ['Strategy A', 'Strategy B']
    },
    payoffs: {
      'Player 1': {
        'Strategy A': 10,
        'Strategy B': 5
      },
      'Player 2': {
        'Strategy A': 8,
        'Strategy B': 12
      }
    },
    gameType: 'normal-form',
    iterations: 1000,
    discountFactor: 0.9
  })

  const [scenarioName, setScenarioName] = useState('')
  const [scenarioDescription, setScenarioDescription] = useState('')

  const handleSave = () => {
    if (!scenarioName.trim()) return

    onSaveScenario({
      name: scenarioName,
      description: scenarioDescription,
      type: 'game-theory',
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
      type: 'game-theory',
      parameters: config,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    onRunSimulation(scenario)
  }

  const updatePayoff = (player: string, strategy: string, value: number) => {
    setConfig(prev => ({
      ...prev,
      payoffs: {
        ...prev.payoffs,
        [player]: {
          ...prev.payoffs[player],
          [strategy]: value
        }
      }
    }))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Oyun Teorisi Simülasyonu</CardTitle>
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
                placeholder="Örn: Nash Dengesi Analizi"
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

          {/* Game Configuration */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Oyun Konfigürasyonu</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Oyun Türü
                </label>
                <Select 
                  value={config.gameType} 
                  onValueChange={(value: any) => setConfig(prev => ({ ...prev, gameType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal-form">Normal Form</SelectItem>
                    <SelectItem value="repeated">Tekrarlanan Oyun</SelectItem>
                    <SelectItem value="sequential">Sıralı Oyun</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tekrar Sayısı: {config.iterations}
                </label>
                <Slider
                  value={[config.iterations || 1000]}
                  onValueChange={([value]) => setConfig(prev => ({ ...prev, iterations: value }))}
                  min={100}
                  max={10000}
                  step={100}
                  className="w-full"
                />
              </div>
            </div>

            {config.gameType === 'repeated' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  İndirim Faktörü: {config.discountFactor}
                </label>
                <Slider
                  value={[config.discountFactor || 0.9]}
                  onValueChange={([value]) => setConfig(prev => ({ ...prev, discountFactor: value }))}
                  min={0.1}
                  max={1}
                  step={0.05}
                  className="w-full"
                />
              </div>
            )}
          </div>

          {/* Payoff Matrix */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Ödeme Matrisi</h3>
            
            <div className="grid grid-cols-3 gap-4">
              {config.players.map(player => (
                <div key={player} className="space-y-2">
                  <h4 className="font-medium text-center">{player}</h4>
                  {config.strategies[player].map(strategy => (
                    <div key={strategy} className="space-y-1">
                      <label className="text-sm text-gray-600">{strategy}</label>
                      <input
                        type="number"
                        value={config.payoffs[player][strategy]}
                        onChange={(e) => updatePayoff(player, strategy, Number(e.target.value))}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                        step="0.1"
                      />
                    </div>
                  ))}
                </div>
              ))}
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

