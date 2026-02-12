# Term Editor Design Plan

## Overview
Redesign the term row editor to match the cleaner look from the reference design.

## Current State
- Simple row with: text input, number input, color input, X button
- Basic styling

## Target Design (from screenshot)
- Paint-bucket icon (colored with term color) on the left
- "Variable name" label above the label input
- "Value" label above the value input
- X button on the right
- Clean white card-like row with subtle shadow/border

## Color Picker Behavior
When clicking the color indicator:
- Show a dropdown/popover with 5 blue preset colors
- Include "Other..." option that opens native color picker
- Dropdown closes after selection

## Implementation Steps

### 1. Update Util Service (util.service.js)
Export the color palette:
```javascript
export const utilService = {
    getNextChartColor,
    getChartColors,
}

const gChartColors = ['#a8d5e5', '#7ec8e3', '#5ab4d4', '#3a9fc5', '#235e7b']

function getChartColors() {
    return gChartColors
}
```

### 2. Update HTML Template (editor.controller.js)
Generate swatches dynamically from `utilService.getChartColors()`:
```javascript
function getColorSwatchesHTML(idx) {
    const colors = utilService.getChartColors()
    return colors.map(color => 
        `<button class="color-swatch" style="background: ${color}" onclick="app.onSelectColor(${idx}, '${color}')"></button>`
    ).join('')
}
```

New structure for term row:
```html
<div class="term-row">
    <div class="color-picker-wrapper">
        <button class="color-indicator" onclick="app.onToggleColorPicker(${idx})">
            <i data-lucide="paint-bucket" style="color: ${term.color}"></i>
        </button>
        <div class="color-picker-dropdown hidden">
            <div class="color-swatches">
                ${getColorSwatchesHTML(idx)}
            </div>
            <button class="color-other" onclick="app.onOpenColorPicker(${idx})">Other...</button>
            <input type="color" class="hidden-color-input" />
        </div>
    </div>
    <div class="field">
        <label>Variable name</label>
        <input type="text" value="${term.label}" oninput="app.onUpdateTerm(${idx}, 'label', this.value)"/>
    </div>
    <div class="field">
        <label>Value</label>
        <input type="number" value="${term.value}" oninput="app.onUpdateTerm(${idx}, 'value', this.value)"/>
    </div>
    <button class="btn-remove-term" onclick="app.onRemoveTerm(${idx})">
        <i data-lucide="x"></i>
    </button>
</div>
```

**Note on color swatches:** Colors come from `utilService.getChartColors()` - single source of truth.

### 3. Add Color Picker Handlers (editor.controller.js)
Import utilService and add handlers:
```javascript
import { utilService } from '../services/util.service.js'
```
- `onToggleColorPicker(idx)` - show/hide dropdown for that term
- `onSelectColor(idx, color)` - select preset color, close dropdown
- `onOpenColorPicker(idx)` - trigger click on hidden color input
- `onCloseColorPicker()` - close any open dropdown
- Use invisible backdrop overlay when dropdown open - clicking it calls `onCloseColorPicker()`

### 4. Wire to window.app (main.js)
```javascript
onToggleColorPicker: editorController.onToggleColorPicker,
onSelectColor: editorController.onSelectColor,
onOpenColorPicker: editorController.onOpenColorPicker,
onCloseColorPicker: editorController.onCloseColorPicker,
```

### 5. Style the term row (editor.css)
- `.term-row` - white background, border-radius, subtle shadow, flex layout
- `.color-picker-wrapper` - position relative (for dropdown positioning)
- `.color-indicator` - button with paint-bucket icon
- `.color-picker-dropdown` - positioned absolute below indicator, white bg, shadow, z-index
- `.color-swatches` - flex row of 5 color squares
- `.color-swatch` - 24x24 clickable color square, border on selected
- `.color-picker-backdrop` - fixed full-screen invisible layer behind dropdown
- `.field` - flex column with label and input
- `.field label` - small gray text above input

## Decisions
- **Icon**: Use `paint-bucket` lucide icon, colored with the term's color
- **Dropdown position**: Below the color indicator
- **Click outside**: Closes the dropdown
- **Color swatches**: 5 small colored squares user can click to select a preset blue


## Extra points
- limit the variable name to 20 chars