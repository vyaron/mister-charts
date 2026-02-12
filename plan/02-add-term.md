# Add Term Feature Plan

## Overview
Allow users to add new terms (data points) to the chart via the "Add Term" button.

## Current State
- `addTerm()` function exists in chart.service.js but is empty
- "Add Term" button exists in HTML but has no onclick handler
- Terms are rendered in `renderTermsEditor()` 

## Implementation Steps

### 1. Util Service (util.service.js)
Add blueish color palette and helper function:
```javascript
const gChartColors = ['#a8d5e5', '#7ec8e3', '#5ab4d4', '#3a9fc5', '#235e7b']

function getNextChartColor(idx) {
  return gChartColors[idx % gChartColors.length]
}
```

### 2. Service Layer (chart.service.js)
Implement `addTerm()` with max 5 terms limit:
```javascript
import { utilService } from './util.service.js'

function addTerm() {
  if (gChart.terms.length >= 5) return
  gChart.terms.push({
    label: '',
    value: 1,
    color: utilService.getNextChartColor(gChart.terms.length)
  })
}
```

### 3. Controller Layer (editor.controller.js)
Add `onAddTerm()` handler:
```javascript
function onAddTerm() {
  chartService.addTerm()
  renderTermsEditor()
  renderChart()
}
```
Export it from `editorController`.

### 4. Wire to window.app (main.js)
```javascript
onAddTerm: editorController.onAddTerm
```

### 5. Connect Button (index.html)
```html
<button class="btn add-term-btn" onclick="app.onAddTerm()">Add Term</button>
```

## Decisions
- **Colors**: Blueish palette with 5 shades (light to dark), cycled via `getNextChartColor(idx)`
- **Default value**: 1
- **Max terms**: 5 and then button should be diabled
                 (update the look of the button and cursor to disabled)



## Extra points
- lets have a factory function _createTerm and use it.
  also initial colors shouold come from the service

-   