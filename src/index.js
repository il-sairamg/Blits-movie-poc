import Blits from '@lightningjs/blits'
import { appState } from '@lightningjs/blits/plugins'
import App from './App.js'

// Register Global App State plugin with initial movie state
Blits.Plugin(appState, {
  movies: [],
  selectedMovie: null,
  moviesLoading: false,
})

Blits.Launch(App, 'app', {
  w: 1920,
  h: 1080,
  debugLevel: 1,
  defaultFont: 'lato',
  fonts: [
    {
      family: 'lato',
      type: 'msdf',
      file: 'fonts/Lato-Regular.ttf',
    },
    {
      family: 'raleway',
      type: 'msdf',
      file: 'fonts/Raleway-ExtraBold.ttf',
    },
    {
      family: 'opensans',
      type: 'web',
      file: 'fonts/OpenSans-Medium.ttf',
    },
  ],
})
