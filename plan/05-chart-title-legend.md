# Chart Title & Legend Plan

## Overview
Add chart title at the top of the canvas and a legend at the bottom showing term labels with their colors.

## Current State
- Canvas height: 300px (in CSS)
- Chart renders edge-to-edge (using 80% of canvas height for bars)
- No title or legend rendered

## Target Layout
```
+----------------------------------+
|         Chart Title              |  <- ~40px for title
|                                  |
|      +----+                      |
|      |    |  +----+              |
|      |    |  |    |  +----+      |  <- Chart area (~300px)
|      |    |  |    |  |    |      |
+------+----+--+----+--+----+------+
|  [■] Label1  [■] Label2  [■]...  |  <- ~40px for legend
+----------------------------------+
```
Canvas total height: ~420px

## Implementation Steps

### 1. Update CSS (editor.css)
Increase canvas height:
```css
canvas {
    height: 420px;
}
```

### 2. Update renderChart() to set canvas dimensions
Set actual pixel dimensions (not just CSS):
```javascript
ctx.canvas.width = ctx.canvas.offsetWidth
ctx.canvas.height = 420
```

### 3. Create helper function renderChartTitle(ctx, chart)
```javascript
function renderChartTitle(ctx, chart) {
    ctx.fillStyle = '#333'
    ctx.font = 'bold 18px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(chart.title, ctx.canvas.width / 2, 30)
}
```

### 4. Create helper function renderChartLegend(ctx, chart)
```javascript
function renderChartLegend(ctx, chart) {
    const legendY = ctx.canvas.height - 15
    const totalWidth = chart.terms.length * 100 // estimate
    let startX = (ctx.canvas.width - totalWidth) / 2
    
    chart.terms.forEach((term, idx) => {
        // Draw color square
        ctx.fillStyle = term.color
        ctx.fillRect(startX, legendY - 10, 12, 12)
        
        // Draw label text
        ctx.fillStyle = '#333'
        ctx.font = '12px Arial'
        ctx.textAlign = 'left'
        ctx.fillText(term.label || `Term ${idx + 1}`, startX + 16, legendY)
        
        startX += 100 // move to next item
    })
}
```

### 5. Update renderColumnChart and renderLineChart
- Adjust chart area to leave space for title (top 50px) and legend (bottom 50px)
- Chart draws between y=50 and y=canvas.height-50

### 6. Call renderChartTitle and renderChartLegend in renderChart()
After clearing canvas:
```javascript
renderChartTitle(ctx, chart)
// ... render chart type ...
renderChartLegend(ctx, chart)
```

## Decisions
- **Legend layout**: Centered
- **Long labels**: Wrap to next line if needed

## extra points
- wrap the term on the canvas after 10 chars
- set canvas width based on parent container
