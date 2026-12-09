import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { applyBatch, prepareBatch } from './curation-batch.mjs'

const filename = 'vibe-library.json'

export function normalizeSelection(data, bySlug, file) {
  function assetIds(field) {
    const entries = data?.[field]
    if (!Array.isArray(entries)) throw new Error(`${file}: ${field} must be an array.`)
    return new Set(entries.map(entry => {
      if (typeof entry === 'string' && entry.trim()) return bySlug.get(entry)?.id ?? entry
      if (Number.isSafeInteger(entry) && entry > 0) return entry
      throw new Error(`${file}: invalid asset in ${field}.`)
    }))
  }
  const deleted = assetIds('deleted')
  const favorites = assetIds('favorites')
  for (const id of deleted) favorites.delete(id)
  return { favorites, deleted }
}

export function createCurationStore(checkout, bySlug) {
  const checkoutFile = path.join(checkout, filename)
  const explicitFile = process.env.VIBE_LIBRARY_PATH && path.resolve(process.env.VIBE_LIBRARY_PATH)

  function existingFile(file) {
    const stat = fs.lstatSync(file, { throwIfNoEntry: false })
    if (!stat) return undefined
    return stat.isSymbolicLink() ? fs.realpathSync(file) : file
  }

  function preferencesFile() {
    if (explicitFile) return existingFile(explicitFile) ?? explicitFile
    let directory = process.cwd()
    let projectDirectory
    while (true) {
      const candidate = existingFile(path.join(directory, filename))
      if (candidate) return candidate
      if (!projectDirectory && fs.existsSync(path.join(directory, 'package.json'))) projectDirectory = directory
      const parent = path.dirname(directory)
      if (directory === parent) break
      directory = parent
    }
    return existingFile(checkoutFile) ?? path.join(projectDirectory ?? process.cwd(), filename)
  }

  function read(file) {
    let data
    try {
      data = JSON.parse(fs.readFileSync(file, 'utf8'))
    } catch (error) {
      if (error instanceof SyntaxError) throw new Error(`Invalid JSON in ${file}.`)
      if (error.code !== 'ENOENT') throw error
      if (explicitFile || file !== preferencesFile()) throw new Error(`Missing ${file}. Run vibe-dict init to create it.`)
      data = { favorites: [], deleted: [] }
    }
    return { data, ...normalizeSelection(data, bySlug, file), preferencesFile: file }
  }

  function withLock(file, action) {
    const lock = file + '.lock'
    let descriptor
    try {
      descriptor = fs.openSync(lock, 'wx')
    } catch (error) {
      if (error.code === 'EEXIST') throw new Error(`Curation is locked at ${lock}. Retry when the writer finishes.`)
      throw error
    }
    try {
      return action()
    } finally {
      fs.closeSync(descriptor)
      fs.unlinkSync(lock)
    }
  }

  function write(file, data) {
    const temporary = `${file}.${randomUUID()}.tmp`
    try {
      const mode = fs.statSync(file, { throwIfNoEntry: false })?.mode
      fs.writeFileSync(temporary, JSON.stringify(data, null, 2) + '\n', { flag: 'wx', mode })
      fs.renameSync(temporary, file)
    } finally {
      fs.rmSync(temporary, { force: true })
    }
  }

  function update(change, shouldWrite = () => true) {
    const file = preferencesFile()
    return withLock(file, () => {
      const { data, favorites, deleted } = read(file)
      const result = change({ favorites, deleted })
      if (shouldWrite(result)) {
        write(file, {
          ...data, version: data.version ?? 1, updatedAt: new Date().toISOString(),
          favorites: [...favorites], deleted: [...deleted],
        })
      }
      return { ...result, preferencesFile: file }
    })
  }

  return {
    preferencesFile,
    read: (file = preferencesFile()) => read(file),
    init() {
      const file = explicitFile || path.resolve(filename)
      function existing() {
        read(file)
        return { created: false, preferencesFile: file }
      }
      if (existingFile(file)) return existing()
      return withLock(file, () => {
        if (existingFile(file)) return existing()
        write(file, { version: 1, updatedAt: new Date().toISOString(), favorites: [], deleted: [] })
        return { created: true, preferencesFile: file }
      })
    },
    update,
    curate(input, includeUndo = false) {
      const changes = prepareBatch(input, bySlug)
      return update(library => applyBatch(library, changes, includeUndo), result => result.changed > 0)
    },
  }
}
