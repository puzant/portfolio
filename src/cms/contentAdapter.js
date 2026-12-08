export async function applyContentBlocks({ root = document, url } = {}) {
  if (!url) throw new Error('applyContentBlocks: url is required')

  try {
    const response = await fetch(url)
    if (!response.ok) return null

    const payload = await response.json()
    const blocks = Array.isArray(payload.data) ? payload.data : []
    const values = new Map(blocks.map(block => [block.key, block.value ?? '']))

    root.querySelectorAll('[data-cms-key]').forEach(el => {
      const value = values.get(el.dataset.cmsKey)
      if (value === undefined) return

      if (value.includes('\n')) {
        el.replaceChildren(
          ...value.split('\n').flatMap((line, i) => (i ? [document.createElement('br'), line] : [line]))
        )
      } else {
        el.textContent = value
      }
    })

    return values
  } catch (err) {
    console.warn('[content-blocks] failed to apply content blocks', err)
    return null
  }
}
