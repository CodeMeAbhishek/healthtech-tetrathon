// Rule-based decision tree for deterministic medical safety
export function getTriageResult(classificationOutput) {
  // classificationOutput format: { labels: ['fever', 'chest pain'], scores: [0.9, 0.1] }
  const topLabel = classificationOutput.labels[0];
  const confidence = classificationOutput.scores[0];

  let result = {
    tier: 1,
    recommendation: "Home Care",
    rationale: "Your symptoms appear to be mild and manageable at home. Rest and hydrate.",
    redFlags: [],
    confidence: Math.round(confidence * 100)
  };

  // Tier 3: Proceed immediately to facility (Red Flags)
  if (topLabel.includes("chest pain") || topLabel.includes("breathing difficulty")) {
    result.tier = 3;
    result.recommendation = "Proceed immediately to the nearest medical facility.";
    result.rationale = `Your symptoms indicate a potentially life-threatening condition related to ${topLabel}. Immediate emergency medical attention is required.`;
    result.redFlags = ["Possible cardiac event", "Severe respiratory distress"];
  } 
  // Tier 2: Consult within 48 hours
  else if (topLabel.includes("fever") || topLabel.includes("stomach ache") || topLabel.includes("headache")) {
    if (confidence > 0.6) {
        result.tier = 2;
        result.recommendation = "Consult a doctor within 48 hours.";
        result.rationale = `You are experiencing significant ${topLabel}. While it may not be an immediate emergency, it requires medical evaluation to prevent complications.`;
        result.redFlags = ["Persistent symptom requiring clinical diagnosis"];
    }
  }
  // Tier 1 is the default fallback

  return result;
}
