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
            <div class="field">
                <label>Variable name</label>
                <input type="text" value="${term.label}" maxlength="20" oninput="app.onUpdateTerm(${idx}, 'label', this.value)"/>
            </div>
            <div class="field">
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
  ctx.canvas.height = 420
  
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
  ctx.font = `bold 18px ${chart.style.font}`
  ctx.textAlign = 'center'
  ctx.fillText(chart.title, ctx.canvas.width / 2, 30)
}

function wrapText(text, maxChars) {
  const lines = []
  for (let i = 0; i < text.length; i += maxChars) {
    lines.push(text.slice(i, i + maxChars))
  }
  return lines
}

function renderChartLegend(ctx, chart) {
  const legendY = ctx.canvas.height - 25
  const itemWidth = 100
  const totalWidth = chart.terms.length * itemWidth
  let startX = (ctx.canvas.width - totalWidth) / 2
  const lineHeight = 14
  
  const total = chart.terms.reduce((sum, term) => sum + Number(term.value), 0)
  
  chart.terms.forEach((term, idx) => {
    let displayText = term.label || `Term ${idx + 1}`
    if (chart.valueType === 'percent') {
      const percent = total ? Math.round((term.value / total) * 100) : 0
      displayText += ` (${percent}%)`
    }
    const lines = wrapText(displayText, 10)
    
    // Draw color square
    ctx.fillStyle = term.color
    ctx.fillRect(startX, legendY - 10, 12, 12)
    
    // Draw label text (wrapped)
    ctx.fillStyle = '#333'
    ctx.font = `12px ${chart.style.font}`
    ctx.textAlign = 'left'
    lines.forEach((line, lineIdx) => {
      ctx.fillText(line, startX + 16, legendY + (lineIdx * lineHeight))
    })
    
    startX += itemWidth
  })
}

function renderColumnChart(ctx, chart) {
  const topPadding = 50
  const bottomPadding = 50
  const chartHeight = ctx.canvas.height - topPadding - bottomPadding
  
  const maxValue = Math.max(...chart.terms.map((term) => term.value))
  const barWidth = (ctx.canvas.width / chart.terms.length) * 0.8
  chart.terms.forEach((term, idx) => {
    const barHeight = (term.value / maxValue) * chartHeight
    ctx.fillStyle = term.color
    ctx.fillRect(
      idx * (ctx.canvas.width / chart.terms.length) +
        (ctx.canvas.width / chart.terms.length) * 0.1,
      topPadding + chartHeight - barHeight,
      barWidth,
      barHeight,
    )
  })
}

function renderLineChart(ctx, chart) {
  const topPadding = 50
  const bottomPadding = 50
  const chartHeight = ctx.canvas.height - topPadding - bottomPadding
  
  const maxValue = Math.max(...chart.terms.map((term) => term.value))
  const stepX = ctx.canvas.width / (chart.terms.length - 1)
  ctx.beginPath()
  chart.terms.forEach((term, idx) => {
    const x = idx * stepX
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
