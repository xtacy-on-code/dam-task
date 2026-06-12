export const mockResult = {
  claim: "Your SBI account has been suspended. Click here to verify your KYC immediately or your account will be permanently blocked: http://sbi-kyc-verify.net",
  verdict: "Scam",
  confidence: "High",
  riskSigns: [
    {
      id: 1,
      title: "Suspicious URL",
      description: "The link uses a fake domain (sbi-kyc-verify.net) unrelated to the official SBI website (sbi.co.in)."
    },
    {
      id: 2,
      title: "Urgency Tactic",
      description: "Creates panic with 'permanently blocked' threat to pressure immediate action without thinking."
    },
    {
      id: 3,
      title: "KYC Phishing Pattern",
      description: "Matches known WhatsApp phishing patterns targeting Indian bank customers for credential theft."
    }
  ],
  nextSteps: [
    "Do not click the link",
    "Report the message to cybercrime.gov.in",
    "Contact SBI directly at 1800-11-2211 to verify"
  ],
  evidence: [
    {
      id: 1,
      source: "SBI Official Website",
      url: "https://sbi.co.in",
      note: "Official domain confirmed as sbi.co.in — no match with the link in this message."
    },
    {
      id: 2,
      source: "Cybercrime Portal",
      url: "https://cybercrime.gov.in",
      note: "This message pattern is listed under known KYC scam templates."
    }
  ]
}