<script setup lang="ts">
import Profile from "~/pages/events/profile.vue";
import {useUtils} from "~/composeables/useUtils";
// const sayHello = () => console.log('I am hello..!');
// sayHello();
const { sayHello } = useUtils();
sayHello();

const {$sayBye, $sayGreet} = useNuxtApp(); // plugins
$sayBye('Ryaan');
$sayGreet('Aariz');

const { data: home } = await useAsyncData(() => queryCollection('content').path('/').first())

useSeoMeta({
  title: home.value?.title,
  description: home.value?.description
})

// Fetch from API
// const { data } = await useFetch('/api/hello');
const data = await $fetch('/api/hello');
console.log('API Response', data);

</script>

<template>
  <div class="p-5">
    <ContentRenderer v-if="home" :value="home" />
    <h3 class="text-white font-bold p-3 pl-0 inline-flex">{{ $ucFirst('hello nuxt 3') }} <IconsBell/></h3>
    <img src="@/assets/dev.png" alt="My Dev">
    <h3 class="text-white font-bold p-3 pl-0" v-uppercase>Image From Public</h3>
    <img src="/bunny.jpeg" alt="Bunny Jpeg">
  </div>
  <Alert/>
</template>