import Blits from '@lightningjs/blits'
import MovieCard from '../components/MovieCard.js'

export default Blits.Component('Movies', {
  components: {
    MovieCard,
  },
  template: `
    <Element w="1920" h="1080" color="#0f172a">
      

      <!-- Loading Indicator -->
      <Element :alpha.transition="{value: $$appState.moviesLoading ? 1 : 0, duration: 300}"
               y="400" x="960" mount="{x: 0.5}">
        <Text size="32" color="#94a3b8" content="Loading movies..." />
      </Element>

      <!-- Movie Cards Container -->
      <Element x="60"
               :y.transition="{ value: 220 - Math.max(0, Math.floor($focused / 5) - 1) * 520, duration: 250 }"
               :alpha.transition="{value: $$appState.moviesLoading ? 0 : 1, duration: 300}">
        <MovieCard 
          :for="(movie, index) in $$appState.movies" 
          :key="$movie.id"
          :x="($index % 5) * 360" 
          :ref="'card' + $index" 
          :y="Math.floor($index / 5) * 510"
          :movie="$movie" 
          :focused="$focused === $index"
          :range="{from: 0, to: $range + $buffer}"
        />
      </Element>

      <!-- Top overlay to keep header area clean while grid scrolls underneath -->
      <Element y="0" w="1920" h="180" color="#0f172a" />

      <!-- Header (drawn last so it stays on top) -->
      <Element y="60">
        <Text size="60" color="#ffffff" x="960" mount="{x: 0.5}" content="Featured Movies" />
      </Element>

      <!-- Navigation Instructions (on top) -->
      <Element y="140">
        <Text x="50" size="18" color="#ffffff" content="Use Arrow Keys to Navigate | Enter to Select" />
        <Text x="50" y="25" size="16" color="#94a3b8"
              :content="'Selected: ' + ($focused + 1) + ' of ' + $$appState.movies.length" />
      </Element>
    </Element>
  `,
  state() {
    return {
      focused: 0,
      page: 0,
      pageSize: 20,
      hasMore: true,
      range: 0,
      buffer: 15,
    }
  },

  hooks: {
    ready() {
      // Fetch first page if not already loaded
      if (!this.$appState.movies || this.$appState.movies.length === 0) {
        this.fetchMovies(0)
      }
    },

    focus() {
      // Reset focus index when this page gains focus
      this.focused = 0
    },
  },

  input: {
    left() {
      if (this.focused % 5 > 0) {
        this.focused--
      }
      return true
    },
    right() {
      if (this.focused % 5 < 4 && this.focused < this.$appState.movies.length - 1) {
        this.focused++
      }
      // Do not decrement range when going back; only grow ahead (per docs)
      this.$setTimeout(() => {
        if (this.focused > this.range) this.range = this.focused
      })
      this.maybeLoadMore()
      return true
    },
    up() {
      if (this.focused >= 5) {
        this.focused -= 5
      }
      return true
    },
    down() {
      if (this.focused + 5 < this.$appState.movies.length) {
        this.focused += 5
      }
      this.$setTimeout(() => {
        if (this.focused > this.range) this.range = this.focused
      })
      this.maybeLoadMore()
      return true
    },
    enter() {
      if (this.$appState.movies && this.$appState.movies[this.focused]) {
        const movie = this.$appState.movies[this.focused]
        // Force a fresh state change even if the same movie is picked twice in a row
        this.$appState.selectedMovie = null
        this.$appState.selectedMovie = movie
        setTimeout(() => {
          this.$router.to(`/movie/${movie.id}`)
        }, 0)
        // Promise.resolve().then(() => {
        //   this.$appState.selectedMovie = movie
        //   this.$router.to(`/movie/${movie.id}`)
        // })
        return true
      }
      return false
    },
    back() {
      // Go back in navigation history rather than reloading
      // this.$router.back()
      this.$router.to('/')
      return true
    },
  },

  computed: {
    // Expose range and buffer to template as $range/$buffer (Blits auto-exposes state)
  },

  methods: {
    async fetchMovies(nextPage = 0) {
      try {
        this.$appState.moviesLoading = true
        const start = nextPage * this.pageSize
        const url = `https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=${this.pageSize}`
        const response = await fetch(url)
        const data = await response.json()

        const mapped = data.map((item, index) => ({
          id: item.id + start,
          title: `${item.title.charAt(0).toUpperCase() + item.title.slice(1, 25)}...`,
          poster: `https://picsum.photos/280/400?random=${item.id + start}`,
          year: '2023',
          genre: [
            'Action',
            'Drama',
            'Comedy',
            'Thriller',
            'Sci-Fi',
            'Horror',
            'Romance',
            'Adventure',
            'Mystery',
            'Fantasy',
          ][index % 10],
          rating: (7.0 + Math.random() * 2).toFixed(1),
          description: item.body,
        }))

        if (nextPage === 0) {
          this.$appState.movies = mapped
        } else {
          this.$appState.movies = [...this.$appState.movies, ...mapped]
        }

        this.page = nextPage
        this.hasMore = data.length === this.pageSize

        this.$appState.moviesLoading = false
      } catch (error) {
        console.error('Error fetching movies:', error)
        // Fallback movies...
        this.$appState.movies = [
          {
            id: 1,
            title: 'Avatar: The Way of Water',
            poster: 'https://picsum.photos/280/400?random=1',
            year: '2022',
            genre: 'Sci-Fi',
            rating: '7.6',
            description:
              'Set more than a decade after the events of the first film, Avatar: The Way of Water begins to tell the story of the Sully family.',
          },
          {
            id: 2,
            title: 'Top Gun: Maverick',
            poster: 'https://picsum.photos/280/400?random=2',
            year: '2022',
            genre: 'Action',
            rating: '8.3',
            description:
              'After thirty years, Maverick is still pushing the envelope as a top naval aviator.',
          },
          {
            id: 3,
            title: 'Black Panther',
            poster: 'https://picsum.photos/280/400?random=3',
            year: '2022',
            genre: 'Action',
            rating: '6.9',
            description:
              'The people of Wakanda fight to protect their home from intervening world powers.',
          },
          {
            id: 4,
            title: 'The Batman',
            poster: 'https://picsum.photos/280/400?random=4',
            year: '2022',
            genre: 'Action',
            rating: '7.8',
            description:
              'When a sadistic serial killer begins murdering key political figures in Gotham.',
          },
          {
            id: 5,
            title: 'Doctor Strange',
            poster: 'https://picsum.photos/280/400?random=5',
            year: '2022',
            genre: 'Fantasy',
            rating: '6.9',
            description: 'Doctor Strange teams up with a mysterious teenage girl from his dreams.',
          },
        ]
        this.$appState.moviesLoading = false
        this.hasMore = false
      }
    },

    maybeLoadMore() {
      // Trigger next page fetch when focus reaches near the end
      const threshold = 10
      const lookAheadIndex = Math.max(this.focused, this.range)
      if (
        this.hasMore &&
        !this.$appState.moviesLoading &&
        this.$appState.movies.length - lookAheadIndex <= threshold
      ) {
        this.fetchMovies(this.page + 1)
      }
    },
  },
})
