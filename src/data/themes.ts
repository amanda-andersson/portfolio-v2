export const themes = [
  { name: 'Cobalt Club', g: '#1f3bff', ink: '#fff3dc', disc: '#ffd21f', plate: '#1328c4', cbg: '#ffd21f', cink: '#1f3bff', cacc: '#ff4a1c' },
  { name: 'Tomato Soup', g: '#ff4a1c', ink: '#fff3dc', disc: '#14110f', plate: '#d63a10', cbg: '#14110f', cink: '#fff3dc', cacc: '#ff4a1c' },
  { name: 'Fine Print', g: '#fafaf8', ink: '#151515', disc: '#151515', plate: '#efefec', cbg: '#151515', cink: '#fafaf8', cacc: '#884eb5' },
  { name: 'Mint Condition', g: '#19d3a2', ink: '#0b1020', disc: '#2433ff', plate: '#10b78a', cbg: '#2433ff', cink: '#fff3dc', cacc: '#19d3a2' },
  { name: 'Night Shift', g: '#0c0c0d', ink: '#f2eee3', disc: '#ff4a1c', plate: '#1d1d20', cbg: '#ff4a1c', cink: '#0c0c0d', cacc: '#f2eee3' }
]

export function initialTheme() {
  try {
    const index = Number(localStorage.getItem('dial'))
    return Number.isInteger(index) && themes[index] ? index : 0
  } catch {
    return 0
  }
}

export function applyTheme(current: number) {
  const root = document.documentElement
  const firstPaint = !root.style.getPropertyValue('--g')
  if (firstPaint) root.style.transition = 'none'
  root.dataset.theme = themes[current].name
  for (const [key, value] of Object.entries(themes[current])) {
    if (key !== 'name') root.style.setProperty('--' + key, value)
  }
  if (firstPaint) {
    // Commit the saved palette before enabling the dial's colour transitions.
    getComputedStyle(root).getPropertyValue('--g')
    root.style.removeProperty('transition')
  }
  try {
    localStorage.setItem('dial', String(current))
  } catch {
    // The dial still works without storage.
  }
}
