# Mister Charts

Create beautiful animated charts and export them as GIFs - inspired by Google's Data GIF Maker.

**[Live Demo →](https://vyaron.github.io/mister-charts/)**

![Mister Charts](https://img.shields.io/badge/Made%20with-Vanilla%20JS-yellow)

## Features

- **Multiple Chart Types** - Bars, circles, rectangles, and donut charts
- **Smooth Animations** - Eye-catching animated transitions
- **Customizable** - Edit titles, colors, fonts, and values
- **Export Options** - Download as animated GIF or static PNG
- **Gallery** - Save charts locally and manage your collection

## Chart Types

| Type | Description |
|------|-------------|
| Bars | Vertical rounded bar chart |
| Circles | Proportional filled circles |
| Rectangles | Horizontal stacked segments |
| Donut | Circular ring with rounded caps |

## Tech Stack

- Vanilla HTML, CSS, JavaScript (ES Modules)
- Canvas API for rendering
- gif.js for GIF generation
- LocalStorage for persistence
- Lucide icons

## Getting Started

1. Clone the repository
2. Open `index.html` in a browser (or use a local server)
3. Create your chart and export!

## Project Structure

```
├── index.html
├── css/
│   ├── main.css
│   ├── setup/          # Variables, typography
│   ├── basics/         # Layout, buttons, helpers
│   └── cmps/           # Component styles
├── js/
│   ├── main.js
│   ├── controllers/    # MVC controllers
│   └── services/       # Business logic
└── plan/               # Development notes
```

## License

MIT
