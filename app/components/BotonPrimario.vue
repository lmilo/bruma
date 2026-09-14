<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variante?: 'acento' | 'fantasma' | 'peligro'
    to?: string
    tipo?: 'button' | 'submit'
    deshabilitado?: boolean
  }>(),
  { variante: 'acento', tipo: 'button', deshabilitado: false }
)

const clasesBase =
  'inline-flex items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 font-medium text-sm transition-transform duration-150 [transition-timing-function:var(--ease-out)] active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none'

const clasesVariante = {
  acento: 'bg-acento text-[var(--acento-tinta)] hover:bg-acento-fuerte',
  fantasma: 'bg-transparent text-tinta border border-[var(--vidrio-borde)] hover:border-acento',
  peligro: 'bg-transparent text-peligro border border-peligro/40 hover:bg-peligro/10'
}[props.variante]
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="[clasesBase, clasesVariante]">
    <slot />
  </NuxtLink>
  <button v-else :type="tipo" :disabled="deshabilitado" :class="[clasesBase, clasesVariante]">
    <slot />
  </button>
</template>
