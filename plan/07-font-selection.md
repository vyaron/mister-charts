# Font Selection Plan

## Overview
Add a font dropdown to let users select the font for the chart title and legend.

## Current State
- `gChart.style.font` exists and is set to "Arial"
- No UI to change the font
- `renderChartTitle()` and `renderChartLegend()` use hardcoded 'Arial' in ctx.font

## Target Design (from screenshot)
- Dropdown with "Font" label above it
- Shows current font name (e.g., "Space Grotesk")
- Styled similar to the term row fields

## Implementation Steps

### 1. Add font list to util.service.js
```javascript
const gFonts = ['Arial', 'Space Grotesk', 'Roboto', 'Open Sans', 'Lato']

function getFonts() {
    return gFonts
}
```

### 2. Add Google Fonts link (index.html)
```html
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk&family=Roboto&family=Open+Sans&family=Lato&display=swap" rel="stylesheet">
```

### 3. Add setChartFont to chart.service.js
```javascript
function setChartFont(font) {
  gChart.style.font = font
}
```

### 4. Add font dropdown HTML in editor section (index.html)
```html
<div class="field">
    <label>Font</label>
    <select class="font-select" onchange="app.onUpdateChartFont(this.value)">
        <!-- options populated by JS -->
    </select>
</div>
```

### 5. Add renderFontSelector in editor.controller.js
```javascript
function renderFontSelector() {
    const fonts = utilService.getFonts()
    const chart = chartService.getChart()
    const strHTMLs = fonts.map(font => 
        `<option value="${font}" ${chart.style.font === font ? 'selected' : ''}>${font}</option>`
    )
    document.querySelector('.font-select').innerHTML = strHTMLs.join('')
}
```

### 6. Add onUpdateChartFont handler
```javascript
function onUpdateChartFont(font) {
    chartService.setChartFont(font)
    renderChart()
}
```

### 7. Update renderChartTitle and renderChartLegend
Use `chart.style.font` instead of hardcoded 'Arial':
```javascript
ctx.font = `bold 18px ${chart.style.font}`
```

### 8. Wire to window.app (main.js)
```javascript
onUpdateChartFont: editorController.onUpdateChartFont
```

## Decisions

- **Font list**: Arial, Space Grotesk, Roboto, Open Sans, Lato
- **Placement**: Below the Add term button
