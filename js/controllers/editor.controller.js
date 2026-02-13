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
}

import { chartService } from "../services/chart.service.js"
import { utilService } from "../services/util.service.js"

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
            <i data-lucide="${chart.icon}"></i>
            <h5>${chart.name}</h5>
        </div>
        `
  })
  const elChartTypes = document.querySelector(".chart-types-container")
  elChartTypes.innerHTML = strHTMLs.join("")
}

function onSelectChartType(type) {
  chartService.setChartType(type)
  renderChart()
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
  const elTermsEditor = document.querySelector(".terms-editor-container")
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

function renderChart() {
  const chart = chartService.getChart()
  const canvas = document.querySelector("canvas")
  const ctx = canvas.getContext("2d")
  
  // Set actual pixel dimensions from parent container
  const container = canvas.parentElement
  ctx.canvas.width = container.clientWidth
  ctx.canvas.height = 500
  
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  
  renderChartTitle(ctx, chart)
  
  switch (chart.type) {
    case "column":
      renderColumnChart(ctx, chart)
      break
    case "line":
      renderLineChart(ctx, chart)
      break
  }
  
  renderChartLegend(ctx, chart)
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

function renderChartLegend(ctx, chart) {
  const sidePadding = 40
  const chartWidth = ctx.canvas.width - (sidePadding * 2)
  const legendY = ctx.canvas.height - 80
  const columnWidth = chartWidth / chart.terms.length
  const total = chart.terms.reduce((sum, term) => sum + Number(term.value), 0)
  
  chart.terms.forEach((term, idx) => {
    const centerX = sidePadding + idx * columnWidth + columnWidth / 2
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
}

function renderColumnChart(ctx, chart) {
  const topPadding = 70
  const bottomPadding = 120
  const sidePadding = 40
  const chartHeight = ctx.canvas.height - topPadding - bottomPadding
  const chartWidth = ctx.canvas.width - (sidePadding * 2)
  
  const maxValue = Math.max(...chart.terms.map((term) => term.value))
  const columnWidth = chartWidth / chart.terms.length
  const barWidth = Math.min(columnWidth * 0.7, 80)
  chart.terms.forEach((term, idx) => {
    const barHeight = (term.value / maxValue) * chartHeight
    const barX = sidePadding + idx * columnWidth + (columnWidth - barWidth) / 2
    ctx.fillStyle = term.color
    ctx.fillRect(
      barX,
      topPadding + chartHeight - barHeight,
      barWidth,
      barHeight,
    )
  })
}

function renderLineChart(ctx, chart) {
  const topPadding = 70
  const bottomPadding = 120
  const sidePadding = 40
  const chartHeight = ctx.canvas.height - topPadding - bottomPadding
  const chartWidth = ctx.canvas.width - (sidePadding * 2)
  
  const maxValue = Math.max(...chart.terms.map((term) => term.value))
  const columnWidth = chartWidth / chart.terms.length
  ctx.beginPath()
  chart.terms.forEach((term, idx) => {
    const x = sidePadding + idx * columnWidth + columnWidth / 2
    const y = topPadding + chartHeight - (term.value / maxValue) * chartHeight
    if (idx === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)

    ctx.fillStyle = term.color
    ctx.beginPath()
    ctx.arc(x, y, 5, 0, 2 * Math.PI)
    ctx.fill()
  })
  ctx.strokeStyle = chart.terms[0].color
  ctx.lineWidth = 2
  ctx.stroke()
}
