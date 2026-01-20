<script setup lang="ts">
  import {useCounter} from "~/composeables/states";
  import {useCounterStore} from "~/stores/myStore";

  definePageMeta({
    layout: "custom",
    middleware: "auth2"
  });
  // Example Of Local
  // const counter = useState('counter', () => Math.round(Math.random() * 1000));

  // From global States
  const counter = useCounter();

  // Most of the time, you will want to initialize your state with data that resolves asynchronously. You can use the app.vue component with the callOnce util to do so
  // const websiteConfig = useState('config')
  // await callOnce(async () => {
  //   websiteConfig.value = await $fetch('https://my-cms.com/api/website-config')
  // })

  // Example Of Pinia
  const website = useWebsiteStore();
  await callOnce(website.fetch);

  const localPiniaStore = useCounterStore();
  console.log('localPiniaStore', localPiniaStore);

</script>
<template>
  <div class="custom-page text-white">
    Custom Index Page
  </div>
  <div class="pt-8 pb-8">
    <h1>Use State Managment Example From Local useState, From Pinia Fetching API && Pinia Local Store</h1>
    Counter: {{ counter }}
    <button @click="counter++" class="font-bold p-1 m-2 border">
      +
    </button>
    <button @click="counter--" class="font-bold p-1 m-2 border">
      -
    </button>
  </div>

  <div>
    <h1 class="font-semibold">Pinia Store</h1>
    <main>
      <h1>{{ website.name }}</h1>
      <p>{{ website.description }}</p>
    </main>
  </div>

  <div class="pt-8 pb-8">
    <h1> <b>Pinia Local Store</b> </h1>
    Pinia Name: {{ localPiniaStore.name }} <br />
    Pinia Counter: {{ localPiniaStore.count }} <br />
    Pinia Double Counter: {{ localPiniaStore.doubleCount }}
    <button @click="localPiniaStore.increment()" class="font-bold p-1 m-2 border">
      +
    </button>
  </div>

  <Alert/>
</template>