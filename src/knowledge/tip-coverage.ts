export const isSlotHeading = (heading: string) => /^(AM|PM) · \S/.test(heading)

export function markdownSlotHeadings(body: string) {
  const headings = []
  let fence: string | undefined
  for (const line of body.split(/\r?\n/)) {
    const delimiter = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/)
    if (fence) {
      if (delimiter && delimiter[1]!.startsWith(fence) && !delimiter[2]!.trim()) fence = undefined
      continue
    }
    if (delimiter) {
      fence = delimiter[1]!
      continue
    }
    const heading = line.match(/^ {0,3}##[ \t]+(.+)$/)?.[1]?.replace(/[ \t]+#+[ \t]*$/, '').trim()
    if (heading && isSlotHeading(heading)) headings.push(heading)
  }
  return headings
}

/** Only the dated original can approve gaps. Ordinary articles keep their existing checks. */
export function tipCoverage(raw: unknown, date: string, headings: string[], hasBody: boolean) {
  const meta = raw as Record<string, unknown>
  if (meta?.coverage === undefined) {
    if (meta?.published === false || meta?.tip === false) throw Error('Unapproved hidden tip ' + date)
    return { hidden: false, approved: [] }
  }

  const coverage = meta.coverage as Record<string, unknown>
  const slots = ['am', 'pm']
  if (!coverage || Object.keys(coverage).length !== 2 ||
      !slots.every(slot => coverage[slot] === 'published' || coverage[slot] === 'approved-missing') ||
      meta.doc_date !== date || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date || 'original_status' in meta) {
    throw Error('Invalid tip coverage for ' + date)
  }

  const approved = slots.filter(slot => coverage[slot] === 'approved-missing').map(slot => slot.toUpperCase())
  const hidden = meta.published === false
  if (hidden) {
    if (meta.tip !== false || approved.length !== 2 || hasBody ||
        Object.keys(meta).some(key => !['doc_date', 'tip', 'published', 'coverage'].includes(key))) {
      throw Error('Invalid approved absence for ' + date)
    }
  } else if (meta.tip !== true || !hasBody || (meta.published !== undefined && meta.published !== true)) {
    throw Error('Invalid published tip for ' + date)
  }

  const expected = slots.filter(slot => coverage[slot] === 'published')
  if (headings.length !== expected.length ||
      expected.some((slot, i) => !headings[i]?.startsWith(slot.toUpperCase() + ' · '))) {
    throw Error('AM/PM headings conflict with coverage for ' + date)
  }
  return { hidden, approved }
}
