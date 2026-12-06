
import { useState } from "react";
import {
  ShieldCheck,
  Search,
  Link,
  MessageSquareWarning,
  Phone,
  Lock,
  AlertTriangle,
  CheckCircle,
  Menu,
  X
} from "lucide-react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  function scanMessage() {
    if (!message.trim()) {
      alert("Please enter a message first!");
      return;
    }

    const text = message.toLowerCase();

    const rules = [
      {
        words: ["kyc", "account blocked", "update immediately", "suspended"],
        reason: "Urgent KYC or account blocking warning"
      },
      {
        words: ["lottery", "won", "prize money", "claim your prize"],
        reason: "Unexpected lottery or prize offer"
      },
      {
        words: ["instant loan", "guaranteed loan", "processing fee", "advance fee"],
        reason: "Suspicious loan offer or advance payment"
      },
      {
        words: ["otp", "pin", "password", "share your code"],
        reason: "Request for confidential information"
      },
      {
        words: ["click here", "verify now", "urgent", "limited time"],
        reason: "Urgent action or suspicious request"
      }
    ];

    const detected = rules.filter(rule =>
      rule.words.some(word => text.includes(word))
    );

    const hasLink = /https?:\/\/|www\./i.test(message);
    const score = Math.min(100, detected.length * 25 + (hasLink ? 20 : 0));

    let level = "Low Risk";

    if (score >= 60) {
      level = "High Risk";
    } else if (score >= 25) {
      level = "Medium Risk";
    }

    setResult({
      score,
      level,
      reasons: detected.map(item => item.reason),
      hasLink
    });
  }

  function clearMessage() {
    setMessage("");
    setResult(null);
  }

  return (
    <div className="app">

      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#home" className="logo">
          <ShieldCheck size={32} />
          <span>Scam<span className="highlight">Shield</span></span>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "show" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#scanner" onClick={() => setMenuOpen(false)}>Scan Message</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#safety" onClick={() => setMenuOpen(false)}>Safety Tips</a>
        </div>
      </nav>

      {/* HERO SECTION */}

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tag">YOUR DIGITAL SAFETY PARTNER</span>

          <h1>
            Don't Get Tricked.
            <br />
            <span>Stay Protected.</span>
          </h1>

          <p>
            Detect suspicious messages, identify scam warning signs
            and protect your personal information with ScamShield.
          </p>

          <a href="#scanner" className="primary-button">
            Scan a Message <Search size={18} />
          </a>
        </div>

        <div className="hero-icon">
          <ShieldCheck size={150} strokeWidth={1.3} />
          <div className="floating-icon">
            <Lock size={28} />
          </div>
        </div>
      </section>

      {/* SCANNER SECTION */}

      <section className="scanner-section" id="scanner">
        <div className="section-heading">
          <span className="tag">MESSAGE SECURITY CHECK</span>
          <h2>Scam Message Scanner</h2>
          <p>
            Paste a suspicious SMS below to check for warning signs.
          </p>
        </div>

        <div className="scanner-card">
          <label htmlFor="message">
            Enter your suspicious message
          </label>

          <textarea
            id="message"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setResult(null);
            }}
            placeholder="Example: Your bank account will be blocked. Update your KYC immediately..."
          />

          <div className="scanner-actions">
            <button className="primary-button" onClick={scanMessage}>
              <Search size={18} />
              Scan Message
            </button>

            <button className="reset-button" onClick={clearMessage}>
              Clear
            </button>
          </div>

          {result && (
            <div className="result-card">
              <div className="result-top">
                {result.level === "High Risk" ? (
                  <AlertTriangle color="#e54848" size={34} />
                ) : result.level === "Medium Risk" ? (
                  <AlertTriangle color="#d18a18" size={34} />
                ) : (
                  <CheckCircle color="#16a36a" size={34} />
                )}

                <div>
                  <h3>{result.level}</h3>
                  <p>Risk score: {result.score}/100</p>
                </div>
              </div>

              <div className="progress">
                <div
                  style={{
                    width: `${result.score}%`,
                    background:
                      result.level === "High Risk"
                        ? "#e54848"
                        : result.level === "Medium Risk"
                        ? "#d18a18"
                        : "#16a36a"
                  }}
                />
              </div>

              <h4>Warning signs detected:</h4>

              {result.reasons.length > 0 ? (
                <ul>
                  {result.reasons.map((reason, index) => (
                    <li key={index}>{reason}</li>
                  ))}
                </ul>
              ) : (
                <p>
                  No obvious warning keywords detected.
                  This does not prove the message is genuine.
                </p>
              )}

              {result.hasLink && (
                <p className="link-warning">
                  ⚠️ This message contains a link.
                  Check it independently before opening.
                </p>
              )}

              <div className="advice">
                <strong>What should you do?</strong>
                <p>
                  Never share OTPs, passwords, PINs or bank details.
                  Avoid unknown links and verify unexpected requests
                  through official channels.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FEATURES SECTION */}

      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="tag">OUR FEATURES</span>
          <h2>Stay Safe From Online Scams</h2>
          <p>Simple tools to help you stay protected.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <MessageSquareWarning size={38} />
            <h3>SMS Detection</h3>
            <p>
              Check suspicious SMS messages for common scam warning signs.
            </p>
          </div>

          <div className="feature-card">
            <Link size={38} />
            <h3>Link Awareness</h3>
            <p>
              Learn to identify suspicious links and phishing websites.
            </p>
          </div>

          <div className="feature-card">
            <Phone size={38} />
            <h3>Call Safety</h3>
            <p>
              Learn how to identify suspicious callers and impersonation attempts.
            </p>
          </div>

          <div className="feature-card">
            <Lock size={38} />
            <h3>Data Protection</h3>
            <p>
              Protect your OTP, PIN, passwords and banking information.
            </p>
          </div>
        </div>
      </section>

      {/* SAFETY TIPS */}

      <section className="safety-section" id="safety">
        <span className="tag">STAY ALERT</span>

        <h2>Important Safety Tips</h2>

        <div className="safety-list">
          <p><CheckCircle /> Never share your OTP or ATM PIN.</p>
          <p><CheckCircle /> Avoid clicking unknown links.</p>
          <p><CheckCircle /> Never pay to claim an unexpected lottery prize.</p>
          <p><CheckCircle /> Verify bank requests through official channels.</p>
          <p><CheckCircle /> Report financial cyber fraud by calling 1930 in India.</p>
        </div>

        <a
          href="https://cybercrime.gov.in/"
          target="_blank"
          rel="noreferrer"
        >
          Visit Cyber Crime Portal
        </a>
      </section>

      {/* FOOTER */}

      <footer>
        <ShieldCheck size={27} />
        <p>ScamShield © 2026 | Think Before You Click.</p>
        <small>
          Basic warning tool. Results are not guaranteed security verdicts.
        </small>
      </footer>

    </div>
  );
}

export default App;
