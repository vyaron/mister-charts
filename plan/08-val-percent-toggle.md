# Value/Percent Toggle ✅

## Feature
Add a toggle switch to switch between showing values or percentages on the chart.

## UI Design
- Same line as "Add variable" button
- Toggle aligned to the right
- Pill-shaped toggle with two options: "%" and "123" (from screenshot)
- Left option = percent, Right option = value

## HTML Structure
Wrap "Add variable" button and toggle in a flex container with `justify-content: space-between`:

```html
<div class="terms-actions">
  <button class="add-term-btn">Add variable <i data-lucide="plus"></i></button>
  <div class="value-toggle">
    <button class="toggle-option" data-mode="percent">%</button>
    <button class="toggle-option active" data-mode="value">123</button>
  </div>
</div>
```

## CSS
- `.terms-actions` - flex, space-between, align-items center
- `.value-toggle` - pill shape with border-radius, gray background, flex
- `.toggle-option` - padding, no bg by default
- `.toggle-option.active` - white background, rounded

## Data
Uses existing `valueType: 'value'` or `'percent'` in gChart (chart.service.js)

## Functions implemented
- `chart.service.js`: `setValueType(type)`
- `editor.controller.js`: `onToggleValueMode(mode)`, legend shows percentages when valueType is 'percent'

## Questions
1. Where should percentages be displayed - on the bars/points, in the legend, or both?
Answer: in the legend
2. Should percentages be calculated as % of total or % of max value?
Answer: % of total