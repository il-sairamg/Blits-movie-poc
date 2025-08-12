import Blits from '@lightningjs/blits'

import Movies from './pages/Movies.js'
import MovieDetails from './pages/MovieDetails.js'
// import VideoPlayer from './pages/VideoPlayer.js'
import Home from './pages/Home.js'
import Settings from './pages/Settings.js'

export default Blits.Application({
  template: `
    <Element w="1920" h="1080" color="#0f172a">
      <RouterView />
    </Element>
  `,
  routes: [
    { path: '/', component: Home },
    { path: '/movies', component: Movies },
    { path: '/settings', component: Settings },
    { path: '/movie/:id', component: MovieDetails },
    // { path: '/video/:id', component: VideoPlayer },
  ],
})
