<template>
  <ul class="mt-10">
    <h1 v-if="noBlogs" class="text-center mt-24 text-5xl">
      No Blogs Yet, Fill the Form and
      <span
        class="underline text-[#5a189a] hover:text-[#9d4edd] hover:no-underline active:text-[#e0aaff] font-semibold"
        ><router-link to="/newBlog">Add More</router-link></span
      >.
    </h1>
    <li
      v-else
      v-for="blog in blogs"
      :key="blog.id"
      class="flex justify-between px-2 py-3 border-2 items-center rounded-lg mb-6 border-[#5a189a] container mx-auto"
    >
      <div class="">
        <h1 class="text-4xl font-semibold text-[#5a189a]">{{ blog.title }}</h1>
        <p class="mt-2 font-medium text-xl text-[#9d4edd]">
          {{ blog.description }}
        </p>
      </div>
      <form>
        <button
          class="bg-[#5a189a] text-[#f2f0f7] px-2 cursor-pointer py-3 w-fit text-xl font-medium rounded-lg hover:bg-[#9d4edd] active:bg-[#e0aaff]"
          @click="deleteBlog(blog._id)"
        >
          Delete
        </button>
      </form>
    </li>
  </ul>
</template>

<script setup>
import { ref } from "vue";
import { onMounted } from "vue";

const blogs = ref([]);
const noBlogs = ref(false);

async function deleteBlog(id) {
  await fetch(`/api/blogs/${id}`, { method: "DELETE" });
  blogs.value = blogs.value.filter((blog) => blog._id !== id);
}

onMounted(async () => {
  const res = await fetch("/api/blogs");
  blogs.value = await res.json();
  if (blogs.value.length === 0) {
    noBlogs.value = true;
  }
});
</script>
