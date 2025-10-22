'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, Download, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react'

export function DataManagement() {
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle')
  const [validationStatus, setValidationStatus] = useState<'idle' | 'validating' | 'success' | 'error'>('idle')

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setUploadStatus('uploading')
    
    try {
      // Simulate file upload
      await new Promise(resolve => setTimeout(resolve, 2000))
      setUploadStatus('success')
    } catch (error) {
      setUploadStatus('error')
    }
  }

  const handleValidation = async () => {
    setValidationStatus('validating')
    
    try {
      // Simulate validation
      await new Promise(resolve => setTimeout(resolve, 1500))
      setValidationStatus('success')
    } catch (error) {
      setValidationStatus('error')
    }
  }

  const handleDataRefresh = async () => {
    // Simulate data refresh
    await new Promise(resolve => setTimeout(resolve, 1000))
  }

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Upload className="h-5 w-5 mr-2" />
            Veri Yükleme
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <input
              type="file"
              accept=".csv,.json,.xlsx"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center space-y-2"
            >
              <Upload className="h-8 w-8 text-gray-400" />
              <span className="text-sm text-gray-600">
                CSV, JSON veya Excel dosyası yükleyin
              </span>
              <Button variant="outline" size="sm">
                Dosya Seç
              </Button>
            </label>
          </div>

          {uploadStatus === 'uploading' && (
            <div className="flex items-center space-x-2 text-blue-600">
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span>Yükleniyor...</span>
            </div>
          )}

          {uploadStatus === 'success' && (
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="h-4 w-4" />
              <span>Dosya başarıyla yüklendi</span>
            </div>
          )}

          {uploadStatus === 'error' && (
            <div className="flex items-center space-x-2 text-red-600">
              <AlertCircle className="h-4 w-4" />
              <span>Yükleme hatası</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Validation Section */}
      <Card>
        <CardHeader>
          <CardTitle>Veri Doğrulama</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Veri Kalitesi Kontrolü</h3>
              <p className="text-sm text-gray-600">
                Yüklenen verilerin tutarlılığını ve kalitesini kontrol edin
              </p>
            </div>
            <Button onClick={handleValidation} disabled={validationStatus === 'validating'}>
              {validationStatus === 'validating' ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Kontrol Ediliyor
                </>
              ) : (
                'Doğrula'
              )}
            </Button>
          </div>

          {validationStatus === 'success' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 text-green-800">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">Veri doğrulama başarılı</span>
              </div>
              <p className="text-sm text-green-700 mt-1">
                Tüm veriler geçerli ve tutarlı
              </p>
            </div>
          )}

          {validationStatus === 'error' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 text-red-800">
                <AlertCircle className="h-5 w-5" />
                <span className="font-medium">Veri doğrulama hatası</span>
              </div>
              <p className="text-sm text-red-700 mt-1">
                Bazı veriler geçersiz veya tutarsız
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Data Management Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Veri Yenileme</h3>
                <p className="text-sm text-gray-600">Cache'i temizle ve verileri yenile</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleDataRefresh}>
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Veri Dışa Aktarma</h3>
                <p className="text-sm text-gray-600">Mevcut verileri indir</p>
              </div>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Yedekleme</h3>
                <p className="text-sm text-gray-600">Sistem yedeği oluştur</p>
              </div>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Veri İstatistikleri</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">5</div>
              <div className="text-sm text-gray-600">Ülke</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">7</div>
              <div className="text-sm text-gray-600">Gösterge</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">175</div>
              <div className="text-sm text-gray-600">Veri Noktası</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">2024</div>
              <div className="text-sm text-gray-600">Son Güncelleme</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

