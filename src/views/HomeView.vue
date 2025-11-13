<template>
  <div id="app">
    <BannerComponents />
    <BannerimagenComponents/>
    <OfertasComponents/>
    <RepuestosComponents/>
    <BateriasComponents/>
    <NuevasCategoComponents/>
    <footerComponents/>
  </div>
</template>

<script setup>
import BannerComponents from '@/components/BannerComponents.vue'
import BannerimagenComponents from '@/components/BannerimagenComponents.vue';
import OfertasComponents from '@/components/OfertasComponents.vue';
import RepuestosComponents from '@/components/RepuestosComponents.vue';
import BateriasComponents from '@/components/BateriasComponents.vue';
import NuevasCategoComponents from '@/components/NuevasCategoComponents.vue';
import footerComponents from '@/components/footerComponents.vue';
</script>

<style scoped>
body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
}
</style>
