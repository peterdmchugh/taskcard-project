import { library, config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCircleXmark, faCircleCheck, faCirclePlus } from '@fortawesome/free-solid-svg-icons'

config.autoAddCss = false

library.add(faCircleXmark, faCircleCheck, faCirclePlus)

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('fa-icon', FontAwesomeIcon)
})