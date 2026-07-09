// One-time script: generates minimal, clearly-labeled placeholder PDFs for the two
// bundled policy documents that were not supplied as source files. Swap these for the
// real files before go-live — see PROGRESS.md.
import { writeFileSync } from 'node:fs'

function makePlaceholderPdf(title, note) {
  const lines = [
    'THE CORPORATE',
    '',
    title,
    '',
    'PLACEHOLDER FILE — NOT FOR DISTRIBUTION',
    '',
    note,
  ]

  const fontSize = 16
  let y = 700
  const contentLines = lines
    .map((line, i) => {
      const size = i === 0 ? 11 : i === 2 ? 20 : 12
      const text = `BT /F1 ${size} Tf 72 ${y} Td (${line.replace(/[()\\]/g, '\\$&')}) Tj ET`
      y -= size + 10
      return text
    })
    .join('\n')

  const objects = []
  objects.push('<< /Type /Catalog /Pages 2 0 R >>')
  objects.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
  objects.push(
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  )
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>')
  const stream = `<< /Length ${contentLines.length} >>\nstream\n${contentLines}\nendstream`
  objects.push(stream)

  let pdf = '%PDF-1.4\n'
  const offsets = [0]
  objects.forEach((obj, i) => {
    offsets.push(pdf.length)
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`
  })
  const xrefStart = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`

  return pdf
}

const codeOfConduct = makePlaceholderPdf(
  'Supplier Code of Conduct 2026',
  'Replace with the real Supplier Code of Conduct 2026 file before go-live.',
)
const environmentalPolicy = makePlaceholderPdf(
  'Global Environmental Policy',
  'Replace with the real Global Environmental Policy file before go-live.',
)

writeFileSync(
  'public/downloads/The_Corporate_Supplier_Code_of_Conduct_2026-PLACEHOLDER.pdf',
  codeOfConduct,
  'latin1',
)
writeFileSync(
  'public/downloads/The_Corporate_Global_Environmental_Policy-PLACEHOLDER.pdf',
  environmentalPolicy,
  'latin1',
)

console.log('Placeholder PDFs written to public/downloads/')
