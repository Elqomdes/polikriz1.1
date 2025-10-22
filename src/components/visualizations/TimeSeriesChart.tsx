'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TimeSeriesData } from '@/types'
import { formatNumber } from '@/lib/utils'

interface TimeSeriesChartProps {
  data: TimeSeriesData[]
  title?: string
  height?: number
  showLegend?: boolean
  showGrid?: boolean
}

const colors = [
  '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff00',
  '#ff00ff', '#00ffff', '#ffff00', '#ff0000', '#0000ff'
]

export function TimeSeriesChart({ 
  data, 
  title = 'Zaman Serisi Grafiği',
  height = 400,
  showLegend = true,
  showGrid = true
}: TimeSeriesChartProps) {
  // Transform data for recharts
  const chartData = data.length > 0 ? data[0].data.map((point, index) => {
    const chartPoint: any = { year: point.year }
    data.forEach((series, seriesIndex) => {
      const seriesPoint = series.data.find(p => p.year === point.year)
      chartPoint[`${series.country.name} (${series.indicator.unit})`] = seriesPoint?.value || null
    })
    return chartPoint
  }) : []

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{title}</span>
          <div className="text-sm text-gray-500">
            {data.length > 0 && `${data[0].minYear}-${data[0].maxYear}`}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ height: `${height}px` }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" />}
              <XAxis 
                dataKey="year" 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#666' }}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: '#666' }}
                tickFormatter={(value) => formatNumber(value, 1)}
              />
              <Tooltip 
                formatter={(value: any, name: string) => [
                  formatNumber(value, 2), 
                  name
                ]}
                labelFormatter={(year) => `Yıl: ${year}`}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              />
              {showLegend && <Legend />}
              {data.map((series, index) => (
                <Line
                  key={`${series.country.id}-${series.indicator.id}`}
                  type="monotone"
                  dataKey={`${series.country.name} (${series.indicator.unit})`}
                  stroke={colors[index % colors.length]}
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                  connectNulls={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

