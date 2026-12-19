
function ResultCard({ result }) {
  if (!result?.scan) return null;

  const scan = result.scan;

  const statusClass =
    scan.result === "Phishing"
      ? "danger"
      : scan.result === "Legitimate"
      ? "safe"
      : "warning";

  return (
    <div className="result-card">
      <div className="result-heading">
        <div>
          <span className="eyebrow">SCAN COMPLETED</span>
          <h2>Security Assessment</h2>
        </div>

        <span className={`result-status ${statusClass}`}>
          {scan.result}
        </span>
      </div>

      <div className="result-summary">
        <div>
          <span>Communication channel</span>
          <strong>{scan.platform}</strong>
        </div>

        <div>
          <span>Risk score</span>
          <strong>{scan.riskScore}%</strong>
        </div>
      </div>

      <div className="risk-section">
        <div className="risk-label">
          <strong>Risk assessment score</strong>
          <span>{scan.riskScore}%</span>
        </div>

        <div className="risk-bar">
          <div
            className={`risk-progress ${statusClass}`}
            style={{
              width: `${Math.max(0, Math.min(100, scan.riskScore))}%`
            }}
          ></div>
        </div>
      </div>

      <div className="indicators">
        <h3>Detected indicators</h3>

        {scan.indicators?.length > 0 ? (
          <ul>
            {scan.indicators.map((indicator, index) => (
              <li key={index}>{indicator}</li>
            ))}
          </ul>
        ) : (
          <p>No indicators were identified by the current checks.</p>
        )}
      </div>

      <div className="result-disclaimer">
        This is a preliminary automated assessment. It does not
        guarantee that content is safe or malicious.
      </div>
    </div>
  );
}

export default ResultCard;
