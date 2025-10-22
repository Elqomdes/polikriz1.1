export interface Country {
  id: string
  name: string
  code: string
  region: string
  population: number
  gdp: number
  coordinates: {
    lat: number
    lng: number
  }
}

export interface Indicator {
  id: string
  name: string
  description: string
  unit: string
  category: string
  source: string
  dataQuality: 'high' | 'medium' | 'low'
  transformation?: string
  scope: string[]
  lastUpdated: string
  version: string
}

export interface DataPoint {
  countryId: string
  indicatorId: string
  year: number
  value: number
  metadata?: {
    source: string
    quality: string
    notes?: string
  }
}

export interface TimeSeriesData {
  indicator: Indicator
  country: Country
  data: DataPoint[]
  minYear: number
  maxYear: number
}

export interface CompositeScore {
  countryId: string
  countryName: string
  score: number
  rank: number
  components: {
    [indicatorId: string]: number
  }
  weights: {
    [indicatorId: string]: number
  }
}

export interface FilterOptions {
  countries: string[]
  indicators: string[]
  categories: string[]
  yearRange: [number, number]
  regions: string[]
}

export interface VisualizationConfig {
  type: 'line' | 'bar' | 'radar' | 'heatmap' | 'choropleth'
  aggregation: 'sum' | 'average' | 'median' | 'max' | 'min'
  normalization: 'none' | 'minmax' | 'zscore' | 'percentile'
  grouping?: 'country' | 'indicator' | 'year'
}

export interface SimulationScenario {
  id: string
  name: string
  description: string
  type: 'game-theory' | 'time-series' | 'panel' | 'spatial'
  parameters: Record<string, any>
  createdAt: string
  updatedAt: string
  status: 'draft' | 'running' | 'completed' | 'failed'
  results?: SimulationResults
}

export interface SimulationResults {
  scenarioId: string
  status: 'completed' | 'failed'
  data: any[]
  metadata: {
    iterations: number
    duration: number
    seed?: number
    parameters: Record<string, any>
  }
  visualizations: {
    type: string
    data: any[]
    config: any
  }[]
}

export interface GameTheoryConfig {
  players: string[]
  strategies: Record<string, string[]>
  payoffs: Record<string, Record<string, number>>
  gameType: 'normal-form' | 'repeated' | 'sequential'
  iterations?: number
  discountFactor?: number
}

export interface TimeSeriesConfig {
  model: 'ARIMA' | 'VAR' | 'VECM'
  variables: string[]
  lags: number
  shockType: 'impulse' | 'step' | 'custom'
  shockMagnitude: number
  horizon: number
}

export interface PanelConfig {
  model: 'fixed-effects' | 'random-effects' | 'mixed-effects'
  dependentVariable: string
  independentVariables: string[]
  timeVariable: string
  groupVariable: string
  treatmentVariable?: string
  treatmentPeriod?: [number, number]
}

export interface SpatialConfig {
  adjacencyMatrix: Record<string, Record<string, number>>
  spatialLags: number
  spatialWeights: 'binary' | 'distance' | 'custom'
  spilloverEffects: boolean
  clusteringAnalysis: boolean
}

export interface User {
  id: string
  email: string
  role: 'admin' | 'analyst' | 'viewer'
  preferences: {
    language: 'tr' | 'en'
    theme: 'light' | 'dark'
    defaultVisualization: string
  }
  createdAt: string
  lastLogin: string
}

export interface AdminSettings {
  dataVersion: string
  lastDataUpdate: string
  systemStatus: 'operational' | 'maintenance' | 'error'
  cacheSettings: {
    enabled: boolean
    ttl: number
    maxSize: number
  }
  exportSettings: {
    formats: string[]
    maxFileSize: number
    retentionDays: number
  }
}

