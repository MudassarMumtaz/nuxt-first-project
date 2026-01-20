<script setup>
  const myRoute = useRoute();
  console.log('myRoute', myRoute.params.id);

  // const nxtApp = useNuxtApp();
  // console.log('nxtApp', nxtApp);
</script>
<template>
  <div>
    Events By Route ID: {{ $route.params.id }}
  </div>
</template>
<script setup lang="ts">
</script>