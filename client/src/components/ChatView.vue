<template>
  <div class="chat">
    <div class="messages">
      <div v-for="m in messages" :key="m.id" class="message">
        <strong>{{ m.from }}</strong>: {{ m.text }}
        <div class="ts">{{ m.ts }}</div>
      </div>
    </div>

    <form @submit.prevent="send">
      <input v-model="text" placeholder="Type a message..." />
      <button>Send</button>
    </form>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import imSDK from '../sdk/im-sdk'

export default {
  props: ['user'],
  setup(props) {
    const messages = ref([])
    const text = ref('')
    const sdk = imSDK({ serverUrl: 'http://localhost:3000' })

    async function init() {
      await sdk.init()
      sdk.login(props.user.username)
      sdk.joinRoom('global')
      const history = await sdk.getHistory()
      messages.value = history
      sdk.onMessage((m) => {
        messages.value.push(m)
      })
    }

    async function send() {
      if (!text.value) return
      await sdk.sendMessage({ room: 'global', text: text.value })
      text.value = ''
    }

    onMounted(init)

    return { messages, text, send }
  }
}
</script>

<style scoped>
.chat { display:flex; flex-direction:column; gap:12px }
.messages { border:1px solid #ddd; padding:8px; height:300px; overflow:auto }
.message { padding:4px 0 }
.ts { font-size:0.75em; color:#666 }
form { display:flex; gap:8px }
input { flex:1; padding:8px }
</style>
