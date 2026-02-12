# Editable Chart Title Plan

## Overview
Connect the chart title input field to update the chart title in real-time.

## Current State
- `chart-title-input` exists in HTML but has no event handler
- Chart title is hardcoded as "Elections Results" in chart.service.js
- `renderChartTitle()` already renders the title on canvas

## Implementation Steps

### 1. Add setChartTitle to chart.service.js
```javascript
function setChartTitle(title) {
  gChart.title = title
}
```
Export it from chartService.

### 2. Add onUpdateChartTitle handler (editor.controller.js)
```javascript
function onUpdateChartTitle(title) {
  chartService.setChartTitle(title)
  renderChart()
}
```
Export it from editorController.

### 3. Wire to window.app (main.js)
```javascript
onUpdateChartTitle: editorController.onUpdateChartTitle
```

### 4. Connect input in HTML (index.html)
```html
<input
  type="text"
  placeholder="Chart Title"
  class="chart-title-input"
  oninput="app.onUpdateChartTitle(this.value)"
/>
```

### 5. Initialize input value (editor.controller.js)
In `renderEditor()`, set the input value to current chart title:
```javascript
document.querySelector('.chart-title-input').value = chartService.getChart().title
```

## Questions

1. **Empty title** - Should we show placeholder text on canvas if title is empty?
No
