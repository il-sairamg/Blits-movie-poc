import Blits from '@lightningjs/blits'

export default Blits.Component('Settings', {
  template: `
    <Element w="1920" h="1080" color="#1e293b">
      <Element x="960" y="540" mount="{x: 0.5, y: 0.5}">
        <Text size="60" align="center" content="⚙ Settings Page" />
        <Text 
          size="30" 
          align="center" 
          content="Configure your app settings here" 
          y="100"
          color="#ffffffcc"
        />
        <Text 
          size="24" 
          align="center" 
          content="Press Back or Left to return to Home" 
          y="200"
          color="#ffffffaa"
        />
      </Element>
    </Element>
  `,
  input: {
    back() {
      this.$router.to('/')
    },
    left() {
      this.$router.to('/')
    },
  },
})
