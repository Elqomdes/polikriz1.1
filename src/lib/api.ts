import { Country, Indicator, DataPoint, CompositeScore, FilterOptions, TimeSeriesData } from '@/types'
import { mockCountries, mockIndicators, mockDataPoints, mockCompositeScores } from './mock-data'

export class DataAPI {
  // Countries
  static async getCountries(): Promise<Country[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100))
    return mockCountries
  }

  static async getCountryById(id: string): Promise<Country | null> {
    await new Promise(resolve => setTimeout(resolve, 50))
    return mockCountries.find(country => country.id === id) || null
  }

  // Indicators
  static async getIndicators(): Promise<Indicator[]> {
    await new Promise(resolve => setTimeout(resolve, 100))
    return mockIndicators
  }

  static async getIndicatorsByCategory(category: string): Promise<Indicator[]> {
    await new Promise(resolve => setTimeout(resolve, 50))
    return mockIndicators.filter(indicator => indicator.category === category)
  }

  static async getIndicatorById(id: string): Promise<Indicator | null> {
    await new Promise(resolve => setTimeout(resolve, 50))
    return mockIndicators.find(indicator => indicator.id === id) || null
  }

  // Data Points
  static async getDataPoints(filters: Partial<FilterOptions> = {}): Promise<DataPoint[]> {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    let filteredData = [...mockDataPoints]
    
    if (filters.countries && filters.countries.length > 0) {
      filteredData = filteredData.filter(dp => filters.countries!.includes(dp.countryId))
    }
    
    if (filters.indicators && filters.indicators.length > 0) {
      filteredData = filteredData.filter(dp => filters.indicators!.includes(dp.indicatorId))
    }
    
    if (filters.yearRange) {
      const [minYear, maxYear] = filters.yearRange
      filteredData = filteredData.filter(dp => dp.year >= minYear && dp.year <= maxYear)
    }
    
    return filteredData
  }

  // Time Series Data
  static async getTimeSeriesData(
    countryId: string, 
    indicatorId: string
  ): Promise<TimeSeriesData | null> {
    await new Promise(resolve => setTimeout(resolve, 150))
    
    const country = mockCountries.find(c => c.id === countryId)
    const indicator = mockIndicators.find(i => i.id === indicatorId)
    
    if (!country || !indicator) return null
    
    const data = mockDataPoints.filter(
      dp => dp.countryId === countryId && dp.indicatorId === indicatorId
    ).sort((a, b) => a.year - b.year)
    
    if (data.length === 0) return null
    
    return {
      indicator,
      country,
      data,
      minYear: Math.min(...data.map(d => d.year)),
      maxYear: Math.max(...data.map(d => d.year))
    }
  }

  // Composite Scores
  static async getCompositeScores(): Promise<CompositeScore[]> {
    await new Promise(resolve => setTimeout(resolve, 100))
    return mockCompositeScores
  }

  static async calculateCompositeScore(
    countryIds: string[],
    indicatorIds: string[],
    weights: Record<string, number> = {}
  ): Promise<CompositeScore[]> {
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // Default equal weights if not provided
    const defaultWeight = 1 / indicatorIds.length
    const finalWeights = indicatorIds.reduce((acc, id) => {
      acc[id] = weights[id] || defaultWeight
      return acc
    }, {} as Record<string, number>)
    
    return countryIds.map(countryId => {
      const country = mockCountries.find(c => c.id === countryId)
      if (!country) return null
      
      const components = indicatorIds.reduce((acc, indicatorId) => {
        const dataPoint = mockDataPoints.find(
          dp => dp.countryId === countryId && 
          dp.indicatorId === indicatorId && 
          dp.year === 2024
        )
        acc[indicatorId] = dataPoint?.value || 0
        return acc
      }, {} as Record<string, number>)
      
      const score = Object.entries(components).reduce((sum, [indicatorId, value]) => {
        return sum + (value * finalWeights[indicatorId])
      }, 0)
      
      return {
        countryId: country.id,
        countryName: country.name,
        score: Number(score.toFixed(2)),
        rank: 0, // Will be calculated after sorting
        components,
        weights: finalWeights
      }
    }).filter(Boolean) as CompositeScore[]
  }

  // Categories
  static async getCategories(): Promise<string[]> {
    await new Promise(resolve => setTimeout(resolve, 50))
    return [...new Set(mockIndicators.map(indicator => indicator.category))]
  }

  // Regions
  static async getRegions(): Promise<string[]> {
    await new Promise(resolve => setTimeout(resolve, 50))
    return [...new Set(mockCountries.map(country => country.region))]
  }

  // Export functions
  static async exportData(
    format: 'csv' | 'json' | 'xlsx',
    data: any[],
    filename: string
  ): Promise<Blob> {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    switch (format) {
      case 'csv':
        return new Blob([this.convertToCSV(data)], { type: 'text/csv' })
      case 'json':
        return new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      case 'xlsx':
        // In a real implementation, you'd use a library like xlsx
        return new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      default:
        throw new Error(`Unsupported format: ${format}`)
    }
  }

  private static convertToCSV(data: any[]): string {
    if (data.length === 0) return ''
    
    const headers = Object.keys(data[0])
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => `"${row[header] || ''}"`).join(','))
    ].join('\n')
    
    return csvContent
  }

  // Permalink generation
  static generatePermalink(params: Record<string, any>): string {
    const url = new URL(window.location.origin + window.location.pathname)
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        url.searchParams.set(key, String(value))
      }
    })
    return url.toString()
  }

  static parsePermalink(): Record<string, any> {
    const params = new URLSearchParams(window.location.search)
    const result: Record<string, any> = {}
    params.forEach((value, key) => {
      result[key] = value
    })
    return result
  }
}

