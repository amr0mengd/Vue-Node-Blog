<template>
  <form
    @submit.prevent="addBlog"
    class="space-y-1.5 w-full flex flex-col items-center justify-center mt-20 container mx-auto"
  >
    <div class="flex flex-col w-1/2">
      <label for="title" class="text-2xl font-medium text-[#5a189a]"
        >Blog Title</label
      >
      <input
        id="title"
        class="border-[#5a189a] border focus:outline-2 focus:outline-[#5a189a] rounded-lg"
        v-model="newTitle"
        name="title"
        type="text"
      />
      <label for="description" class="text-2xl font-medium text-[#5a189a]"
        >Blog Description</label
      >
      <textarea
        class="border-[#5a189a] border focus:outline-2 focus:outline-[#5a189a] rounded-lg"
        id="description"
        v-model="newDescription"
        name="description"
        type="text"
      />
    </div>
    <button
      class="bg-[#5a189a] text-[#f2f0f7] px-2 py-3 w-fit text-3xl rounded-lg hover:bg-[#9d4edd] active:bg-[#e0aaff] cursor-pointer"
    >
      Add Blog
    </button>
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
