export const editorController = {
  renderEditor,
  onSelectChartType,
  onUpdateTerm,
  onAddTerm,
  onRemoveTerm,
  onToggleColorPicker,
  onSelectColor,
  onOpenColorPicker,
  onCloseColorPicker,
  onUpdateChartTitle,
  onUpdateChartFont,
  onToggleValueMode,
  onPreview,
  onShowDownloadModal,
  onCloseDownloadModal,
  onDownloadGIF,
  onDownloadPNG,
  onSaveChart,
}

import { chartService } from '../services/chart.service.js'
import { utilService } from '../services/util.service.js'
import { galleryService } from '../services/gallery.service.js'

let animationId = null

function renderEditor() {
  renderChartTypes()
  renderTermsEditor()
  renderFontSelector()
  renderChart()
  
  const chart = chartService.getChart()
  document.querySelector('.chart-title-input').value = chart.title
}

function renderFontSelector() {
  const fonts = utilService.getFonts()
  const chart = chartService.getChart()
  const strHTMLs = fonts.map(font => 
    `<option value="${font}" ${chart.style.font === font ? 'selected' : ''}>${font}</option>`
  )
  document.querySelector('.font-select').innerHTML = strHTMLs.join('')
}

function renderChartTypes() {
  const charts = chartService.getChartTypes()
  const strHTMLs = charts.map((chart) => {
    return `
        <div class="chart-type" onclick="app.onSelectChartType('${chart.type}')">
        <img src="img/chart/${chart.type}.svg" alt="${chart.name} icon" />
        <h5>${chart.name}</h5>
        <i data-lucide="${chart.icon}"></i>
        </div>
        `
  })
  const elChartTypes = document.querySelector('.chart-types-container')
  elChartTypes.innerHTML = strHTMLs.join('')
}

function onSelectChartType(type) {
  chartService.setChartType(type)
  onPreview() // Play animation when changing chart type
}

function renderTermsEditor() {
  const chart = chartService.getChart()
  const strHTMLs = chart.terms.map((term, idx) => {
    return `
        <div class="term-row">
            <div class="color-picker-wrapper">
                <button class="color-indicator" onclick="app.onToggleColorPicker(${idx})">
                    <i data-lucide="paint-bucket" style="color: ${term.color}"></i>
                </button>
                <div class="color-picker-dropdown hidden" data-idx="${idx}">
                    <div class="color-swatches">
                        ${getColorSwatchesHTML(idx)}
                    </div>
                    <button class="color-other" onclick="app.onOpenColorPicker(${idx})">Other...</button>
                    <input type="color" class="hidden-color-input" value="${term.color}" onchange="app.onSelectColor(${idx}, this.value)" />
                </div>
            </div>
            <div class="field field-name">
                <label>Variable name</label>
                <input type="text" value="${term.label}" maxlength="20" oninput="app.onUpdateTerm(${idx}, 'label', this.value)"/>
            </div>
            <div class="field field-value">
                <label>Value</label>
                <input type="number" value="${term.value}" oninput="app.onUpdateTerm(${idx}, 'value', this.value)"/>
            </div>
            <button class="btn-remove-term" onclick="app.onRemoveTerm(${idx})">
                <i data-lucide="x"></i>
            </button>
        </div>
    `
  })
  const elTermsEditor = document.querySelector('.terms-editor-container')
  elTermsEditor.innerHTML = strHTMLs.join("")
  
  const elAddTermBtn = document.querySelector('.add-term-btn')
  elAddTermBtn.disabled = chart.terms.length >= 5
  
  lucide.createIcons()
}

function getColorSwatchesHTML(idx) {
  const colors = utilService.getChartColors()
  return colors.map(color => 
    `<button class="color-swatch" style="background: ${color}" onclick="app.onSelectColor(${idx}, '${color}')"></button>`
  ).join('')
}

function onUpdateTerm(idx, field, value) {
  chartService.updateTerm(idx, field, value)
  renderChart()
}

function onAddTerm() {
  chartService.addTerm()
  renderTermsEditor()
  renderChart()
}

function onRemoveTerm(idx) {
  chartService.removeTerm(idx)
  renderTermsEditor()
  renderChart()
}

