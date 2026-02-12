# Delete Term Feature Plan

## Overview
Allow users to delete terms from the chart via a delete button on each term row.

## Current State
- `removeTerm(idx)` function exists in chart.service.js but is empty
- Term editor rows have inputs for label, value, color - no delete button yet

## Implementation Steps

### 1. Service Layer (chart.service.js)
Implement `removeTerm(idx)`:
```javascript
function removeTerm(idx) {
  if (gChart.terms.length <= 1) return
  gChart.terms.splice(idx, 1)
}
```

### 2. Controller Layer (editor.controller.js)
Add `onRemoveTerm(idx)` handler:
```javascript
function onRemoveTerm(idx) {
  chartService.removeTerm(idx)
  renderTermsEditor()
  renderChart()
}
```
Export it from `editorController`.

### 3. Update Term Editor HTML (renderTermsEditor)
Add delete button to each term row using lucide trash-2 icon:
```javascript
<button class="btn-remove-term" onclick="app.onRemoveTerm(${idx})">
    <i data-lucide="trash-2"></i>
</button>
```
Also need to call `lucide.createIcons()` after rendering.

### 4. Wire to window.app (main.js)
```javascript
onRemoveTerm: editorController.onRemoveTerm
```

### 5. Style the delete button (editor.css)
Style `.btn-remove-term` to look like an icon button.

## Questions for You

1. **Minimum terms** - Should we prevent deletion when there's only 1 term left?
Min: 2
2. **Confirmation** - Should we ask for confirmation before deleting?
No confirm


## Extra points
for the delete icon, use a gray X