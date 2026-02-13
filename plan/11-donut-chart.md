# Plan 11: Donut Chart

## Overview
Add a new chart type "Donut" - a circular chart with segments representing proportions, with a hole in the center.

## Design
- Circular chart divided into colored arc segments
- Each segment angle = (value / total) * 360°
- Hollow center (donut hole) - thick ring (~35% of radius)
- **Rounded caps** on segment ends (like stroke-linecap: round)
- Starts from top (12 o'clock = -π/2 radians)
- Legend below with colored circles, percentages, and labels

## Animation
- Similar to rectangles: first segment fills entire circle, then others animate on top
- Phase 1: First color fills the entire donut ring
- Phase 2: Other segments animate clockwise, one by one with rounded caps

## Questions

1. **Starting angle**: Should the chart start from top (12 o'clock)?
Yes
2. **Donut thickness**: How thick should the ring be relative to radius?
see reference

## Implementation Steps

1. **Add chart type** to `gChartTypes` in chart.service.js
   - type: 'donut', name: 'Donut', icon: 'circle-dashed' (or similar)

2. **Add render case** in renderChart switch statement

3. **Implement `renderDonutChart(ctx, chart, progress)`**
   - Calculate total of all values
   - For each term, angle = (value/total) * 2π
   - Draw arc segments using ctx.arc with inner/outer radius
   - Apply two-phase animation like rectangles

## Files to Modify
- `js/services/chart.service.js` - Add chart type
- `js/controllers/editor.controller.js` - Add render function + switch case