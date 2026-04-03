<template>
  <div class="app">
    <h1>IM Starter</h1>
    <Login v-if="!user" @logged="onLogged" />
    <ChatView v-else :user="user" />
  </div>
</template>

<script>
import { ref } from 'vue'
import Login from './components/Login.vue'
import ChatView from './components/ChatView.vue'

export default {
  components: { Login, ChatView },
  setup() {
    const user = ref(null)
    function onLogged(u) { user.value = u }
    return { user, onLogged }
  }
}
</script>

<style scoped>
.app { max-width: 800px; margin: 32px auto; padding: 16px; }
</style>
