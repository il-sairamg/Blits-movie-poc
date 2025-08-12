import Blits from '@lightningjs/blits'
import Button from '../components/Button'

export default Blits.Component('MovieDetails', {
  components: {
    Button,
  },
  template: `
    <Element w="1920" h="1080" color="#1e293b">
      
      <!-- Movie Details -->
      <Element :show="$$appState.selectedMovie" x="200" y="150">
        
        <!-- Movie Poster Image -->
        <Element w="500" h="500" :src="$$appState.selectedMovie?.poster" :effects="[$shader('radius', {radius: 30})]"  />
        
        <!-- Movie Info (Right side of poster) -->
        <Element x="550" y="0">
          
          <!-- Movie Title -->
          <Text size="48" color="#ffffff" :content="$$appState.selectedMovie?.title || 'No Title'" />
          
          <!-- Movie Year and Genre -->
          <Text y="80" size="24" color="#94a3b8" :content="($$appState.selectedMovie?.year || '') + ' • ' + ($$appState.selectedMovie?.genre || '')" />
          
          <!-- Movie Rating -->
          <Text y="120" size="20" color="#fbbf24" :content="'⭐ ' + ($$appState.selectedMovie?.rating || 'N/A')" />
          
          <!-- Movie Description -->
          <Text y="170" size="18" color="#e2e8f0" 
                :content="$$appState.selectedMovie?.description || 'No description available'" />
          
          <!-- Play Button -->
          <Button y="270" buttonText="▶ Play Movie" textAlign="center" />
                
          <!-- Instructions -->
          <Text y="350" size="16" color="#94a3b8" content="Press Enter to play • Press Backspace to go back" />
        </Element> 
        
      </Element>

      <!-- No Movie Selected -->
      <Element :show="!$$appState.selectedMovie" y="400" x="960" mount="{x: 0.5}">
        <Text size="32" color="#ffffff" content="No movie selected" />
        <Text y="50" size="18" color="#94a3b8" content="Press Backspace to go back to movies" />
      </Element>

    </Element>
  `,

  state() {
    return {
      focused: true,
    }
  },
  props: ['buttonText', 'textAlign'],
  hooks: {
    focus() {
      this.focused = true
    },
  },

  input: {
    enter() {
      if (this.$appState.selectedMovie) {
        this.$router.to('/video/' + this.$appState.selectedMovie.id)
        return true
      }
    },

    back() {
      this.$router.back()
      return true
    },
  },
})
