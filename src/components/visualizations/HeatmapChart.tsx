'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DataPoint, Country, Indicator } from '@/types'
import { formatNumber } from '@/lib/utils'

interface HeatmapChartProps {
  data: DataPoint[]
  countries: Country[]
  indicators: Indicator[]
  title?: string
  height?: number
}

export function HeatmapChart({ 
  data, 
  countries, 
  indicators,
  title = 'Korelasyon Isı Haritası',
  height = 400
}: HeatmapChartProps) {
  // Create correlation matrix
  const createCorrelationMatrix = () => {
    const matrix: number[][] = []
    
    for (let i = 0; i < indicators.length; i++) {
      matrix[i] = []
      for (let j = 0; j < indicators.length; j++) {
        if (i === j) {
          matrix[i][j] = 1
        } else {
          // Calculate correlation between indicators
          const correlation = calculateCorrelation(
            indicators[i].id, 
            indicators[j].id
          )
          matrix[i][j] = correlation
        }
      }
    }
    
    return matrix
  }

  const calculateCorrelation = (indicator1: string, indicator2: string): number => {
    const data1 = data.filter(d => d.indicatorId === indicator1)
    const data2 = data.filter(d => d.indicatorId === indicator2)
    
    if (data1.length === 0 || data2.length === 0) return 0
    
    // Simple correlation calculation
    const values1 = data1.map(d => d.value)
    const values2 = data2.map(d => d.value)
    
    const mean1 = values1.reduce((a, b) => a + b, 0) / values1.length
    const mean2 = values2.reduce((a, b) => a + b, 0) / values2.length
    
    let numerator = 0
    let sumSq1 = 0
    let sumSq2 = 0
    
    for (let i = 0; i < Math.min(values1.length, values2.length); i++) {
      const diff1 = values1[i] - mean1
      const diff2 = values2[i] - mean2
      numerator += diff1 * diff2
      sumSq1 += diff1 * diff1
      sumSq2 += diff2 * diff2
    }
    
    const denominator = Math.sqrt(sumSq1 * sumSq2)
    return denominator === 0 ? 0 : numerator / denominator
  }

  const correlationMatrix = createCorrelationMatrix()

  const getColorIntensity = (value: number): string => {
    const absValue = Math.abs(value)
    const intensity = Math.floor(absValue * 255)
    
    if (value >= 0) {
      return `rgb(${255 - intensity}, ${255 - intensity}, 255)`
    } else {
      return `rgb(255, ${255 - intensity}, ${255 - intensity})`
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{title}</span>
          <div className="text-sm text-gray-500">
            {indicators.length} gösterge
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }} className="overflow-auto">
          <div className="min-w-full">
            {/* Header row */}
            <div className="flex">
              <div className="w-32 h-8 flex items-center justify-center text-xs font-medium text-gray-600">
                Göstergeler
              </div>
              {indicators.map((indicator, index) => (
                <div 
                  key={indicator.id}
                  className="w-24 h-8 flex items-center justify-center text-xs font-medium text-gray-600 transform -rotate-45"
                >
                  {indicator.name.substring(0, 10)}...
                </div>
              ))}
            </div>
            
            {/* Data rows */}
            {indicators.map((indicator, rowIndex) => (
              <div key={indicator.id} className="flex">
                <div className="w-32 h-8 flex items-center text-xs font-medium text-gray-600">
                  {indicator.name.substring(0, 15)}...
                </div>
                {indicators.map((_, colIndex) => {
                  const value = correlationMatrix[rowIndex][colIndex]
                  return (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      className="w-24 h-8 flex items-center justify-center text-xs font-medium text-white"
                      style={{ backgroundColor: getColorIntensity(value) }}
                    >
                      {formatNumber(value, 2)}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

