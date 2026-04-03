import { io } from 'socket.io-client'

export default function createIM({ serverUrl }) {
  let socket = null
  let user = null
  let messageHandler = () => {}

  async function init() {
    socket = io(serverUrl)
    socket.on('connect', () => console.log('connected to IM server', socket.id))
    socket.on('message', (m) => {
      messageHandler(m)
    })
  }

  async function login(username) {
    // Call REST endpoint to "login" and get user object
    const res = await fetch(`${serverUrl}/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username })
    })
    if (!res.ok) throw new Error('login failed')
    user = await res.json()
    if (socket) socket.emit('login', user)
    return user
  }

  function joinRoom(room) {
    if (!socket) throw new Error('SDK not initialized')
    socket.emit('join', room)
  }

  async function sendMessage({ room, text }) {
    if (!socket) throw new Error('SDK not initialized')
    socket.emit('send_message', { room, text })
  }

  function onMessage(cb) {
    messageHandler = cb
  }

  async function getHistory() {
    const res = await fetch(`${serverUrl}/messages`)
    if (!res.ok) return []
    return res.json()
  }

  return { init, login, joinRoom, sendMessage, onMessage, getHistory }
}
