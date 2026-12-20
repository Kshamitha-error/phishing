
import { useState } from "react";
import axios from "axios";
import {
  ShieldCheck,
  MessageSquare,
  Link as LinkIcon,
  Mail,
  ScanSearch,
  ArrowRight,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Info,
  ExternalLink
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const checkTypes = [
  { id: "message", label: "Message", icon: MessageSquare },
  { id: "link", label: "URL", icon: LinkIcon },
  { id: "email", label: "Email", icon: Mail }
];

function Home() {
  const [activeType, setActiveType] = useState("message");
  const [platform, setPlatform] = useState("SMS");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [breachResult, setBreachResult] = useState(null);
  const [error, setError] = useState("");

  const handleTypeChange = (type) => {
    setActiveType(type);
    setContent("");
    setResult(null);
    setBreachResult(null);
    setError("");
  };

  const handleBreachCheck = async () => {
    if (!content.trim()) {
      setError("Please enter an email address.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setBreachResult(null);

    try {
      const response = await axios.post(
        `${API_URL}/breaches/check`,
        { email: content.trim() }
      );

      setBreachResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to check this email address. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (activeType === "email") {
      await handleBreachCheck();
      return;
    }

    if (!content.trim()) {
      setError(
        activeType === "link"
          ? "Please enter a website URL."
          : "Please enter a message."
      );
      return;
    }

    if (content.length > 10000) {
      setError("Input must be less than 10,000 characters.");
      return;
    }

    if (activeType === "link") {
      try {
        const url = new URL(content.trim());

        if (
          !["http:", "https:"].includes(url.protocol) ||
          !url.hostname.includes(".") ||
          url.username ||
          url.password
        ) {
          throw new Error("Invalid URL");
        }
      } catch {
        setError("Please enter a valid website URL.");
        return;
      }
    }

    setLoading(true);
    setError("");
    setResult(null);
    setBreachResult(null);

    try {
      const response = await axios.post(
        `${API_URL}/scans/analyze`,
        {
          platform: activeType === "link" ? "Website" : platform,
          content: content.trim()
        }
      );

      setResult(response.data.scan);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to complete the analysis. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setContent("");
    setResult(null);
    setBreachResult(null);
    setError("");
  };

  const isWebsite = result?.platform === "Website";
  const isSafe = result?.result === "Legitimate";
  const isSuspicious =
    result?.result === "Phishing" ||
    result?.result === "Suspicious";

  const resultLabel = isWebsite
    ? isSuspicious
      ? "Known Threat Detected"
      : "No Known Threats Found"
    : isSafe
      ? "Likely Legitimate"
      : isSuspicious
        ? "Suspicious"
        : "Unable to determine";

  const placeholder = {
    message: "Enter message",
    link: "Enter website URL",
    email: "Enter email address"
  };

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-tag">
            <ShieldCheck size={16} />
            PHISHGUARD SECURITY PLATFORM
          </div>

          <h1>
            Threat Detection &
            <span> Exposure Analysis</span>
          </h1>

          <p>
            Analyze messages, website URLs and email addresses
            for potential phishing threats and known data breaches.
          </p>
        </div>

        <div className="hero-shield">
          <ShieldCheck size={100} strokeWidth={1.2} />
        </div>
      </section>

      <section className="checker-section">
        <div className="checker-heading">
          <h2>Security Analysis</h2>
          <p>Select an analysis type.</p>
        </div>

        <div className="checker-card">
          <div className="checker-tabs">
            {checkTypes.map((type) => {
              const Icon = type.icon;

              return (
                <button
                  key={type.id}
                  type="button"
                  className={`check-tab ${
                    activeType === type.id ? "active" : ""
                  }`}
                  onClick={() => handleTypeChange(type.id)}
                >
                  <Icon size={19} />
                  {type.label}
                </button>
              );
            })}
          </div>

          {activeType === "message" && (
            <div className="input-group">
              <label htmlFor="platform">Platform</label>

              <select
                id="platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
              >
                <option value="SMS">SMS</option>
                <option value="WhatsApp">WhatsApp</option>
              </select>
            </div>
          )}

          <div className="input-group">
            <label htmlFor="security-content">
              {activeType === "message"
                ? "Enter message"
                : activeType === "link"
                  ? "Enter website URL"
                  : "Enter email address"}
            </label>

            {activeType === "email" ? (
              <input
                id="security-content"
                type="email"
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  setError("");
                  setBreachResult(null);
                }}
                placeholder={placeholder.email}
                maxLength={254}
                autoComplete="off"
              />
            ) : activeType === "link" ? (
              <input
                id="security-content"
                type="url"
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  setError("");
                  setResult(null);
                }}
                placeholder={placeholder.link}
                autoComplete="off"
              />
            ) : (
              <textarea
                id="security-content"
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  setError("");
                  setResult(null);
                }}
                placeholder={placeholder.message}
                rows={6}
                maxLength={10000}
              />
            )}
          </div>

          {error && (
            <div className="error-message">
              <AlertTriangle size={18} />
              {error}
            </div>
          )}

          <div className="checker-actions">
            <button
              className="primary-button"
              onClick={handleAnalyze}
              disabled={loading}
              type="button"
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Analyzing...
                </>
              ) : (
                <>
                  <ScanSearch size={19} />
                  Run Analysis
                  <ArrowRight size={17} />
                </>
              )}
            </button>

            <button
              className="secondary-button"
              onClick={handleReset}
              disabled={loading}
              type="button"
            >
              <RotateCcw size={17} />
              Clear
            </button>
          </div>

          {result && (
            <div
              className={`analysis-result ${
                isSafe
                  ? "safe-result"
                  : isSuspicious
                    ? "danger-result"
                    : "uncertain-result"
              }`}
            >
              <div className="result-header">
                {isSafe ? (
                  <CheckCircle2 size={27} />
                ) : isSuspicious ? (
                  <AlertTriangle size={27} />
                ) : (
                  <Info size={27} />
                )}

                <div>
                  <span>Analysis completed</span>
                  <h3>{resultLabel}</h3>
                </div>
              </div>

              <div className="result-details">
                <div>
                  <span>{isWebsite ? "Threat score" : "Risk score"}</span>
                  <strong>{result.riskScore}/100</strong>
                </div>

                <div>
                  <span>Analysis type</span>
                  <strong>{result.platform}</strong>
                </div>
              </div>

              <div className="result-indicators">
                <h4>Detection indicators</h4>

                {result.indicators?.length > 0 ? (
                  <ul>
                    {result.indicators.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No indicators were detected by the current checks.</p>
                )}
              </div>

              <p className="result-disclaimer">
                {isWebsite
                  ? "This result reflects Google's known threat data at the time of checking. No known match does not guarantee that a website is safe."
                  : "This is an automated preliminary assessment and does not guarantee that a message is safe."}
              </p>
            </div>
          )}

          {breachResult && (
            <div
              className={`analysis-result ${
                breachResult.status === "found"
                  ? "danger-result"
                  : "safe-result"
              }`}
            >
              <div className="result-header">
                {breachResult.status === "found" ? (
                  <AlertTriangle size={27} />
                ) : (
                  <CheckCircle2 size={27} />
                )}

                <div>
                  <span>Email exposure lookup completed</span>
                  <h3>
                    {breachResult.status === "found"
                      ? "Breach records found"
                      : "No breach records found"}
                  </h3>
                </div>
              </div>

              <div className="result-details">
                <div>
                  <span>Breaches found</span>
                  <strong>{breachResult.breachCount}</strong>
                </div>

                <div>
                  <span>Lookup status</span>
                  <strong>
                    {breachResult.status === "found"
                      ? "Records found"
                      : "No public match"}
                  </strong>
                </div>
              </div>

              {breachResult.status === "found" && (
                <div className="result-indicators">
                  <h4>Breach details</h4>

                  {breachResult.breaches.map((breach, index) => (
                    <div
                      className="breach-item"
                      key={`${breach.name}-${index}`}
                    >
                      <strong>{breach.title || breach.name}</strong>

                      <p>
                        Domain: {breach.domain || "Not specified"}
                      </p>

                      <p>
                        Breach date: {breach.breachDate || "Not specified"}
                      </p>

                      <p>
                        Exposed data:{" "}
                        {breach.dataClasses?.length
                          ? breach.dataClasses.join(", ")
                          : "Not specified"}
                      </p>

                      <p>
                        Verified:{" "}
                        {breach.isVerified ? "Yes" : "Not verified"}
                      </p>

                      {breach.reference && (
                        <a
                          href={breach.reference}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="breach-link"
                        >
                          View reference
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <p className="result-disclaimer">
                {breachResult.status === "found"
                  ? "This address appears in the breach records returned by the provider. Secure affected accounts and change reused passwords."
                  : "No matching records were returned by the provider. This does not prove that the address has never been exposed."}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
