<template>
  <div class="pokemon-model">
    <div v-if="loading" class="model-loading">
      <div class="spinner"></div>
      <p>Loading 3D model...</p>
    </div>
    <TresCanvas clear-color="#1a1a2e">
      <TresPerspectiveCamera :position="[0, 2, 5]" />
      <OrbitControls :enable-damping="true" :damping-factor="0.05" :auto-rotate="true" :auto-rotate-speed="2" />

      <TresAmbientLight :intensity="0.6" />
      <TresDirectionalLight :position="[5, 5, 5]" :intensity="1.2" />
      <TresDirectionalLight :position="[-5, 3, -5]" :intensity="0.6" />

      <primitive v-if="scene" :object="scene" />

      <TresGridHelper :args="[10, 10, '#2a2a4a', '#2a2a4a']" />
    </TresCanvas>

    <div v-if="!loading" class="controls-hint">
      <span>🖱️ Drag to rotate • Scroll to zoom</span>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, shallowRef } from 'vue'
import { TresCanvas } from '@tresjs/core'
import { OrbitControls } from '@tresjs/cientos'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js'
import { Box3, Vector3, AnimationMixer, Clock } from 'three'

const props = defineProps({
  modelUrl: { type: String, required: true }
})

const emit = defineEmits(['error'])
const scene = shallowRef(null)
const loading = ref(true)
let mixer = null
const clock = new Clock()
let animFrameId = null

function animate() {
  animFrameId = requestAnimationFrame(animate)
  if (mixer) mixer.update(clock.getDelta())
}

onMounted(() => {
  animate()
  loadModel(props.modelUrl)
})

onUnmounted(() => {
  if (animFrameId) cancelAnimationFrame(animFrameId)
  if (mixer) mixer.stopAllAction()
})

const dracoLoader = new DRACOLoader()
dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/')
const gltfLoader = new GLTFLoader()
gltfLoader.setDRACOLoader(dracoLoader)

function loadModel(url) {
  if (!url) return
  loading.value = true
  scene.value = null
  if (mixer) { mixer.stopAllAction(); mixer = null }

  gltfLoader.load(
    url,
    (gltf) => {
      const s = gltf.scene
      const box = new Box3().setFromObject(s)
      const center = box.getCenter(new Vector3())
      const size = box.getSize(new Vector3())
      const maxDim = Math.max(size.x, size.y, size.z)
      const scale = 3 / maxDim

      s.scale.setScalar(scale)
      s.position.set(
        -center.x * scale,
        -center.y * scale + (size.y * scale) / 2,
        -center.z * scale
      )

      // Play the best animation: prefer idle/wait, fallback to walk, then first available
      if (gltf.animations && gltf.animations.length > 0) {
        mixer = new AnimationMixer(s)
        const clips = gltf.animations
        const idle = clips.find(c => /idle|wait|default/i.test(c.name))
        const walk = clips.find(c => /walk/i.test(c.name))
        const chosen = idle || walk || clips[0]
        const action = mixer.clipAction(chosen)
        action.play()
      }

      scene.value = s
      loading.value = false
    },
    undefined,
    () => {
      loading.value = false
      emit('error')
    }
  )
}

watch(() => props.modelUrl, (url) => loadModel(url))
</script>

<style lang="scss" scoped>
.pokemon-model {
  width: 100%;
  height: 100%;
  min-height: 500px;
  position: relative;
  border-radius: 16px;
  overflow: hidden;
}

.model-loading {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  z-index: 10;
  background: #1a1a2e;

  .spinner {
    width: 40px;
    height: 40px;
    border: 3px solid #2a2a4a;
    border-top-color: #e63946;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  p { color: #888; font-size: 0.9rem; }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.controls-hint {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.6);
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.75rem;
  color: #888;
  pointer-events: none;
}
</style>
