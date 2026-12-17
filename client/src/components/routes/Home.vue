<template>
  <ul>
    <h1 v-if="noBlogs">No Blogs Yet, Fill the Form to add More.</h1>
    <li v-else v-for="blog in blogs" :key="blog.id">
      <h1>{{ blog.title }}</h1>
      <p>{{ blog.description }}</p>
      <form>
        <button @click="deleteBlog(blog._id)">Delete</button>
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
