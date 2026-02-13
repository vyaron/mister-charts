# Plan 12: Save to Gallery

## Overview
Add a "Save" button that saves the current chart to localStorage and displays all saved charts in the Gallery page with options to delete, download, and reload into the editor.

## Features

### 1. Save Button
- Add save icon button to `.chart-actions` (next to Preview/Download)
- On click: saves current chart state + thumbnail image to localStorage
- Generate unique ID for each saved chart
- Show brief confirmation (optional user-msg)

### 2. Gallery Page
- Display saved charts as cards in a grid
- Each card shows:
  - Thumbnail image (PNG snapshot)
  - Chart title
  - Date saved
  - Action buttons: Edit, Download, Delete

### 3. Gallery Card Actions
- **Edit**: Load chart data back into editor, navigate to editor page
- **Download**: Open download modal (same as editor) or direct download
- **Delete**: Remove from localStorage with confirmation

## Data Structure

```javascript
// localStorage key: 'chartDB'
// Value: JSON array of saved charts
{
  id: 'chart_1234567890',
  title: 'Elections Results',
  type: 'bars',
  style: {...},
  valueType: '...',
  terms: [...],
  thumbnail: 'data:image/png;base64,...', // canvas.toDataURL()  
  savedAt: '2026-02-13T14:30:00Z',  
}
```

## Implementation Steps

### Step 1: Gallery Service
Create `js/services/gallery.service.js`:
- `getSavedCharts()` - returns array from localStorage
- `saveChart(chartData, thumbnail)` - adds new chart, returns the saved chart (with id)
- `deleteChart(id)` - removes chart by id
- `getChartById(id)` - returns single chart

### Step 2: Save Button
- Add button to HTML `.chart-actions`
- Add `onSaveChart()` handler in editor.controller.js
- Generate thumbnail from canvas
- Call gallery service to save

### Step 3: Gallery Controller
Create `js/controllers/gallery.controller.js`:
- `renderGallery()` - renders all saved chart cards
- `onEditChart(id)` - loads chart into editor
- `onDeleteChart(id)` - deletes with confirmation
- `onDownloadChart(id)` - downloads as GIF/PNG

### Step 4: Gallery Card UI
- CSS for gallery grid layout
- Card styling with thumbnail, title, actions
- Hover effects on cards

### Step 5: Wire Up Navigation
- Call `renderGallery()` when navigating to gallery page
- Update `navigateTo()` in main.js

## Files to Create/Modify

**Create:**
- `js/services/gallery.service.js`
- `js/controllers/gallery.controller.js`
- `css/cmps/gallery.css`

**Modify:**
- `index.html` - Add save button, update gallery section
- `js/main.js` - Wire up gallery controller and handlers
- `css/main.css` - Import gallery.css
- `js/controllers/editor.controller.js` - Add onSaveChart handler

## Questions
1. Should saving show a success message?
Yes
2. Max number of saved charts to keep?
No
3. Should Edit button replace current editor data or prompt if unsaved?
Replace