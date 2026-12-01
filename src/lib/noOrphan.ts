const NBSP = '\u00A0'
const SHORT_WORDS = new Set(['i', 'a', 'to', 'of', 'in', 'on', 'or', 'an'])

/** Treat a non-whitespace run as a word, ignoring punctuation around it. */
function wordKey(token: string): string {
  return token.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').toLowerCase()
}

/**
 * Glue the last two words, and short function words, to their neighbours with
 * a non-breaking space so a lone word cannot be orphaned at a line break.
 * Punctuation, whitespace and line breaks are otherwise left untouched.
 */
export function noOrphan(value: string): string {
  if (!value) return value

  const tokens = value.match(/\S+|\s+/g)
  if (!tokens || tokens.length < 3) return value

  const wordIndexes: number[] = []
  tokens.forEach((token, index) => {
    if (wordKey(token)) wordIndexes.push(index)
  })
  if (wordIndexes.length < 2) return value

  const lastWord = wordIndexes[wordIndexes.length - 1]
  const penultimateWord = wordIndexes[wordIndexes.length - 2]

  return tokens
    .map((token, index) => {
      const isWhitespace = /^\s+$/.test(token)
      if (!isWhitespace || /[\r\n]/.test(token)) return token

      const previous = tokens[index - 1]
      const next = tokens[index + 1]
      if (!previous || !next || !wordKey(next)) return token

      const joinsLastTwoWords =
        index === penultimateWord + 1 && index === lastWord - 1
      const joinsShortWord = SHORT_WORDS.has(wordKey(previous))

      if (!joinsLastTwoWords && !joinsShortWord) return token

      // Keep any extra whitespace spacing, but make one separator unbreakable.
      return token.replace(/[ \t]/, NBSP)
    })
    .join('')
}