function onToggleColorPicker(idx) {
  const elDropdown = document.querySelector(`.color-picker-dropdown[data-idx="${idx}"]`)
  const isHidden = elDropdown.classList.contains('hidden')
  
  // Close all dropdowns first
  document.querySelectorAll('.color-picker-dropdown').forEach(el => el.classList.add('hidden'))
  
  if (isHidden) {
    elDropdown.classList.remove('hidden')
  }
}

function onSelectColor(idx, color) {
  chartService.updateTerm(idx, 'color', color)
  onCloseColorPicker()
  renderTermsEditor()
  renderChart()
}

function onOpenColorPicker(idx) {
  const elInput = document.querySelector(`.color-picker-dropdown[data-idx="${idx}"] .hidden-color-input`)
  elInput.click()
}

function onCloseColorPicker() {
  document.querySelectorAll('.color-picker-dropdown').forEach(el => el.classList.add('hidden'))
}

function onUpdateChartTitle(title) {
  chartService.setChartTitle(title)
  renderChart()
}

function onUpdateChartFont(font) {
  chartService.setChartFont(font)
  renderChart()
}

function onToggleValueMode(mode) {
  chartService.setValueType(mode)
  document.querySelectorAll('.value-toggle .toggle-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode)
  })
  renderChart()
}

function renderChart(progress = 1) {
  const chart = chartService.getChart()
  const canvas = document.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  
  // Set actual pixel dimensions from parent container
  const container = canvas.parentElement
  ctx.canvas.width = container.clientWidth
  ctx.canvas.height = 500
  
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  
  // Fill white background
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  
  renderChartTitle(ctx, chart)
  
  switch (chart.type) {
    case 'bars':
      renderBarsChart(ctx, chart, progress)
      break
    case 'circles':
      renderCirclesChart(ctx, chart, progress)
      break
    case 'rectangles':
      renderRectanglesChart(ctx, chart, progress)
      break
    case 'donut':
      renderDonutChart(ctx, chart, progress)
      break
  }
  
  renderChartLegend(ctx, chart, progress)
}

function renderChartTitle(ctx, chart) {
  ctx.fillStyle = '#333'
  ctx.font = `bold 24px ${chart.style.font}`
  ctx.textAlign = 'left'
  ctx.fillText(chart.title, 30, 40)
}

function wrapText(text, maxChars) {
  const lines = []
  for (let i = 0; i < text.length; i += maxChars) {
    lines.push(text.slice(i, i + maxChars))
  }
  return lines
}

function renderChartLegend(ctx, chart, progress = 1) {
  const sidePadding = 40
  const chartWidth = ctx.canvas.width - (sidePadding * 2)
  const legendY = ctx.canvas.height - 80
  const total = chart.terms.reduce((sum, term) => sum + Number(term.value), 0)
  
  // Legend starts at 70% progress, slower fade in
  const legendProgress = Math.max(0, (progress - 0.7) / 0.3)
  ctx.globalAlpha = legendProgress
  
  // Calculate legend positions based on chart type
  const legendPositions = chart.terms.map((term, idx) => {
    if (chart.type === 'circles') {
      const spacing = chartWidth / (chart.terms.length + 1)
      return sidePadding + (idx + 1) * spacing
    } else if (chart.type === 'rectangles') {
      // Center of each rectangle segment
      let x = sidePadding
      for (let i = 0; i < idx; i++) {
        x += (chart.terms[i].value / total) * chartWidth
      }
      return x + ((term.value / total) * chartWidth) / 2
    } else {
      // bars, donut - evenly spaced
      const spacing = chartWidth / chart.terms.length
      return sidePadding + idx * spacing + spacing / 2
    }
  })
  
  chart.terms.forEach((term, idx) => {
    const centerX = legendPositions[idx]
    const label = term.label || `Term ${idx + 1}`
    const percent = total ? Math.round((term.value / total) * 100) : 0
    
    // Draw color circle
    ctx.fillStyle = term.color
    ctx.beginPath()
    ctx.arc(centerX, legendY, 8, 0, 2 * Math.PI)
    ctx.fill()
    
    // Draw percentage (if percent mode)
    ctx.fillStyle = '#333'
    ctx.font = `bold 16px ${chart.style.font}`
    ctx.textAlign = 'center'
    if (chart.valueType === 'percent') {
      ctx.fillText(`${percent}%`, centerX, legendY + 28)
    } else {
      ctx.fillText(term.value, centerX, legendY + 28)
    }
    
    // Draw label (wrapped)
    ctx.font = `14px ${chart.style.font}`
    const lines = wrapText(label, 10)
    lines.forEach((line, lineIdx) => {
      ctx.fillText(line, centerX, legendY + 48 + (lineIdx * 16))
    })
  })
  
  ctx.globalAlpha = 1
}

