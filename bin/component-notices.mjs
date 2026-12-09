const dictionary = { source: 'LICENSE', file: 'licenses/vibe-dictionary-MIT.txt' }
const boardUI = { source: 'src/boardui/LICENSE', file: 'licenses/BoardUI-MIT.txt' }
const tokenInput = { source: 'src/boardui/components/base/token-input/LICENSE', file: 'licenses/token-input-Apache-2.0.txt' }

export const allComponentNotices = [dictionary, boardUI, tokenInput]

export function componentNotices({ sourceType, slug }) {
  const notices = [dictionary]
  if (sourceType === 'boardui') notices.push(boardUI)
  if (slug === 'token-input') notices.push(tokenInput)
  return notices
}
