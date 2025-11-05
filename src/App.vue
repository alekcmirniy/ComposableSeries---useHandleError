<script setup lang="ts">
const throwNewError = () => {
  throw new Error("Experimental");
}
</script>

<template>
  <button class="default-button" @click="throwNewError">Do an ERROR!</button>
</template>

<style scoped></style>
