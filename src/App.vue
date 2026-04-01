<script setup>
import { ref } from 'vue'
import axios from 'axios';
import Posts from './components/Posts.vue';
import Users from './components/Users.vue';
import apiReqRes from './api/apiReqRes';

const posts = ref([])
const isLoading = ref(false)
const error = ref('')

const fetchPosts = async () => {
  try {
    isLoading.value = true
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
    console.log(response.data) // son los datos 'útiles' de la respuesta del servidor: Los Posts
    posts.value = response.data
  } catch (err) {
    console.error('Error al obtener posts', err)
    error.value = 'Error al obtener posts ' + err
  } finally {
    isLoading.value = false
  }
}

const users = ref([])
// const fetchUsers = async () => {
//   const options = {
//     baseURL: 'https://reqres.in/api',
//     url: '/users',
//     method: 'GET',
//     headers: {
//       'x-api-key': 'reqres_af9d3088a2c24a02add7e11b3cbc8cdd'
//     }
//   }
//   try {
//     isLoading.value = true
//     const response = await axios(options)
//     console.log(response.data.data)
//     users.value = response.data.data
//   } catch (error) {
//     console.error('Error al obtener usuarios', err)
//     error.value = 'Error al obtener usuarios ' + err
//   } finally {
//     isLoading.value = false
//   }
// }

const fetchUsers = async () => {
  try {
    isLoading.value = true
    const response = await apiReqRes.get('/users')
    users.value = response.data.data
  } catch (err) {
    console.error('Error al obtener usuarios', err)
    error.value = err
  } finally {
    isLoading.value = false
  }
}

// fetchPosts()
fetchUsers()
</script>

<template>
  <h1>You did it!</h1>
  <div class="spinner-border" role="status" v-if="isLoading">
    <span class="visually-hidden">Loading...</span>
  </div>
  <p class="text-danger" v-if="error">{{ error }}</p>
  <!-- <Posts :posts v-else /> -->
  <Users :users />
</template>

<style scoped></style>
