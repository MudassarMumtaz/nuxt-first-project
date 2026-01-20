<template>
  <div>
<!--    <NuxtRouteAnnouncer />-->
<!--    <NuxtWelcome />-->
    <NuxtLayout>
      <header>
        <ul class="flex gap-4 list-none">
          <li class="px-1 font-bold">
            <NuxtLink to="/">Home</NuxtLink>
          </li>
          <li class="px-1 font-bold">
            <NuxtLink to="/events">Event</NuxtLink>
          </li>
          <li class="px-1 font-bold">
            <NuxtLink to="/my-profile">Profile</NuxtLink>
          </li>
          <li class="px-1 font-bold">
            <NuxtLink to="/my-custom-lay">Custom</NuxtLink>
          </li>
          <li class="px-1 font-bold">
            <NuxtLink to="/products">Products</NuxtLink>
          </li>
        </ul>
      </header>
      <Header/>
      <NuxtPage/>
    </NuxtLayout>
  </div>
</template>
<script setup lang="ts">
</script>