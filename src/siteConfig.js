// Placeholders — see PROGRESS.md for what to swap before go-live.
export const SUBMISSION_EMAIL = 'supplier.sustainability@the-corporate.example'

export const DOWNLOADS = {
  questionnaire: '/downloads/The_Corporate_Supplier_Questionnaire_2026.xlsx',
  codeOfConduct: '/downloads/The_Corporate_Supplier_Code_of_Conduct_2026-PLACEHOLDER.pdf',
  environmentalPolicy: '/downloads/The_Corporate_Global_Environmental_Policy-PLACEHOLDER.pdf',
}

export function mailtoLink(subject) {
  return `mailto:${SUBMISSION_EMAIL}?subject=${encodeURIComponent(subject)}`
}
