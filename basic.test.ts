import { expect, test } from 'vitest'

test('runs in system-installed Chrome', () => {
  expect(navigator.userAgent).toContain('Chrome')

  const button = document.createElement('button')
  button.textContent = 'Hello from Vitest Browser Mode'
  document.body.append(button)

  expect(document.querySelector('button')?.textContent).toBe(
    'Hello from Vitest Browser Mode',
  )
})
