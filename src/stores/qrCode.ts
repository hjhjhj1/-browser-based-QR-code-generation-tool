import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useQrCodeStore = defineStore('qrCode', () => {
  const inputText = ref('')
  const size = ref(256)
  const MIN_SIZE = 128
  const MAX_SIZE = 512

  function setInputText(text: string) {
    inputText.value = text
  }

  function setSize(newSize: number) {
    if (newSize < MIN_SIZE) {
      size.value = MIN_SIZE
    } else if (newSize > MAX_SIZE) {
      size.value = MAX_SIZE
    } else {
      size.value = newSize
    }
  }

  return {
    inputText,
    size,
    MIN_SIZE,
    MAX_SIZE,
    setInputText,
    setSize,
  }
})
