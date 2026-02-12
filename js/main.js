import {editorController} from './controllers/editor.controller.js'

window.app = {
  onSelectChartType: editorController.onSelectChartType,
  onUpdateTerm: editorController.onUpdateTerm,
  onAddTerm: editorController.onAddTerm,
  onRemoveTerm: editorController.onRemoveTerm,
  onInit,
  navigateTo
}




function onInit() {
  editorController.renderEditor()
}

function navigateTo(page) {
  document.querySelector('.page.active').classList.remove('active')
  document.querySelector(`.page.${page}-page`).classList.add('active')
}