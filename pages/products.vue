<!--<script setup>-->
<!--const { data: products, error } = await useFetch('/api/products');-->
<!--console.log(toRaw(products.value));-->
<!--</script>-->

<!--<template>-->
<!--  <h1 class="text-2xl font-bold mb-4">Products</h1>-->
<!--    <div v-for="(product, index) in products.data" :key="index" class="mb-6 mb-5 border p-3 mt-5 mb-5">-->
<!--      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">-->
<!--          <img :src="product.image_url" :alt="product.productname" class="w-full h-48 object-cover mb-2" />-->
<!--          <h3 class="text-lg font-bold">{{ product.productname }}</h3>-->
<!--          <p class="text-gray-600">{{ product.description }}</p>-->
<!--      </div>-->
<!--    </div>-->
<!--</template>-->

<!--Way todo in client side only-->
<!--<script setup>-->
<!--const { data: products, error } = await useFetch('/api/products', {-->
<!--  transform: (_products) => _products.data-->
<!--});-->
<!--console.log(toRaw(products.value));-->
<!--</script>-->

<!--<template>-->
<!--  <h1 class="text-2xl font-bold mb-4">Products With Transform</h1>-->
<!--  <div v-for="(product, index) in products" :key="index" class="mb-6 mb-5 border p-3 mt-5 mb-5">-->
<!--    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">-->
<!--      <img :src="product.image_url" :alt="product.productname" class="w-full h-48 object-cover mb-2" />-->
<!--      <h3 class="text-lg font-bold">{{ product.productname }}</h3>-->
<!--      <p class="text-gray-600">{{ product.description }}</p>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->


<!--Way todo in Server side only-->
<script setup>
const { data: products, status, execute} = await useLazyFetch('/api/products', {
  transform: (_products) => _products.data,
});

// onMounted(() => {
//   execute()
// });

console.log('status', status);

</script>

<template>
  <Title>This is MD title</Title>
  <div v-if="status=='pending'">
    <p>Loading...</p>
  </div>
  <div v-else>
    <h1 class="text-2xl font-bold mb-4">Products With Transform {{ products?.length }}</h1>
    <div v-for="(product, index) in products" :key="index" class="mb-6 mb-5 border p-3 mt-5 mb-5">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <img :src="product.image_url" :alt="product.productname" class="w-full h-48 object-cover mb-2" />
        <h3 class="text-lg font-bold">{{ product.productname }}</h3>
        <p class="text-gray-600">{{ product.description }}</p>
      </div>
    </div>
  </div>
</template>