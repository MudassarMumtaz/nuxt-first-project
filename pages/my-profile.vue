<script setup>
// const { data: content } = await useAsyncData(() => queryCollection('data').path('/data1').first())
// const { data: content } = await useAsyncData('data1', () =>
//     queryContent('data/data1').findOne()
// )
// const { data: content } = await useAsyncData('data1', () =>
//     queryContent('data1').findOne()
// )

// const { data: author } = await useAsyncData('data1', () => {
//   return queryCollection('data').findOne()
// })

const { data: data } = await useAsyncData(() => queryCollection('data').path('/data1').first())
</script>
<template>
  <div>
    <div class="border border-red-500">
      <div v-if="data">
      <h1>Content Information From JSON</h1>
      <p>{{ data.title }}</p>
      <p>{{ data.description }}</p>
<!--      <ContentRenderer v-if="data" :value="data" />-->
      </div>
    </div>
    <h1 v-uppercase>My Profile</h1>
    <ProfilePerson/>
  </div>
</template>