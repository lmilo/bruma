type Toast = { id: number; tipo: 'exito' | 'peligro'; mensaje: string }

let contador = 0

export function useToast() {
  const toasts = useState<Toast[]>('bruma-toasts', () => [])

  function notificar(mensaje: string, tipo: Toast['tipo'] = 'exito') {
    const id = ++contador
    toasts.value.push({ id, tipo, mensaje })
    setTimeout(() => {
      toasts.value = toasts.value.filter((t) => t.id !== id)
    }, 4000)
  }

  function cerrar(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return { toasts, notificar, cerrar }
}
