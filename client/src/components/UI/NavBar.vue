<template>
  <div class="w-full mt-2 container mx-auto">
    <div class="flex items-center justify-between">
      <h1 class="text-[#5a189a] text-6xl font-bold">
        <router-link to="/">Amr's Blog</router-link>
      </h1>
      <nav class="flex space-x-3 text-[#5a189a] font-medium text-xl">
        <router-link
          class="hover:text-[#9d4edd] underline hover:no-underline active:text-[#e0aaff]"
          to="/"
          >Blogs</router-link
        >
        <router-link
          class="hover:text-[#9d4edd] underline hover:no-underline active:text-[#e0aaff]"
          to="/newBlog"
          >Add your Blog</router-link
        >
        <router-link
          class="hover:text-[#9d4edd] underline hover:no-underline active:text-[#e0aaff]"
          to="/about"
          >About</router-link
        >
      </nav>
    </div>
  </div>
</template>
