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
  <form @submit="addBlog">
    <label for="title">Blog Title</label>
    <input id="title" v-model="newTitle" name="title" type="text" />
    <label for="description">Blog Description</label>
    <textarea
      id="description"
      v-model="newDescription"
      name="description"
      type="text"
    />
    <button>Add Blog</button>
  </form>
</template>


<script setup>
import { ref } from "vue";
import { onMounted } from "vue";

const blogs = ref([]);
const newTitle = ref("");
const newDescription = ref("");
const noBlogs = ref(false);

async function addBlog() {
  const res = await fetch("/api/blogs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: newTitle.value,
      description: newDescription.value,
    }),
  });
  const newBlog = await res.json();
  blogs.value.push(newBlog);
  newTitle.value = "";
  newDescription.value = "";
}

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
