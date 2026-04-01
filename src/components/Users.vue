<script setup>
defineProps({
  users: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="table-responsive">
    <table class="table table-sm">
      <thead>
        <tr>
          <th scope="col">ID</th>
          <th scope="col">First Name</th>
          <th scope="col">Last Name</th>
          <th scope="col">Email</th>
          <th scope="col">Avatar</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <th scope="row">{{ user.id }}</th>
          <th scope="row">{{ user.first_name }}</th>
          <td>{{ user.last_name }}</td>
          <td>{{ user.email }}</td>
          <td><img :src="user.avatar" :alt="`Image of ${user.first_name} ${user.last_name}`"></td>

        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped></style>