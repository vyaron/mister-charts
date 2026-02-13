# Plan 10: Rectangles Chart

## Overview
Add a new chart type "Rectangles" - a horizontal proportional bar where colored rectangles sit side by side, each width representing its percentage of the total.

## Design (from reference image)
- Single horizontal bar divided into colored segments
- Each segment width = (value / total) * chartWidth
- Rounded corners on the outer edges (left of first, right of last)
- Legend below with colored circles, percentages, and labels
- Similar to a 100% stacked bar chart

## Animation
- Rectangles grow from left to right with staggered timing
- Each segment animates its width sequentially

## Implementation Steps

1. **Add chart type** to `gChartTypes` in chart.service.js
   - type: 'rectangles', name: 'Rectangles', icon: 'rectangle-horizontal'

2. **Add render case** in renderChart switch statement

3. **Implement `renderRectanglesChart(ctx, chart, progress)`**
   - Calculate total of all values
   - For each term, width = (value/total) * chartWidth
   - Draw rectangles side by side horizontally
   - First rect has rounded left corners
   - Last rect has rounded right corners
   - Apply staggered progress animation

## Files to Modify
- `js/services/chart.service.js` - Add chart type
- `js/controllers/editor.controller.js` - Add render function + switch case