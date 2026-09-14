<script setup lang="ts">
const { toasts, cerrar } = useToast()
</script>

<template>
  <div class="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2">
    <TransitionGroup name="toast">
      <div
        v-for="t in toasts"
        :key="t.id"
        class="toast pointer-events-auto flex items-center gap-3 rounded-[10px] border px-4 py-3 text-sm shadow-lg"
        :class="
          t.tipo === 'exito'
            ? 'bg-[var(--bg-elevado)] border-exito/40 text-tinta'
            : 'bg-[var(--bg-elevado)] border-peligro/40 text-tinta'
        "
      >
        <span
          class="h-2 w-2 shrink-0 rounded-full"
          :class="t.tipo === 'exito' ? 'bg-exito' : 'bg-peligro'"
        />
        <span class="flex-1">{{ t.mensaje }}</span>
        <button class="text-tinta-tenue hover:text-tinta" @click="cerrar(t.id)">
          <IconCerrar class="h-3.5 w-3.5" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
/* Transiciones interrumpibles, no keyframes: entra 220ms, sale 160ms (mas
   rapido que entra, la salida siempre se siente inmediata). */
.toast-enter-active {
  transition:
    transform 220ms var(--ease-out),
    opacity 220ms var(--ease-out);
}
.toast-leave-active {
  transition:
    transform 160ms var(--ease-out),
    opacity 160ms var(--ease-out);
}
.toast-enter-from,
.toast-leave-to {
  transform: translateY(8px) scale(0.97);
  opacity: 0;
}
</style>
