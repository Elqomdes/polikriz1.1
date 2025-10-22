import { Country, Indicator, DataPoint, CompositeScore } from '@/types'

export const mockCountries: Country[] = [
  {
    id: 'tur',
    name: 'Türkiye',
    code: 'TR',
    region: 'Europe',
    population: 84339067,
    gdp: 819000000000,
    coordinates: { lat: 39.9334, lng: 32.8597 }
  },
  {
    id: 'usa',
    name: 'United States',
    code: 'US',
    region: 'North America',
    population: 331002651,
    gdp: 21430000000000,
    coordinates: { lat: 39.8283, lng: -98.5795 }
  },
  {
    id: 'deu',
    name: 'Germany',
    code: 'DE',
    region: 'Europe',
    population: 83783942,
    gdp: 3846000000000,
    coordinates: { lat: 51.1657, lng: 10.4515 }
  },
  {
    id: 'chn',
    name: 'China',
    code: 'CN',
    region: 'Asia',
    population: 1439323776,
    gdp: 17734000000000,
    coordinates: { lat: 35.8617, lng: 104.1954 }
  },
  {
    id: 'jpn',
    name: 'Japan',
    code: 'JP',
    region: 'Asia',
    population: 126476461,
    gdp: 4230000000000,
    coordinates: { lat: 36.2048, lng: 138.2529 }
  }
]

export const mockIndicators: Indicator[] = [
  {
    id: 'gdp_growth',
    name: 'GDP Growth Rate',
    description: 'Annual percentage change in gross domestic product',
    unit: '%',
    category: 'Economy',
    source: 'World Bank',
    dataQuality: 'high',
    scope: ['global'],
    lastUpdated: '2024-01-15',
    version: '1.0'
  },
  {
    id: 'inflation',
    name: 'Inflation Rate',
    description: 'Annual percentage change in consumer price index',
    unit: '%',
    category: 'Economy',
    source: 'IMF',
    dataQuality: 'high',
    scope: ['global'],
    lastUpdated: '2024-01-10',
    version: '1.0'
  },
  {
    id: 'unemployment',
    name: 'Unemployment Rate',
    description: 'Percentage of labor force that is unemployed',
    unit: '%',
    category: 'Economy',
    source: 'ILO',
    dataQuality: 'medium',
    scope: ['global'],
    lastUpdated: '2024-01-05',
    version: '1.0'
  },
  {
    id: 'co2_emissions',
    name: 'CO2 Emissions',
    description: 'Carbon dioxide emissions per capita',
    unit: 'metric tons',
    category: 'Environment',
    source: 'World Bank',
    dataQuality: 'high',
    scope: ['global'],
    lastUpdated: '2024-01-12',
    version: '1.0'
  },
  {
    id: 'renewable_energy',
    name: 'Renewable Energy Share',
    description: 'Percentage of total energy from renewable sources',
    unit: '%',
    category: 'Energy',
    source: 'IEA',
    dataQuality: 'high',
    scope: ['global'],
    lastUpdated: '2024-01-08',
    version: '1.0'
  },
  {
    id: 'life_expectancy',
    name: 'Life Expectancy',
    description: 'Average number of years a person is expected to live',
    unit: 'years',
    category: 'Health',
    source: 'WHO',
    dataQuality: 'high',
    scope: ['global'],
    lastUpdated: '2024-01-14',
    version: '1.0'
  },
  {
    id: 'fertility_rate',
    name: 'Fertility Rate',
    description: 'Average number of children per woman',
    unit: 'children per woman',
    category: 'Demographics',
    source: 'UN',
    dataQuality: 'high',
    scope: ['global'],
    lastUpdated: '2024-01-11',
    version: '1.0'
  }
]

export const generateMockDataPoints = (): DataPoint[] => {
  const dataPoints: DataPoint[] = []
  const years = [2020, 2021, 2022, 2023, 2024]
  
  mockCountries.forEach(country => {
    mockIndicators.forEach(indicator => {
      years.forEach(year => {
        // Generate realistic mock data based on indicator type
        let value = 0
        switch (indicator.id) {
          case 'gdp_growth':
            value = Math.random() * 6 - 2 // -2 to 4%
            break
          case 'inflation':
            value = Math.random() * 15 + 1 // 1 to 16%
            break
          case 'unemployment':
            value = Math.random() * 15 + 2 // 2 to 17%
            break
          case 'co2_emissions':
            value = Math.random() * 20 + 1 // 1 to 21 metric tons
            break
          case 'renewable_energy':
            value = Math.random() * 50 + 5 // 5 to 55%
            break
          case 'life_expectancy':
            value = Math.random() * 20 + 60 // 60 to 80 years
            break
          case 'fertility_rate':
            value = Math.random() * 3 + 1 // 1 to 4 children per woman
            break
        }
        
        dataPoints.push({
          countryId: country.id,
          indicatorId: indicator.id,
          year,
          value: Number(value.toFixed(2)),
          metadata: {
            source: indicator.source,
            quality: indicator.dataQuality
          }
        })
      })
    })
  })
  
  return dataPoints
}

export const mockDataPoints = generateMockDataPoints()

export const generateCompositeScores = (): CompositeScore[] => {
  return mockCountries.map((country, index) => {
    const indicators = mockIndicators.slice(0, 4) // Use first 4 indicators
    const weights = indicators.reduce((acc, indicator) => {
      acc[indicator.id] = 1 / indicators.length // Equal weights
      return acc
    }, {} as Record<string, number>)
    
    const components = indicators.reduce((acc, indicator) => {
      const dataPoint = mockDataPoints.find(
        dp => dp.countryId === country.id && 
        dp.indicatorId === indicator.id && 
        dp.year === 2024
      )
      acc[indicator.id] = dataPoint?.value || 0
      return acc
    }, {} as Record<string, number>)
    
    const score = Object.entries(components).reduce((sum, [indicatorId, value]) => {
      return sum + (value * weights[indicatorId])
    }, 0)
    
    return {
      countryId: country.id,
      countryName: country.name,
      score: Number(score.toFixed(2)),
      rank: index + 1,
      components,
      weights
    }
  }).sort((a, b) => b.score - a.score)
}

export const mockCompositeScores = generateCompositeScores()

