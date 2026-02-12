export const chartService = {
  getChart,
  getChartTypes,
  setChartType,
  addTerm,
  updateTerm,
  removeTerm,
}

const gChartTypes = [
  {
    type: "column",
    name: "Column Chart",
    icon: "chart-column"
  },
  {
    type: "line",
    name: "Line Chart",
    icon: "chart-line"
  }
]


var gChart = {
  type: "column",
  title: "Elections Results",
  style: {
    font: "Arial",
    fontSize: "45px",
    backgroundColor: "transparent",
  },
  valueType: "value", // percent
  terms: [
    {
      label: "",
      value: 1,
      color: "#235e7b",
    },
    {
      label: "",
      value: 2,
      color: "#11227b",
    },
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

function addTerm() {}
function updateTerm(idx, key, val) {
  gChart.terms[idx][key] = val
}
function removeTerm(idx) {}