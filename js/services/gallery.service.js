export const galleryService = {
  getSavedCharts,
  saveChart,
  deleteChart,
  getChartById,
}

const STORAGE_KEY = 'chartDB'

function getSavedCharts() {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

function saveChart(chartData, thumbnail) {
  const charts = getSavedCharts()
  
  const newChart = {
    id: 'chart_' + Date.now(),
    title: chartData.title,
    type: chartData.type,
    style: { ...chartData.style },
    valueType: chartData.valueType,
    terms: chartData.terms.map(t => ({ ...t })),
    thumbnail,
    savedAt: new Date().toISOString(),
  }
  
  charts.unshift(newChart) // Add to beginning
  localStorage.setItem(STORAGE_KEY, JSON.stringify(charts))
  
  return newChart
}

function deleteChart(id) {
  const charts = getSavedCharts()
  const filtered = charts.filter(c => c.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}

function getChartById(id) {
  const charts = getSavedCharts()
  return charts.find(c => c.id === id)
}
