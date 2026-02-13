import { utilService } from './util.service.js'

export const chartService = {
  getChart,
  getChartTypes,
  setChartType,
  setChartTitle,
  setChartFont,
  setValueType,
  addTerm,
  updateTerm,
  removeTerm,
}

const gChartTypes = [
  {
    type: 'bars',
    name: 'Bars',
    icon: 'chart-column'
  },
  {
    type: 'circles',
    name: 'Circles',
    icon: 'circle-dot'
  },
  {
    type: 'rectangles',
    name: 'Rectangles',
    icon: 'rectangle-horizontal'
  },
  {
    type: 'donut',
    name: 'Donut',
    icon: 'circle-dashed'
  },
]


var gChart = {
  type: 'bars',
  title: 'Elections Results',
  style: {
    font: 'Arial',
    fontSize: '45px',
    backgroundColor: 'transparent',
  },
  valueType: 'value', // percent
  terms: [
    _createTerm(0),
    _createTerm(1),
  ],
}

window.gChart = gChart

function getChart() {
  return gChart
}

function getChartTypes() {
  return gChartTypes
}

function setChartType(type) {
  gChart.type = type
}

function setChartTitle(title) {
  gChart.title = title
}

function setChartFont(font) {
  gChart.style.font = font
}

function setValueType(type) {
  gChart.valueType = type
}

function addTerm() {
  if (gChart.terms.length >= 5) return
  gChart.terms.push(_createTerm(gChart.terms.length))
}

function _createTerm(idx) {
  return {
    label: '',
    value: 1,
    color: utilService.getNextChartColor(idx)
  }
}

function updateTerm(idx, key, val) {
  gChart.terms[idx][key] = val
}
function removeTerm(idx) {
  if (gChart.terms.length <= 2) return
  gChart.terms.splice(idx, 1)
}