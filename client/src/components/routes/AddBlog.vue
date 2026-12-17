<template>
  <form @submit.prevent="addBlog">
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
import { useRouter } from "vue-router";

const newTitle = ref("");
const newDescription = ref("");
const router = useRouter();
const errorMessage = ref("");

async function addBlog() {
  const title = newTitle.value.trim();
  const description = newDescription.value.trim();
  if (title === "" || description === "") {
    errorMessage.value = "Please fill in the form!!";
    alert(errorMessage.value);
    return;
  }

  const res = await fetch("/api/blogs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      description,
    }),
  });
  router.push("/");

  //check the server's answer
}
</script>