function drawRoundedBar(ctx, x, y, width, height, radius) {
  if (height <= 0 || width <= 0) return
  radius = Math.max(0, Math.min(radius, height / 2, width / 2))
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.arcTo(x + width, y, x + width, y + radius, radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.arcTo(x + width, y + height, x + width - radius, y + height, radius)
  ctx.lineTo(x + radius, y + height)
  ctx.arcTo(x, y + height, x, y + height - radius, radius)
  ctx.lineTo(x, y + radius)
  ctx.arcTo(x, y, x + radius, y, radius)
  ctx.closePath()
  ctx.fill()
}

function getStaggeredProgress(progress, idx, count, staggerAmount = 0.3) {
  if (count <= 1) return progress
  const delay = (idx / (count - 1)) * staggerAmount
  return Math.max(0, Math.min(1, (progress - delay) / (1 - staggerAmount)))
}

function renderBarsChart(ctx, chart, progress = 1) {
  const topPadding = 70
  const bottomPadding = 120
  const sidePadding = 40
  const chartHeight = ctx.canvas.height - topPadding - bottomPadding
  const chartWidth = ctx.canvas.width - (sidePadding * 2)
  
  const maxValue = Math.max(...chart.terms.map((term) => term.value))
  const columnWidth = chartWidth / chart.terms.length
  const barWidth = Math.min(columnWidth * 0.3, 20)
  const radius = barWidth / 2
  
  chart.terms.forEach((term, idx) => {
    const barX = sidePadding + idx * columnWidth + (columnWidth - barWidth) / 2
    
    // Draw gray background track
    ctx.fillStyle = '#e5e5e5'
    drawRoundedBar(ctx, barX, topPadding, barWidth, chartHeight, radius)
    
    // Draw colored bar with staggered progress
    const itemProgress = getStaggeredProgress(progress, idx, chart.terms.length)
    const barHeight = (term.value / maxValue) * chartHeight * itemProgress
    ctx.fillStyle = term.color
    drawRoundedBar(ctx, barX, topPadding + chartHeight - barHeight, barWidth, barHeight, radius)
  })
}

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function renderCirclesChart(ctx, chart, progress = 1) {
  const topPadding = 70
  const bottomPadding = 120
  const sidePadding = 40
  const chartHeight = ctx.canvas.height - topPadding - bottomPadding
  const chartWidth = ctx.canvas.width - (sidePadding * 2)
  
  const maxValue = Math.max(...chart.terms.map((term) => term.value))
  const maxRadius = Math.min(chartHeight / 2, chartWidth / (chart.terms.length + 1))
  const minRadius = maxRadius * 0.3
  
  // Calculate circle positions - spread across the width with overlap
  const centerY = topPadding + chartHeight / 2
  const spacing = chartWidth / (chart.terms.length + 1)
  
  // Sort terms by value to draw larger circles first (behind smaller ones)
  const sortedTerms = chart.terms
    .map((term, idx) => ({ ...term, originalIdx: idx }))
    .sort((a, b) => b.value - a.value)
  
  sortedTerms.forEach((term) => {
    const fullRadius = minRadius + ((term.value / maxValue) * (maxRadius - minRadius))
    const itemProgress = getStaggeredProgress(progress, term.originalIdx, chart.terms.length)
    const radius = Math.max(0, fullRadius * itemProgress)
    if (radius <= 0) return
    const centerX = sidePadding + (term.originalIdx + 1) * spacing
    
    ctx.fillStyle = hexToRgba(term.color, 0.7)
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.fill()
  })
}

function renderRectanglesChart(ctx, chart, progress = 1) {
  const topPadding = 70
  const bottomPadding = 120
  const sidePadding = 40
  const chartHeight = ctx.canvas.height - topPadding - bottomPadding
  const chartWidth = ctx.canvas.width - (sidePadding * 2)
  
  const total = chart.terms.reduce((sum, term) => sum + Number(term.value), 0)
  if (total === 0) return
  
  const barHeight = Math.min(chartHeight * 0.6, 200)
  const barY = topPadding + (chartHeight - barHeight) / 2
  const radius = 16
  
  // Phase 1: First rectangle fills entire bar (0-40% of progress)
  // Phase 2: Other rectangles animate on top (40-100% of progress)
  const phase1End = 0.4
  const fillProgress = Math.min(progress / phase1End, 1)
  const overlayProgress = Math.max(0, (progress - phase1End) / (1 - phase1End))
  
  // Draw first rectangle filling the entire bar with animation
  if (chart.terms.length > 0) {
    const fillWidth = chartWidth * fillProgress
    if (fillWidth > 0) {
      ctx.fillStyle = chart.terms[0].color
      ctx.beginPath()
      drawRoundedRect(ctx, sidePadding, barY, fillWidth, barHeight, radius)
      ctx.fill()
    }
  }
  
  // Then draw subsequent rectangles on top, animating from their position
  if (overlayProgress > 0 && chart.terms.length > 1) {
    let currentX = sidePadding + (chart.terms[0].value / total) * chartWidth
    
    for (let idx = 1; idx < chart.terms.length; idx++) {
      const term = chart.terms[idx]
      const fullWidth = (term.value / total) * chartWidth
      // Higher stagger (0.8) makes them animate one by one
      const itemProgress = getStaggeredProgress(overlayProgress, idx - 1, chart.terms.length - 1, 0.8)
      const width = fullWidth * itemProgress
      
      if (width > 0) {
        ctx.fillStyle = term.color
        ctx.beginPath()
        
        const isLast = idx === chart.terms.length - 1
        
        if (isLast) {
          // Last rectangle - round right corners
          drawRoundedRectRight(ctx, currentX, barY, width, barHeight, radius)
        } else {
          // Middle rectangles - no rounded corners
          ctx.rect(currentX, barY, width, barHeight)
        }
        ctx.fill()
      }
      
      currentX += fullWidth
    }
  }
}

function renderDonutChart(ctx, chart, progress = 1) {
  const topPadding = 70
  const bottomPadding = 120
  const sidePadding = 40
  const chartHeight = ctx.canvas.height - topPadding - bottomPadding
  const chartWidth = ctx.canvas.width - (sidePadding * 2)
  
  const total = chart.terms.reduce((sum, term) => sum + Number(term.value), 0)
  if (total === 0) return
  
  // Donut dimensions
  const centerX = sidePadding + chartWidth / 2
  const centerY = topPadding + chartHeight / 2
  const outerRadius = Math.min(chartHeight, chartWidth) / 2 - 10
  const lineWidth = outerRadius * 0.35
  const radius = outerRadius - lineWidth / 2
  
  // Start from top (12 o'clock)
  const startAngle = -Math.PI / 2
  
  // Phase 1: First color fills entire donut (0-40% of progress)
  // Phase 2: Other segments animate on top (40-100% of progress)
  const phase1End = 0.4
  const fillProgress = Math.min(progress / phase1End, 1)
  const overlayProgress = Math.max(0, (progress - phase1End) / (1 - phase1End))
  
  ctx.lineWidth = lineWidth
  ctx.lineCap = 'round'
  
  // Phase 1: Draw first color filling the entire donut
  if (chart.terms.length > 0) {
    const endAngle = startAngle + (2 * Math.PI * fillProgress)
    ctx.strokeStyle = chart.terms[0].color
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, startAngle, endAngle)
    ctx.stroke()
  }
  
  // Phase 2: Draw subsequent segments on top
  if (overlayProgress > 0 && chart.terms.length > 1) {
    let currentAngle = startAngle + (chart.terms[0].value / total) * 2 * Math.PI
    
    for (let idx = 1; idx < chart.terms.length; idx++) {
      const term = chart.terms[idx]
      const segmentAngle = (term.value / total) * 2 * Math.PI
      const itemProgress = getStaggeredProgress(overlayProgress, idx - 1, chart.terms.length - 1, 0.8)
      const currentSegmentAngle = segmentAngle * itemProgress
      
      if (currentSegmentAngle > 0) {
        ctx.strokeStyle = term.color
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + currentSegmentAngle)
        ctx.stroke()
      }
      
      currentAngle += segmentAngle
    }
  }
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  radius = Math.min(radius, width / 2, height / 2)
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.arcTo(x + width, y, x + width, y + radius, radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.arcTo(x + width, y + height, x + width - radius, y + height, radius)
  ctx.lineTo(x + radius, y + height)
  ctx.arcTo(x, y + height, x, y + height - radius, radius)
  ctx.lineTo(x, y + radius)
  ctx.arcTo(x, y, x + radius, y, radius)
}

