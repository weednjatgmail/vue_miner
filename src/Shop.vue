<script setup>
import { computed, reactive } from 'vue';
import { AppState } from './AppState.js';
import { cheeseService } from './services/CheeseService.js';


function buyUpgrade() {


}


const clickUpgrades = computed(() => AppState.clickUpgrades)


const autoUpgrades = computed(() => AppState.autoUpgrades)


</script>

<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-6">
                <p class="fw-bold">Click Upgrades</p>
                {{ clickUpgrades }}
            </div>
            <div class="col-6">
                <p class="fw-bold">Auto Upgrades</p>
                {{ autoUpgrades }}
            </div>
        </div>
    </div>

    <button v-for="upgrade in clickUpgrades" :key="upgrade.id"> Buy {{ upgrade.name }} Upgrade </button>


</template>