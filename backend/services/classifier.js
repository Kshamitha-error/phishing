
const trainingData = [
  // Legitimate messages
  { text: "hello how are you see you tomorrow", label: "Legitimate" },
  { text: "your meeting is scheduled for tomorrow morning", label: "Legitimate" },
  { text: "your order has been delivered successfully", label: "Legitimate" },
  { text: "please find the attached project report", label: "Legitimate" },
  { text: "your class starts at nine tomorrow", label: "Legitimate" },
  { text: "thank you for attending the meeting", label: "Legitimate" },
  { text: "your appointment is confirmed for monday", label: "Legitimate" },
  { text: "the monthly report is ready for review", label: "Legitimate" },
  { text: "your payment was received successfully", label: "Legitimate" },
  { text: "please submit your assignment before friday", label: "Legitimate" },
  { text: "your delivery will arrive tomorrow", label: "Legitimate" },
  { text: "the team meeting has been rescheduled", label: "Legitimate" },
  { text: "your registration was completed successfully", label: "Legitimate" },
  { text: "the college office will remain closed today", label: "Legitimate" },
  { text: "thank you for your feedback and support", label: "Legitimate" },

  // Phishing messages
  { text: "claim your prize immediately", label: "Phishing" },
  { text: "your account has been suspended verify now", label: "Phishing" },
  { text: "urgent update your bank details", label: "Phishing" },
  { text: "you have won a free reward click here", label: "Phishing" },
  { text: "confirm your password to avoid account closure", label: "Phishing" },
  { text: "your account will be blocked unless you verify", label: "Phishing" },
  { text: "claim your cash reward before it expires", label: "Phishing" },
  { text: "verify your banking information immediately", label: "Phishing" },
  { text: "you are selected for a guaranteed free gift", label: "Phishing" },
  { text: "send your login details to unlock your account", label: "Phishing" },
  { text: "urgent action required to prevent account suspension", label: "Phishing" },
  { text: "click the link to receive your unexpected reward", label: "Phishing" },
  { text: "your payment failed update your card details now", label: "Phishing" },
  { text: "confirm your personal information to claim the prize", label: "Phishing" },
  { text: "you won a lottery send details to receive money", label: "Phishing" }
];

// Tokenize text, including letters and numbers from different languages.
const tokenize = (text) =>
  text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];

const SMOOTHING = 1;
const PHISHING_THRESHOLD = 70;
const LEGITIMATE_THRESHOLD = 30;
const NEUTRAL_SCORE = 50;

function trainModel() {
  const model = {
    Phishing: {},
    Legitimate: {}
  };

  const totals = {
    Phishing: 0,
    Legitimate: 0
  };

  const documentCounts = {
    Phishing: 0,
    Legitimate: 0
  };

  const vocabulary = new Set();

  for (const item of trainingData) {
    documentCounts[item.label]++;

    for (const word of tokenize(item.text)) {
      vocabulary.add(word);

      model[item.label][word] =
        (model[item.label][word] || 0) + 1;

      totals[item.label]++;
    }
  }

  return {
    model,
    totals,
    documentCounts,
    vocabulary
  };
}

const trainedModel = trainModel();

function predict(text) {
  // Unsupported or invalid input receives a neutral result.
  if (typeof text !== "string" || !text.trim()) {
    return {
      result: "Suspicious",
      riskScore: NEUTRAL_SCORE
    };
  }

  const { model, totals, documentCounts, vocabulary } =
    trainedModel;

  // Ignore words that are not present in the training vocabulary.
  const words = tokenize(text).filter(word =>
    vocabulary.has(word)
  );

  // No recognized evidence means no confident classification.
  if (words.length === 0) {
    return {
      result: "Suspicious",
      riskScore: NEUTRAL_SCORE
    };
  }

  const totalDocuments =
    documentCounts.Phishing + documentCounts.Legitimate;

  const scores = {};

  for (const label of ["Phishing", "Legitimate"]) {
    // Calculate prior probability from training examples.
    const prior =
      documentCounts[label] / totalDocuments;

    let score = Math.log(prior);

    // Multinomial Naive Bayes with Laplace smoothing.
    const denominator =
      totals[label] + SMOOTHING * vocabulary.size;

    for (const word of words) {
      const count = model[label][word] || 0;

      const probability =
        (count + SMOOTHING) / denominator;

      score += Math.log(probability);
    }

    scores[label] = score;
  }

  const difference =
    scores.Phishing - scores.Legitimate;

  // Convert the score difference into a bounded triage score.
  // This is NOT a calibrated probability.
  const boundedDifference =
    Math.max(-30, Math.min(30, difference));

  const probability =
    1 / (1 + Math.exp(-boundedDifference));

  const riskScore = Math.max(
    0,
    Math.min(100, Math.round(probability * 100))
  );

  let result = "Suspicious";

  if (riskScore >= PHISHING_THRESHOLD) {
    result = "Phishing";
  } else if (riskScore <= LEGITIMATE_THRESHOLD) {
    result = "Legitimate";
  }

  return {
    result,
    riskScore
  };
}

module.exports = predict;
