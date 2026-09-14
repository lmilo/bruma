<script setup lang="ts">
import * as THREE from 'three'

const contenedor = ref<HTMLDivElement | null>(null)
let raf = 0

onMounted(async () => {
  // `contenedor.value` puede seguir en null en el primer tick de onMounted
  // (carrera real observada en esta app, no un caso hipotetico: en dev se
  // reproducia con el ref del template vacio hasta esperar un nextTick).
  // El guard de canvas evita inicializar dos veces si el componente se
  // vuelve a montar sin pasar por onBeforeUnmount entremedio.
  await nextTick()
  const el = contenedor.value
  if (!el || el.querySelector('canvas')) return

  const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const escena = new THREE.Scene()
  const camara = new THREE.PerspectiveCamera(50, el.clientWidth / el.clientHeight, 0.1, 50)
  camara.position.z = 9

  const renderizador = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderizador.setSize(el.clientWidth, el.clientHeight)
  el.appendChild(renderizador.domElement)

  // Campo volumetrico de niebla: nube de puntos, densidad baja a proposito
  // (mas espacio negativo que partículas — ver MOODBOARD.md).
  const total = 900
  const posiciones = new Float32Array(total * 3)
  const colores = new Float32Array(total * 3)

  const frio = new THREE.Color('#3a4c5c')
  const calido = new THREE.Color('#e6a04a')

  for (let i = 0; i < total; i++) {
    const x = (Math.random() - 0.3) * 12
    const y = (Math.random() - 0.5) * 8
    const z = (Math.random() - 0.5) * 8
    posiciones.set([x, y, z], i * 3)

    // El lado derecho del campo se aclara hacia el ambar: "el sol que corta
    // la niebla" (ver MOODBOARD.md), nunca un degradado parejo.
    const mezcla = THREE.MathUtils.clamp((x + 3) / 9, 0, 1) ** 2
    const color = frio.clone().lerp(calido, mezcla)
    colores.set([color.r, color.g, color.b], i * 3)
  }

  const geometria = new THREE.BufferGeometry()
  geometria.setAttribute('position', new THREE.BufferAttribute(posiciones, 3))
  geometria.setAttribute('color', new THREE.BufferAttribute(colores, 3))

  const material = new THREE.PointsMaterial({
    size: 0.11,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    sizeAttenuation: true,
    depthWrite: false
  })

  const puntos = new THREE.Points(geometria, material)
  escena.add(puntos)

  let mouseX = 0
  let mouseY = 0
  function alMover(e: MouseEvent) {
    if (!el) return
    const r = el.getBoundingClientRect()
    mouseX = ((e.clientX - r.left) / r.width - 0.5) * 2
    mouseY = ((e.clientY - r.top) / r.height - 0.5) * 2
  }
  if (!prefiereMenosMovimiento) el.addEventListener('mousemove', alMover)

  function medir() {
    if (!el) return
    camara.aspect = el.clientWidth / el.clientHeight
    camara.updateProjectionMatrix()
    renderizador.setSize(el.clientWidth, el.clientHeight)
  }
  const observador = new ResizeObserver(medir)
  observador.observe(el)

  function animar() {
    // La niebla nunca tiene prisa: rotacion casi imperceptible.
    puntos.rotation.y += 0.0006
    puntos.rotation.x += 0.0002
    camara.position.x += (mouseX * 0.6 - camara.position.x) * 0.02
    camara.position.y += (-mouseY * 0.4 - camara.position.y) * 0.02
    camara.lookAt(0, 0, 0)
    renderizador.render(escena, camara)
    raf = requestAnimationFrame(animar)
  }

  if (prefiereMenosMovimiento) {
    renderizador.render(escena, camara)
  } else {
    animar()
  }

  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    observador.disconnect()
    el.removeEventListener('mousemove', alMover)
    geometria.dispose()
    material.dispose()
    renderizador.dispose()
    el.removeChild(renderizador.domElement)
  })
})
</script>

<template>
  <div ref="contenedor" class="h-full w-full" aria-hidden="true" />
</template>
