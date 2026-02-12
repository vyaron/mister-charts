export const utilService = {
    getNextChartColor,
    getChartColors,
}

const gChartColors = ['#a8d5e5', '#7ec8e3', '#5ab4d4', '#3a9fc5', '#235e7b']

function getNextChartColor(idx) {
    return gChartColors[idx % gChartColors.length]
}

function getChartColors() {
    return gChartColors
}
