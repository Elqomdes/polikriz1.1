'use client'

import { useState, useEffect } from 'react'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { TimeSeriesChart } from '@/components/visualizations/TimeSeriesChart'
import { BarChartComponent } from '@/components/visualizations/BarChart'
import { RadarChartComponent } from '@/components/visualizations/RadarChart'
import { HeatmapChart } from '@/components/visualizations/HeatmapChart'
import { SimulationStudio } from '@/components/simulation/SimulationStudio'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { DataAPI } from '@/lib/api'
import { useTranslation } from '@/lib/i18n'
import { Country, Indicator, TimeSeriesData, CompositeScore, DataPoint } from '@/types'
import { Shield } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const [countries, setCountries] = useState<Country[]>([])
  const [indicators, setIndicators] = useState<Indicator[]>([])
  const [compositeScores, setCompositeScores] = useState<CompositeScore[]>([])
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData[]>([])
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCountries, setSelectedCountries] = useState<string[]>(['tur', 'usa'])
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>(['gdp_growth', 'inflation'])
  const [selectedYearRange, setSelectedYearRange] = useState<[number, number]>([2020, 2024])
  const [language, setLanguage] = useState<'tr' | 'en'>('tr')
  
  const { t } = useTranslation(language)

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    if (countries.length > 0 && indicators.length > 0) {
      loadTimeSeriesData()
    }
  }, [selectedCountries, selectedIndicators, selectedYearRange])

  const loadData = async () => {
    try {
      setLoading(true)
      const [countriesData, indicatorsData, scoresData, pointsData] = await Promise.all([
        DataAPI.getCountries(),
        DataAPI.getIndicators(),
        DataAPI.getCompositeScores(),
        DataAPI.getDataPoints()
      ])
      
      setCountries(countriesData)
      setIndicators(indicatorsData)
      setCompositeScores(scoresData)
      setDataPoints(pointsData)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadTimeSeriesData = async () => {
    try {
      const promises = selectedCountries.flatMap(countryId =>
        selectedIndicators.map(indicatorId =>
          DataAPI.getTimeSeriesData(countryId, indicatorId)
        )
      )
      
      const results = await Promise.all(promises)
      const validResults = results.filter((data): data is TimeSeriesData => data !== null)
      setTimeSeriesData(validResults)
    } catch (error) {
      console.error('Error loading time series data:', error)
    }
  }

  const handleExport = () => {
    // Export functionality
    console.log('Exporting data...')
  }

  const handleShare = () => {
    // Share functionality
    const permalink = DataAPI.generatePermalink({
      countries: selectedCountries.join(','),
      indicators: selectedIndicators.join(','),
      yearRange: selectedYearRange.join('-')
    })
    navigator.clipboard.writeText(permalink)
    alert('Bağlantı panoya kopyalandı!')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t('common.loading')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Language Switcher and Admin Link */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">
              {t('dashboard.title')}
            </h1>
            <LanguageSwitcher 
              currentLanguage={language} 
              onLanguageChange={setLanguage} 
            />
          </div>
          <Link href="/admin">
            <Button variant="outline" size="sm">
              <Shield className="h-4 w-4 mr-2" />
              {t('nav.admin')}
            </Button>
          </Link>
        </div>

        <DashboardHeader
          selectedCountries={selectedCountries}
          selectedIndicators={selectedIndicators}
          selectedYearRange={selectedYearRange}
          onCountriesChange={setSelectedCountries}
          onIndicatorsChange={setSelectedIndicators}
          onYearRangeChange={setSelectedYearRange}
          onExport={handleExport}
          onShare={handleShare}
        />

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">{t('nav.overview')}</TabsTrigger>
            <TabsTrigger value="comparison">{t('nav.comparison')}</TabsTrigger>
            <TabsTrigger value="maps">{t('nav.maps')}</TabsTrigger>
            <TabsTrigger value="simulation">{t('nav.simulation')}</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TimeSeriesChart 
                data={timeSeriesData}
                title={t('viz.timeSeries')}
                height={400}
              />
              <BarChartComponent 
                data={compositeScores}
                title={t('viz.barChart')}
                height={400}
              />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RadarChartComponent 
                data={compositeScores.slice(0, 3)}
                indicators={selectedIndicators}
                title={t('viz.radarChart')}
                height={400}
              />
              <HeatmapChart 
                data={dataPoints}
                countries={countries}
                indicators={indicators.filter(i => selectedIndicators.includes(i.id))}
                title={t('viz.heatmap')}
                height={400}
              />
            </div>
          </TabsContent>

          <TabsContent value="comparison" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('nav.comparison')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Detaylı ülke karşılaştırma analizleri burada görüntülenecek.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="maps" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('nav.maps')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Choropleth haritalar ve coğrafi analizler burada görüntülenecek.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="simulation" className="space-y-6">
            <SimulationStudio />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}