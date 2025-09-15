//JS
<script setup>
  import {computed, ref} from 'vue'
  import {AppState} from './AppState.js'


const cheese = ref(0)

</script>


//HTML


<template>

<h2> {{cheese}} </h2>


<img @click="cheese++" src = 'https://www.eatingwell.com/thmb/jb_PGPoXL4KRwDOincbC0x3d_Go=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/The-6-Best-High-Protein-Cheeses-According-to-a-Dietitian-52a8fac8a57b4e4daf6f0ce22b27bba4.jpg' alt = 'cheese' >


</template>



//Styles

<style lang ="scss">
@import "./assets/scss/main.scss"; 

</style>




