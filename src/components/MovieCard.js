import Blits from '@lightningjs/blits'

export default Blits.Component('MovieCard', {
  template: `
    <Element w="280" h="420" :scale.transition="{value: $focused ? 1.05 : 1.0, duration: 300}">
      <!-- Focus Border (Behind) -->
      <Element
        w="290"
        h="430"
        x="-5"
        y="-5"
        color="#3b82f6"
        :alpha.transition="{value: $focused ? 1 : 0, duration: 300}"
        :effects="[$shader('radius', {radius: 16})]"
      />
    
      <!-- Card Background -->
      <Element w="280" h="420" color="#1e293b" :effects="[$shader('radius', {radius: 12})]" />
    
      <!-- Movie Poster Area -->
      <Element x="10" y="10" w="260" h="280" color="#374151" :effects="[$shader('radius', {radius: 8})]">
        <!-- Poster Image -->
        <Element w="260" h="280" :src="$movie.poster" :effects="[$shader('radius', {radius: 8})]" />
      </Element>
    
      <!-- Movie Info Container with clipping -->
      <Element y="300" x="15" w="250" h="110">
        <!-- Title -->
        <Text size="22" color="#ffffff" :content="$movie.title" maxwidth="240" maxlines="1" />
    
        <!-- Year and Genre -->
        <Text y="35" size="16" color="#94a3b8" :content="$movie.year + ' • ' + $movie.genre" maxwidth="240" maxlines="1" />
    
        <!-- Rating -->
        <Element y="57">
          <Text size="18" color="#fbbf24" content="★" />
          <Text size="16" color="#ffffff" :content="$movie.rating" />
        </Element>
    
        <!-- Focus Indicator -->
        <Element y="78" :alpha.transition="{value: $focused ? 1 : 0, duration: 300}">
          <Text size="14" color="#3b82f6" content="▶ SELECTED" />
        </Element>
      </Element>
    </Element>
  `,

  props: ['movie', 'focused'],
})
