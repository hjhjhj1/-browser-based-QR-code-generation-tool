<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useQrCodeStore } from './stores/qrCode'
import QRCode from 'qrcode'

const store = useQrCodeStore()
const canvasRef = ref<HTMLCanvasElement | null>(null)

async function generateQRCode() {
  if (!canvasRef.value || !store.inputText.trim()) {
    return
  }

  try {
    await QRCode.toCanvas(canvasRef.value, store.inputText, {
      width: store.size,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff'
      }
    })
  } catch (error) {
    console.error('生成二维码失败:', error)
  }
}

function downloadQRCode() {
  if (!canvasRef.value || !store.inputText.trim()) {
    return
  }

  const link = document.createElement('a')
  link.download = `qrcode-${Date.now()}.png`
  link.href = canvasRef.value.toDataURL('image/png')
  link.click()
}

watch(
  () => [store.inputText, store.size],
  () => {
    generateQRCode()
  },
  { deep: true }
)

onMounted(() => {
  if (store.inputText.trim()) {
    generateQRCode()
  }
})
</script>

<template>
  <div class="qr-code-generator">
    <div class="container">
      <h1 class="title">二维码生成工具</h1>
      
      <div class="input-section">
        <label for="inputText" class="label">输入文字或 URL</label>
        <textarea
          id="inputText"
          v-model="store.inputText"
          placeholder="请输入要生成二维码的文字或网址..."
          class="input-textarea"
          rows="4"
        />
      </div>

      <div class="size-section">
        <label class="label">
          二维码大小: {{ store.size }}px
        </label>
        <input
          type="range"
          :min="store.MIN_SIZE"
          :max="store.MAX_SIZE"
          v-model.number="store.size"
          class="size-slider"
        />
        <div class="size-info">
          <span>最小: {{ store.MIN_SIZE }}px</span>
          <span>最大: {{ store.MAX_SIZE }}px</span>
        </div>
      </div>

      <div class="qr-section">
        <h2 class="section-title">二维码预览</h2>
        <div class="qr-container">
          <canvas
            ref="canvasRef"
            class="qr-canvas"
            :width="store.size"
            :height="store.size"
          />
          <div v-if="!store.inputText.trim()" class="qr-placeholder">
            请输入文字或 URL 生成二维码
          </div>
        </div>
      </div>

      <div class="action-section">
        <button
          @click="downloadQRCode"
          :disabled="!store.inputText.trim()"
          class="download-btn"
        >
          下载 PNG 二维码
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.qr-code-generator {
  width: 100%;
}

.container {
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  padding: 40px;
}

.title {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 28px;
  font-weight: 600;
}

.section-title {
  text-align: center;
  color: #555;
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: 500;
}

.input-section,
.size-section,
.qr-section,
.action-section {
  margin-bottom: 30px;
}

.label {
  display: block;
  margin-bottom: 10px;
  color: #555;
  font-weight: 500;
  font-size: 16px;
}

.input-textarea {
  width: 100%;
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  resize: vertical;
  min-height: 100px;
  transition: border-color 0.3s ease;
  font-family: inherit;
}

.input-textarea:focus {
  outline: none;
  border-color: #667eea;
}

.size-section {
  text-align: center;
}

.size-slider {
  width: 100%;
  height: 8px;
  border-radius: 5px;
  background: #e0e0e0;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
  margin: 15px 0;
}

.size-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #667eea;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.size-slider::-webkit-slider-thumb:hover {
  transform: scale(1.1);
}

.size-slider::-moz-range-thumb {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #667eea;
  cursor: pointer;
  border: none;
  transition: transform 0.2s ease;
}

.size-slider::-moz-range-thumb:hover {
  transform: scale(1.1);
}

.size-info {
  display: flex;
  justify-content: space-between;
  color: #888;
  font-size: 14px;
}

.qr-section {
  text-align: center;
}

.qr-container {
  display: inline-block;
  position: relative;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 12px;
  min-height: 200px;
  min-width: 200px;
}

.qr-canvas {
  display: block;
  max-width: 100%;
  height: auto;
  cursor: pointer;
}

.qr-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  width: 200px;
  color: #aaa;
  font-size: 16px;
}

.action-section {
  text-align: center;
}

.download-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 40px;
  font-size: 18px;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  font-weight: 500;
}

.download-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

.download-btn:active:not(:disabled) {
  transform: translateY(0);
}

.download-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

@media (max-width: 600px) {
  .container {
    padding: 20px;
  }

  .title {
    font-size: 24px;
  }

  .download-btn {
    width: 100%;
    padding: 15px;
  }
}
</style>
