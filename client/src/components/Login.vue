<template>
  <div class="login">
    <input v-model="username" placeholder="Enter username" @keyup.enter="submit" />
    <button @click="submit">Login</button>
  </div>
</template>

<script>
import imSDK from '../sdk/im-sdk'
import { ref } from 'vue'

export default {
  setup(_, { emit }) {
    const username = ref('')

    async function submit() {
      if (!username.value) return alert('username required')
      const sdk = imSDK({ serverUrl: 'http://localhost:3000' })
      await sdk.init()
      const user = await sdk.login(username.value)
      sdk.joinRoom('global')
      emit('logged', user)
      // attach sdk to window for debugging
      window.__IM_SDK = sdk
    }

    return { username, submit }
  }
}
</script>

<style scoped>
.login { display:flex; gap:8px }
input { flex:1; padding:8px }
</style>
