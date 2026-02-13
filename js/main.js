import {editorController} from './controllers/editor.controller.js'
import {galleryController} from './controllers/gallery.controller.js'

window.app = {
  onSelectChartType: editorController.onSelectChartType,
  onUpdateTerm: editorController.onUpdateTerm,
  onAddTerm: editorController.onAddTerm,
  onRemoveTerm: editorController.onRemoveTerm,
  onToggleColorPicker: editorController.onToggleColorPicker,
  onSelectColor: editorController.onSelectColor,
  onOpenColorPicker: editorController.onOpenColorPicker,
  onCloseColorPicker: editorController.onCloseColorPicker,
  onUpdateChartTitle: editorController.onUpdateChartTitle,
  onUpdateChartFont: editorController.onUpdateChartFont,
  onToggleValueMode: editorController.onToggleValueMode,
  onPreview: editorController.onPreview,
  onShowDownloadModal: editorController.onShowDownloadModal,
  onCloseDownloadModal: editorController.onCloseDownloadModal,
  onDownloadGIF: editorController.onDownloadGIF,
  onDownloadPNG: editorController.onDownloadPNG,
  onSaveChart: editorController.onSaveChart,
  onEditChart: galleryController.onEditChart,
  onDeleteChart: galleryController.onDeleteChart,
  onDownloadChart: galleryController.onDownloadChart,
  onInit,
  navigateTo
}




function onInit() {
  editorController.renderEditor()
}

function navigateTo(page) {
  document.querySelector('.page.active').classList.remove('active')
  document.querySelector(`.page.${page}-page`).classList.add('active')
  
  if (page === 'gallery') {
    galleryController.renderGallery()
  }
  if (page === 'home') {
    lucide.createIcons()
  }
  if (page === 'editor') {
    editorController.onPreview()
  }
}