import { light, dark } from './palettes.js'

const PALETTES = { light, dark }

function cssVarName(key) {
  if (key.startsWith('wave')) {
    return `--wave-${key.slice(4)}`
  }
  return `--wave-${key}`
}

export function applyTheme(name) {
  if (name !== 'light' && name !== 'dark') {
    throw new Error(`Unknown theme: ${name}`)
  }

  const palette = PALETTES[name]
  const root = document.documentElement

  for (const key of Object.keys(palette)) {
    root.style.setProperty(cssVarName(key), palette[key])
  }

  root.setAttribute('data-theme', name)
  root.style.colorScheme = name
}
