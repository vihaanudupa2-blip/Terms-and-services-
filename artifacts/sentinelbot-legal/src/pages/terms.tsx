import { Link } from "wouter";

export default function Terms() {
  return (
    <>
      <header className="legal-header">
        <Link href="/">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5865f2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          <span>U-<span className="accent">bot</span></span>
        </Link>
      </header>

      <main className="legal-main">
        <div className="badge">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          Legal
        </div>
        <h1>Terms of Service</h1>
        <p className="meta">Last Updated: <strong>June 27, 2026</strong></p>

        <div className="content-card">
          <div className="section">
            <h2>1. Acceptance of Terms</h2>
            <p>By inviting U-bot to your Discord server or interacting with it in any way, you agree to be bound by these Terms of Service. If you do not agree to these terms, please remove U-bot from your server immediately.</p>
            <p>These terms apply to all users, server administrators, and any other parties who interact with U-bot.</p>
          </div>

          <div className="section">
            <h2>2. Description of Service</h2>
            <p>U-bot is a Discord bot that provides server moderation, auto-moderation, member management, welcome/goodbye messages, reaction roles, and related utility features. The service is provided free of charge and is subject to change at any time without prior notice.</p>
          </div>

          <div className="section">
            <h2>3. Acceptable Use</h2>
            <p>You agree <strong>NOT</strong> to use U-bot to:</p>
            <ul>
              <li>Violate Discord's Terms of Service or Community Guidelines</li>
              <li>Harass, threaten, or harm other users</li>
              <li>Conduct illegal activities of any kind</li>
              <li>Attempt to exploit, reverse engineer, or abuse the bot</li>
              <li>Spam or flood the bot with commands in a way that degrades service</li>
              <li>Use the bot to collect, store, or distribute user data beyond its intended purpose</li>
            </ul>
            <p>Violation of these terms may result in your server or user account being blacklisted from using U-bot.</p>
          </div>

          <div className="section">
            <h2>4. Server Administrator Responsibility</h2>
            <p>Server administrators who invite U-bot are responsible for ensuring it is configured appropriately for their community. Administrators are responsible for how the bot is used in their server and must ensure their members are aware of any moderation features in use, including auto-moderation and logging.</p>
          </div>

          <div className="section">
            <h2>5. Data and Privacy</h2>
            <p>Your use of U-bot is also governed by our <Link href="/privacy" style={{ color: '#5865f2' }}>Privacy Policy</Link>. By using U-bot, you consent to the data practices described in that policy. U-bot stores only the minimum data necessary to provide its features, including server settings and moderation records.</p>
          </div>

          <div className="section">
            <h2>6. Availability and Uptime</h2>
            <p>U-bot is provided on a best-effort basis. We do not guarantee continuous, uninterrupted availability. The bot may go offline for maintenance, updates, or other reasons at any time. We are not liable for any consequences resulting from downtime or unavailability.</p>
          </div>

          <div className="section">
            <h2>7. Disclaimer of Warranties</h2>
            <p>U-bot is provided "as is" without warranties of any kind, either express or implied. We do not warrant that the bot will be error-free, secure, or free from harmful components. You use U-bot entirely at your own risk.</p>
          </div>

          <div className="section">
            <h2>8. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, the U-bot development team shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the bot, even if we have been advised of the possibility of such damages.</p>
          </div>

          <div className="section">
            <h2>9. Termination</h2>
            <p>We reserve the right to restrict or terminate access to U-bot for any server or user at any time, with or without notice, for conduct that we believe violates these Terms of Service or is otherwise harmful to other users, the service, or third parties.</p>
          </div>

          <div className="section">
            <h2>10. Changes to These Terms</h2>
            <p>These Terms of Service may be updated at any time. Continued use of U-bot following any changes constitutes acceptance of the revised terms. It is your responsibility to review these terms periodically.</p>
          </div>

          <div className="section">
            <h2>11. Contact</h2>
            <p>If you have questions about these Terms of Service, please reach out through the official U-bot support server.</p>
          </div>
        </div>

        <p className="footer-note">Also see our <Link href="/privacy">Privacy Policy</Link>.</p>
      </main>

      <footer className="legal-footer">
        <Link href="/terms">Terms of Service</Link>
        <Link href="/privacy">Privacy Policy</Link>
        <br/><br/>
        © 2026 U-bot. Not affiliated with Discord Inc.
      </footer>
    </>
  );
}
