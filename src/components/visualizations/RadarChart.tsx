'use client'

import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CompositeScore } from '@/types'
import { formatNumber } from '@/lib/utils'

interface RadarChartProps {
  data: CompositeScore[]
  title?: string
  height?: number
  indicators: string[]
}

const colors = [
  '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff00',
  '#ff00ff', '#00ffff', '#ffff00', '#ff0000', '#0000ff'
]

export function RadarChartComponent({ 
  data, 
  title = 'Radar Grafik',
  height = 400,
  indicators
}: RadarChartProps) {
  // Transform data for recharts
  const chartData = indicators.map(indicator => {
    const dataPoint: any = { indicator }
    
    data.forEach((country, index) => {
      const value = country.components[indicator] || 0
      dataPoint[country.countryName] = value
    })
    
    return dataPoint
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{title}</span>
          <div className="text-sm text-gray-500">
            {data.length} ülke, {indicators.length} gösterge
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid />
              <PolarAngleAxis 
                dataKey="indicator" 
                tick={{ fontSize: 12 }}
              />
              <PolarRadiusAxis 
                tick={{ fontSize: 10 }}
                tickFormatter={(value) => formatNumber(value, 1)}
              />
              {data.map((country, index) => (
                <Radar
                  key={country.countryId}
                  name={country.countryName}
                  dataKey={country.countryName}
                  stroke={colors[index % colors.length]}
                  fill={colors[index % colors.length]}
                  fillOpacity={0.1}
                  strokeWidth={2}
                />
              ))}
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

