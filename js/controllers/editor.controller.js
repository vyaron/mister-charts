export const editorController = {
  renderEditor,
  onSelectChartType,
  onUpdateTerm,
  onAddTerm,
  onRemoveTerm,
}

import { chartService } from "../services/chart.service.js"

function renderEditor() {
  renderChartTypes()
  renderTermsEditor()
  renderChart()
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
        <div class="term-editor"> 
            <input type="text" value="${term.label}" placeholder="Label" oninput="app.onUpdateTerm(${idx}, 'label', this.value)"/>
            <input type="number" value="${term.value}" placeholder="Value" oninput="app.onUpdateTerm(${idx}, 'value', this.value)"/>
            <input type="color" value="${term.color}" oninput="app.onUpdateTerm(${idx}, 'color', this.value)"/>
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

function renderChart() {
  const chart = chartService.getChart()
  const ctx = document.querySelector("canvas").getContext("2d")
  switch (chart.type) {
    case "column":
      renderColumnChart(ctx, chart)
      break
    case "line":
      renderLineChart(ctx, chart)
      break
  }
}

function renderColumnChart(ctx, chart) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  const maxValue = Math.max(...chart.terms.map((term) => term.value))
  const barWidth = (ctx.canvas.width / chart.terms.length) * 0.8
  chart.terms.forEach((term, idx) => {
    const barHeight = (term.value / maxValue) * (ctx.canvas.height * 0.8)
    ctx.fillStyle = term.color
    ctx.fillRect(
      idx * (ctx.canvas.width / chart.terms.length) +
        (ctx.canvas.width / chart.terms.length) * 0.1,
      ctx.canvas.height - barHeight,
      barWidth,
      barHeight,
    )
  })
}

function renderLineChart(ctx, chart) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  const maxValue = Math.max(...chart.terms.map((term) => term.value))
  const stepX = ctx.canvas.width / (chart.terms.length - 1)
  ctx.beginPath()
  chart.terms.forEach((term, idx) => {
    const x = idx * stepX
    const y =
      ctx.canvas.height - (term.value / maxValue) * (ctx.canvas.height * 0.8)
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
