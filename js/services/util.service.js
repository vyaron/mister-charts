export const utilService = {
    getNextChartColor,
    getChartColors,
    getFonts,
}

const gChartColors = ['#8CB4FF', '#688FD9', '#6180BC', '#5B719A', '#52617E']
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
