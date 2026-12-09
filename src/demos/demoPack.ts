import type { ComponentType } from 'react'

export interface DemoEntry {
  current?: ComponentType
  load: () => Promise<ComponentType>
}

// The gallery, expanded preview and curation deck share the same resolved component.
export function demoPack<Module>(loadModule: () => Promise<Module>) {
  return (select: (module: Module) => ComponentType): DemoEntry => {
    let pending: Promise<ComponentType> | undefined
    const entry: DemoEntry = {
      load() {
        pending ??= loadModule().then(module => {
          entry.current = select(module)
          return entry.current
        }).catch(error => {
          pending = undefined
          throw error
        })
        return pending
      },
    }
    return entry
  }
}
