import { galleryService } from '../services/gallery.service.js'
import { chartService } from '../services/chart.service.js'

export const galleryController = {
  renderGallery,
  onEditChart,
  onDeleteChart,
  onDownloadChart,
}

function renderGallery() {
  const charts = galleryService.getSavedCharts()
  const elGallery = document.querySelector('.gallery')
  
  if (charts.length === 0) {
    elGallery.innerHTML = `
      <div class="gallery-empty">
        <p>Nothing here yet, create your first Chart</p>
        <button class="btn" onclick="app.navigateTo('editor')">Create Chart</button>
      </div>
    `
    return
  }
  
  const strHTMLs = charts.map(chart => {
    const date = new Date(chart.savedAt).toLocaleDateString()
    return `
      <div class="gallery-card" data-id="${chart.id}">
        <div class="gallery-card-thumbnail">
          <img src="${chart.thumbnail}" alt="${chart.title}" />
        </div>
        <div class="gallery-card-info">
          <h4 class="gallery-card-title">${chart.title || 'Untitled'}</h4>
          <span class="gallery-card-date">${date}</span>
        </div>
        <div class="gallery-card-actions">
          <button class="gallery-btn" onclick="app.onEditChart('${chart.id}')" title="Edit">
            <i data-lucide="pencil"></i>
          </button>
          <button class="gallery-btn" onclick="app.onDownloadChart('${chart.id}')" title="Download">
            <i data-lucide="download"></i>
          </button>
          <button class="gallery-btn gallery-btn-danger" onclick="app.onDeleteChart('${chart.id}')" title="Delete">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>
    `
  })
  
  elGallery.innerHTML = strHTMLs.join('')
  lucide.createIcons()
}

function onEditChart(id) {
  const savedChart = galleryService.getChartById(id)
  if (!savedChart) return
  
  chartService.loadChart({
    type: savedChart.type,
    title: savedChart.title,
    style: savedChart.style,
    valueType: savedChart.valueType,
    terms: savedChart.terms,
  })
  
  window.app.navigateTo('editor')
  window.app.onInit()
}

function onDeleteChart(id) {
  if (!confirm('Delete this chart?')) return
  galleryService.deleteChart(id)
  renderGallery()
}

function onDownloadChart(id) {
  const savedChart = galleryService.getChartById(id)
  if (!savedChart) return
  
  // Direct PNG download from thumbnail
  const a = document.createElement('a')
  a.href = savedChart.thumbnail
  a.download = `${savedChart.title || 'chart'}.png`
  a.click()
}
