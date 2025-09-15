//JS
<script setup>
import { computed } from 'vue'
import { AppState } from './AppState.js'
import { cheeseService } from './services/CheeseService.js'
import Shop from './Shop.vue'





// const cheese = ref(0)

function mineCheese() {
  cheeseService.mineCheese()

}

const cheese = computed(() => AppState.cheese)





</script>




<template>

  <h2> {{ cheese }} </h2>


  <img @click="mineCheese()"
    src="https://www.eatingwell.com/thmb/jb_PGPoXL4KRwDOincbC0x3d_Go=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/The-6-Best-High-Protein-Cheeses-According-to-a-Dietitian-52a8fac8a57b4e4daf6f0ce22b27bba4.jpg"
    alt="cheese">


  <Shop />

</template>





<style lang="scss">
@import "./assets/scss/main.scss";
</style>
