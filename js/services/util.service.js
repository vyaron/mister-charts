export const utilService = {
    getNextChartColor,
    getChartColors,
    getFonts,
}

const gChartColors = ['#a8d5e5', '#7ec8e3', '#5ab4d4', '#3a9fc5', '#235e7b']
const gFonts = ['Arial', 'Space Grotesk', 'Roboto', 'Open Sans', 'Lato']

function getNextChartColor(idx) {
    return gChartColors[idx % gChartColors.length]
}

function getChartColors() {
    return gChartColors
}

function getFonts() {
    return gFonts
}
