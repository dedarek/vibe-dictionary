export function usePathname() {
  return typeof window !== 'undefined' ? window.location.pathname : '/'
}

export function useRouter() {
  return {
    push: (_url?: string) => {},
    replace: (_url?: string) => {},
    back: () => {},
    prefetch: async (_url?: string) => {},
  }
}

export function useSearchParams() {
  return new URLSearchParams()
}
