<script setup lang="ts"></script>

<template>
  <div class="flex min-h-screen flex-col bg-bg text-tinta">
    <header class="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
      <NuxtLink to="/" class="font-display text-xl font-semibold tracking-tight">Bruma</NuxtLink>
      <nav class="flex items-center gap-4 text-sm">
        <NuxtLink to="/login" class="text-tinta-media hover:text-tinta">Iniciar sesión</NuxtLink>
        <BotonPrimario to="/registro" variante="acento">Crear cuenta</BotonPrimario>
      </nav>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="mx-auto w-full max-w-6xl px-6 py-10 text-sm text-tinta-tenue">
      <div class="flex flex-col items-start justify-between gap-4 border-t border-[var(--vidrio-borde)] pt-6 sm:flex-row sm:items-center">
        <p>Bruma — el equipo, sin niebla.</p>
        <p>© {{ new Date().getFullYear() }}</p>
      </div>
    </footer>

    <ToastHost />
  </div>
</template>
