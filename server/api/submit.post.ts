export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()

  const scriptUrl = body.test === 'spear'
    ? config.spearScriptUrl
    : config.respadScriptUrl

  try {
    await $fetch(scriptUrl, {
      method: 'POST',
      body: JSON.stringify(body),
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (err) {
    console.error('External API submission failed', err)
  }

  return { ok: true }
})