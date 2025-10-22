'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { GameTheoryModule } from './GameTheoryModule'
import { TimeSeriesModule } from './TimeSeriesModule'
import { PanelModule } from './PanelModule'
import { SpatialModule } from './SpatialModule'
import { SimulationResults } from './SimulationResults'
import { SimulationScenario } from '@/types'

export function SimulationStudio() {
  const [activeModule, setActiveModule] = useState('game-theory')
  const [scenarios, setScenarios] = useState<SimulationScenario[]>([])
  const [selectedScenario, setSelectedScenario] = useState<SimulationScenario | null>(null)
  const [isRunning, setIsRunning] = useState(false)

  const handleRunSimulation = async (scenario: SimulationScenario) => {
    setIsRunning(true)
    setSelectedScenario(scenario)
    
    try {
      // Simulate running simulation
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Update scenario status
      const updatedScenario = {
        ...scenario,
        status: 'completed' as const,
        results: {
          scenarioId: scenario.id,
          status: 'completed' as const,
          data: generateMockResults(scenario.type),
          metadata: {
            iterations: 1000,
            duration: 2000,
            seed: Math.floor(Math.random() * 10000),
            parameters: scenario.parameters
          },
          visualizations: []
        }
      }
      
      setScenarios(prev => 
        prev.map(s => s.id === scenario.id ? updatedScenario : s)
      )
      setSelectedScenario(updatedScenario)
    } catch (error) {
      console.error('Simulation failed:', error)
    } finally {
      setIsRunning(false)
    }
  }

  const generateMockResults = (type: string) => {
    switch (type) {
      case 'game-theory':
        return Array.from({ length: 100 }, (_, i) => ({
          iteration: i,
          player1Strategy: Math.random() > 0.5 ? 'A' : 'B',
          player2Strategy: Math.random() > 0.5 ? 'A' : 'B',
          payoff1: Math.random() * 100,
          payoff2: Math.random() * 100
        }))
      case 'time-series':
        return Array.from({ length: 50 }, (_, i) => ({
          period: i,
          value: 100 + Math.random() * 50 + Math.sin(i * 0.1) * 20,
          shock: i === 25 ? 10 : 0
        }))
      case 'panel':
        return Array.from({ length: 200 }, (_, i) => ({
          id: i,
          treatment: i % 2 === 0,
          outcome: 50 + Math.random() * 30 + (i % 2 === 0 ? 10 : 0)
        }))
      case 'spatial':
        return Array.from({ length: 100 }, (_, i) => ({
          region: `Region ${i % 10}`,
          spillover: Math.random() * 0.5,
          clustering: Math.random() * 0.8
        }))
      default:
        return []
    }
  }

  const handleSaveScenario = (scenario: Omit<SimulationScenario, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newScenario: SimulationScenario = {
      ...scenario,
      id: `scenario_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'draft'
    }
    
    setScenarios(prev => [...prev, newScenario])
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Simülasyon Stüdyosu</span>
            <div className="text-sm text-gray-500">
              {scenarios.length} senaryo
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeModule} onValueChange={setActiveModule}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="game-theory">Oyun Teorisi</TabsTrigger>
              <TabsTrigger value="time-series">Zaman Serisi</TabsTrigger>
              <TabsTrigger value="panel">Panel Analizi</TabsTrigger>
              <TabsTrigger value="spatial">Mekânsal Analiz</TabsTrigger>
            </TabsList>

            <TabsContent value="game-theory" className="mt-6">
              <GameTheoryModule 
                onSaveScenario={handleSaveScenario}
                onRunSimulation={handleRunSimulation}
                isRunning={isRunning}
              />
            </TabsContent>

            <TabsContent value="time-series" className="mt-6">
              <TimeSeriesModule 
                onSaveScenario={handleSaveScenario}
                onRunSimulation={handleRunSimulation}
                isRunning={isRunning}
              />
            </TabsContent>

            <TabsContent value="panel" className="mt-6">
              <PanelModule 
                onSaveScenario={handleSaveScenario}
                onRunSimulation={handleRunSimulation}
                isRunning={isRunning}
              />
            </TabsContent>

            <TabsContent value="spatial" className="mt-6">
              <SpatialModule 
                onSaveScenario={handleSaveScenario}
                onRunSimulation={handleRunSimulation}
                isRunning={isRunning}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {selectedScenario && selectedScenario.results && (
        <SimulationResults 
          scenario={selectedScenario}
          onClose={() => setSelectedScenario(null)}
        />
      )}

      {/* Scenario History */}
      {scenarios.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Senaryo Geçmişi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {scenarios.map(scenario => (
                <div 
                  key={scenario.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <h4 className="font-medium">{scenario.name}</h4>
                    <p className="text-sm text-gray-600">{scenario.description}</p>
                    <p className="text-xs text-gray-500">
                      {scenario.type} • {scenario.status} • {new Date(scenario.createdAt).toLocaleDateString('tr-TR')}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedScenario(scenario)}
                    >
                      Görüntüle
                    </Button>
                    {scenario.status === 'draft' && (
                      <Button 
                        size="sm"
                        onClick={() => handleRunSimulation(scenario)}
                        disabled={isRunning}
                      >
                        Çalıştır
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

