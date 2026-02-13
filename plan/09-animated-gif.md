# Animated GIF Export & Preview

## Features
1. **Preview** - Play the animation on canvas using requestAnimationFrame
2. **Download GIF** - Export the chart as an animated GIF

## Library
Use **gif.js** - client-side GIF encoder (only needed for download)
- CDN: `https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.js`
- Also needs worker: `https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.worker.js`

## UI
- Add "Preview" button - plays animation on canvas
- Add "Download GIF" button - generates and downloads GIF
- Both buttons on the right side of the canvas like in the reference site
- Download button shows loading state while generating

## Animation Design
- Duration: ~1.5 seconds
- Easing: ease-out for natural feel
- Bars: grow from bottom up
- Circles: grow from center outward
- Legend: fade in with the bars/circles anomation
- Title: appears at start (static)

## Implementation Steps

### 1. Add gif.js to index.html
```html
<script src="https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.js"></script>
```

### 2. Update render functions to accept `progress` parameter
- `renderBarsChart(ctx, chart, progress)` - barHeight multiplied by progress
- `renderCirclesChart(ctx, chart, progress)` - radius multiplied by progress
- `renderChart(progress)` - passes progress to chart render function

### 3. Add Preview handler in editor.controller.js
```javascript
let animationId = null

function onPreview() {
  // Cancel any existing animation
  if (animationId) cancelAnimationFrame(animationId)
  
  const duration = 1500 // 1.5 seconds
  const startTime = performance.now()
  
  function animate(currentTime) {
    const elapsed = currentTime - startTime
    const rawProgress = Math.min(elapsed / duration, 1)
    const progress = easeOut(rawProgress)
    
    renderChart(progress)
    
    if (rawProgress < 1) {
      animationId = requestAnimationFrame(animate)
    } else {
      animationId = null
    }
  }
  
  animationId = requestAnimationFrame(animate)
}

function easeOut(t) {
  return 1 - Math.pow(1 - t, 3)
}
```

### 4. Add GIF generation service (gif.service.js)
```javascript
export const gifService = {
  createGIF
}

function createGIF(canvas, renderFrame) {
  return new Promise((resolve, reject) => {
    const gif = new GIF({
      workers: 2,
      quality: 10,
      width: canvas.width,
      height: canvas.height,
      workerScript: 'https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.worker.js'
    })
    
    const totalFrames = 45
    const frameDelay = 33 // ~30fps
    
    for (let i = 0; i <= totalFrames; i++) {
      const progress = easeOut(i / totalFrames)
      renderFrame(progress)
      gif.addFrame(canvas, { copy: true, delay: frameDelay })
    }
    
    // Add a few frames at the end holding final state
    for (let i = 0; i < 15; i++) {
      gif.addFrame(canvas, { copy: true, delay: frameDelay })
    }
    
    gif.on('finished', (blob) => resolve(blob))
    gif.on('error', reject)
    gif.render()
  })
}

function easeOut(t) {
  return 1 - Math.pow(1 - t, 3)
}
```

### 5. Add Download GIF handler in editor.controller.js
```javascript
async function onDownloadGIF() {
  const canvas = document.querySelector('canvas')
  const blob = await gifService.createGIF(canvas, (progress) => {
    renderChart(progress)
  })
  
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${chart.title || 'chart'}.gif`
  a.click()
  URL.revokeObjectURL(url)
}
```

### 6. Add buttons in HTML
```html
<div class="chart-actions">
  <button class="btn preview-btn" onclick="app.onPreview()">
    <i data-lucide="play"></i> Preview
  </button>
  <button class="btn download-gif-btn" onclick="app.onDownloadGIF()">
    <i data-lucide="download"></i> Download GIF
  </button>
</div>
```

## Questions
1. Should we show a progress indicator while generating?
Answer: Yes

2. Where should the download button be placed - below canvas or in a toolbar?
Answer: on the right of the canvas like in the reference site (3 buttons: Preview, Download, Add logo - implemented later)
3. Should we also support downloading as static PNG?
Answer: Yes, when clicking the download, show a modal with these 2 options
