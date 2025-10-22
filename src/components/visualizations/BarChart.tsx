'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CompositeScore } from '@/types'
import { formatNumber } from '@/lib/utils'

interface BarChartProps {
  data: CompositeScore[]
  title?: string
  height?: number
  showLegend?: boolean
  showGrid?: boolean
  orientation?: 'vertical' | 'horizontal'
}

const colors = [
  '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff00',
  '#ff00ff', '#00ffff', '#ffff00', '#ff0000', '#0000ff'
]

export function BarChartComponent({ 
  data, 
  title = 'Bar Grafik',
  height = 400,
  showLegend = false,
  showGrid = true,
  orientation = 'vertical'
}: BarChartProps) {
  // Transform data for recharts
  const chartData = data.map((item, index) => ({
    name: item.countryName,
    score: item.score,
    rank: item.rank,
    fill: colors[index % colors.length]
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{title}</span>
          <div className="text-sm text-gray-500">
            {data.length} ülke
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={chartData}
              layout={orientation === 'horizontal' ? 'horizontal' : 'vertical'}
            >
              {showGrid && <CartesianGrid strokeDasharray="3 3" />}
              <XAxis 
                dataKey={orientation === 'horizontal' ? 'score' : 'name'}
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#666' }}
                angle={orientation === 'vertical' ? -45 : 0}
                textAnchor={orientation === 'vertical' ? 'end' : 'middle'}
                height={orientation === 'vertical' ? 80 : 30}
              />
              <YAxis 
                dataKey={orientation === 'horizontal' ? 'name' : 'score'}
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#666' }}
                tickFormatter={(value) => formatNumber(value, 1)}
              />
              <Tooltip 
                formatter={(value: any, name: string) => [
                  formatNumber(value, 2), 
                  name === 'score' ? 'Skor' : name
                ]}
                labelFormatter={(label) => `Ülke: ${label}`}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              />
              {showLegend && <Legend />}
              <Bar 
                dataKey="score" 
                fill="#8884d8"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