function drawRoundedRectLeft(ctx, x, y, width, height, radius) {
  radius = Math.min(radius, width, height / 2)
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width, y)
  ctx.lineTo(x + width, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.arcTo(x, y + height, x, y + height - radius, radius)
  ctx.lineTo(x, y + radius)
  ctx.arcTo(x, y, x + radius, y, radius)
}

function drawRoundedRectRight(ctx, x, y, width, height, radius) {
  radius = Math.min(radius, width, height / 2)
  ctx.moveTo(x, y)
  ctx.lineTo(x + width - radius, y)
  ctx.arcTo(x + width, y, x + width, y + radius, radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.arcTo(x + width, y + height, x + width - radius, y + height, radius)
  ctx.lineTo(x, y + height)
  ctx.lineTo(x, y)
}

// Animation helpers
function easeOut(t) {
  return 1 - Math.pow(1 - t, 3)
}

function onPreview() {
  if (animationId) cancelAnimationFrame(animationId)
  
  const duration = 2000
  const startTime = performance.now()
  
  function animate(currentTime) {
    const elapsed = currentTime - startTime
    const rawProgress = Math.min(elapsed / duration, 1)
    const progress = easeOut(rawProgress)
    
    renderChart(progress)
    
    if (rawProgress < 1) {
      animationId = requestAnimationFrame(animate)
    } else {
      animationId = null
    }
  }
  
  animationId = requestAnimationFrame(animate)
}

function onShowDownloadModal() {
  document.getElementById('download-modal').classList.remove('hidden')
}

function onCloseDownloadModal() {
  document.getElementById('download-modal').classList.add('hidden')
  document.querySelector('.modal-progress').classList.add('hidden')
  document.querySelector('.modal-options').classList.remove('hidden')
}

async function onDownloadGIF() {
  const modal = document.getElementById('download-modal')
  const options = modal.querySelector('.modal-options')
  const progressEl = modal.querySelector('.modal-progress')
  const progressFill = modal.querySelector('.progress-fill')
  
  options.classList.add('hidden')
  progressEl.classList.remove('hidden')
  
  const canvas = document.querySelector('canvas')
  const chart = chartService.getChart()
  
  const gif = new GIF({
    workers: 2,
    quality: 10,
    width: canvas.width,
    height: canvas.height,
    workerScript: 'js/lib/gif.worker.js',
    background: '#ffffff'
  })
  
  const totalFrames = 60
  const frameDelay = 33
  
  // Generate frames
  for (let i = 0; i <= totalFrames; i++) {
    const progress = easeOut(i / totalFrames)
    renderChart(progress)
    gif.addFrame(canvas, { copy: true, delay: frameDelay })
    progressFill.style.width = `${(i / totalFrames) * 80}%`
  }
  
  // Hold final frame
  for (let i = 0; i < 15; i++) {
    gif.addFrame(canvas, { copy: true, delay: frameDelay })
  }
  
  gif.on('progress', (p) => {
    progressFill.style.width = `${80 + p * 20}%`
  })
  
  gif.on('finished', (blob) => {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${chart.title || 'chart'}.gif`
    a.click()
    URL.revokeObjectURL(url)
    onCloseDownloadModal()
  })
  
  gif.render()
}

function onDownloadPNG() {
  const canvas = document.querySelector('canvas')
  const chart = chartService.getChart()
  
  renderChart(1) // Make sure chart is fully rendered
  
  const url = canvas.toDataURL('image/png')
  const a = document.createElement('a')
  a.href = url
  a.download = `${chart.title || 'chart'}.png`
  a.click()
  
  onCloseDownloadModal()
}

function onSaveChart() {
  const canvas = document.querySelector('canvas')
  const chart = chartService.getChart()
  
  renderChart(1) // Make sure chart is fully rendered
  const thumbnail = canvas.toDataURL('image/png')
  
  galleryService.saveChart(chart, thumbnail)
  showUserMsg('Chart saved to gallery!')
}

function showUserMsg(msg) {
  const elMsg = document.querySelector('.user-msg')
  elMsg.textContent = msg
  elMsg.classList.add('visible')
  setTimeout(() => elMsg.classList.remove('visible'), 2000)
}
