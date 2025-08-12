import Blits from '@lightningjs/blits'

export default Blits.Component('Home', {
  template: `
    <Element w="1920" h="1080" color="#1e293b">
      <Element x="560" y="300" mount="{x: 0.5, y: 0.5}">
        <Text size="80"  content="Welcome to Blits App" />
        <Element y="100">
          <Text 
            :for="(item, index) in $menuItems"
            :color="$selectedIndex === $index ? '#00ffff' : '#ffffff'"
            size="40" 
            :content="$item.label"
            :y="60 + $index * 60"
            align="left"
            :key="$item.route"
          />
        </Element>
      </Element>
    </Element>
  `,
  state() {
    return {
      selectedIndex: 0,
      menuItems: [
        {
          label: '▶ Go to Movies',
          route: '/movies',
          icon: '▶',
        },
        {
          label: '⚙ Go to Settings',
          route: '/settings',
          icon: '⚙',
        },
        {
          label: '🎥 Go to Video',
          route: '/video',
          icon: '🎥',
        },
      ],
    }
  },
  computed: {
    currentMenuItem() {
      return this.menuItems[this.selectedIndex]
    },
  },
  input: {
    up() {
      this.selectedIndex = (this.selectedIndex - 1 + this.menuItems.length) % this.menuItems.length
    },
    down() {
      this.selectedIndex = (this.selectedIndex + 1) % this.menuItems.length
    },
    back() {
      this.$router.to('/')
    },
    enter() {
      this.$router.to(this.currentMenuItem.route)
    },
  },
})
