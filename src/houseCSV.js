export function parseHouseCSV(input) {
  const text = input.replace(/^\uFEFF/, '')
  const records = []
  let row = [], value = '', quoted = false, closed = false
  const finish = () => {
    row.push(value)
    if (row.some(cell => cell !== '')) records.push(row)
    row = []
    value = ''
    closed = false
  }
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch !== '"') value += ch
      else if (text[i + 1] === '"') { value += '"'; i++ }
      else { quoted = false; closed = true }
    } else if (ch === ',') {
      row.push(value)
      value = ''
      closed = false
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') i++
      finish()
    } else if (ch === '"' && !value && !closed) quoted = true
    else {
      if (closed || ch === '"') throw Error('Invalid CSV quotation.')
      value += ch
    }
  }
  if (quoted) throw Error('Unclosed CSV quotation.')
  finish()
  return records
}
