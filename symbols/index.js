import { create } from 'smbls'
import state from './state.js'
import * as components from './components/index.js'
import pages from './pages/index.js'
import designSystem from './designSystem/index.js'
import app from './app.js'

create(app, {
  state,
  components,
  pages,
  designSystem
})
