export type KycProbeContextualLink = {
  heading: string
  before: string
  anchor: string
  after: string
  href: string
}

export const researchKycProbeLinks: Record<string, KycProbeContextualLink> = {
  'document-ai-for-kyc-kyb-and-supplier-verification': {
    heading: 'The verification boundary',
    before: 'An extracted name or licence number is evidence to check, not a verified identity. Keep the source document and field-level confidence visible, then compare the result with independent records. Explore ',
    anchor: 'document intelligence for verification',
    after: ' when designing that handoff.',
    href: 'https://kycprobe.com/capabilities/document-intelligence/',
  },
  'from-trade-licence-to-procurement-ready-vendor-record': {
    heading: 'Verified business fields',
    before: 'A procurement record should distinguish the text read from a trade licence from the legal entity confirmed against a current source. Check registration status and ownership separately before a vendor is approved. See ',
    anchor: 'UAE business verification',
    after: ' for the checks that support that step.',
    href: 'https://kycprobe.com/capabilities/business-verification/',
  },
  'why-generic-ai-struggles-with-trade-licences-and-regulatory-documents': {
    heading: 'From source to decision',
    before: 'A plausible extraction can still be wrong on an expiry date, a bilingual name, or a licence category. Preserve the source region and route uncertain fields to a person before they affect a regulated decision. See ',
    anchor: 'document extraction with review',
    after: ' for a more controlled approach.',
    href: 'https://kycprobe.com/capabilities/document-intelligence/',
  },
  'procurement-fraud-often-begins-with-a-small-data-change': {
    heading: 'Bank-detail changes',
    before: 'When a supplier requests a new payment account, a valid IBAN format does not establish who owns it. Hold the change for independent confirmation and a second approver. Compare ',
    anchor: 'bank account ownership verification',
    after: ' with the controls in your payment workflow.',
    href: 'https://kycprobe.com/capabilities/bank-account-verification/',
  },
  'vendor-verification-is-not-a-one-time-checkbox': {
    heading: 'Changing ownership and bank details',
    before: 'A vendor can be sound at onboarding and later change its owners, licence, or payment details. Set review triggers and keep each new result alongside the earlier evidence. Explore ',
    anchor: 'ongoing verification workflows',
    after: ' for how those checks can reach the right reviewer.',
    href: 'https://kycprobe.com/workflows/',
  },
  'document-ai-for-arabic-and-english-business-records': {
    heading: 'Field extraction across languages',
    before: 'Arabic and English values may describe the same entity while using different spellings or field order. Retain the original text, normalized value, and source region so a reviewer can resolve mismatches. See ',
    anchor: 'document intelligence',
    after: ' for the extraction layer.',
    href: 'https://kycprobe.com/capabilities/document-intelligence/',
  },
  'designing-human-review-for-ai-extracted-documents': {
    heading: 'The reviewer decision',
    before: 'A review queue needs the extracted value, its source, the reason for the exception, and an explicit approve or correct action. That makes the human decision traceable. Explore ',
    anchor: 'exception routing and human review',
    after: ' as part of the workflow design.',
    href: 'https://kycprobe.com/workflows/',
  },
}

export const insightKycProbeLinks: Record<string, KycProbeContextualLink> = {
  'banking-third-party-risk-vendoreye': {
    heading: 'Risk signals and accountable review',
    before: 'A bank assessing a supplier needs screening results in context: entity match, source, date, and the reviewer’s disposition. A raw hit should not automatically block or clear a vendor. See ',
    anchor: 'screening and review data',
    after: ' for the underlying signal layer.',
    href: 'https://kycprobe.com/capabilities/aml-screening/',
  },
}
