import { Link } from "wouter";

export default function Privacy() {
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
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          Legal
        </div>
        <h1>Privacy Policy</h1>
        <p className="meta">Last Updated: <strong>June 27, 2026</strong></p>

        <div className="content-card">
          <div className="section">
            <h2>1. Introduction</h2>
            <p>This Privacy Policy explains what data U-bot#9111 collects, how it is used, and how it is protected. By using U-bot, you agree to the practices described in this policy.</p>
          </div>

          <div className="section">
            <h2>2. Data We Collect</h2>
            <p>U-bot collects only the minimum data required to operate its features:</p>
            <ul>
              <li><strong>Guild (Server) Settings</strong> — configuration such as welcome channel, log channel, moderation thresholds, and reaction role mappings. Stored per-server.</li>
              <li><strong>Moderation Records</strong> — warnings, kicks, bans, and mutes issued via bot commands, including the target user ID, moderator user ID, reason, and timestamp.</li>
              <li><strong>User IDs and Message IDs</strong> — used transiently for features like reaction roles and auto-moderation. No message content is persistently stored.</li>
            </ul>
          </div>

          <div className="section">
            <h2>3. Data We Do Not Collect</h2>
            <ul>
              <li>Message content (beyond what is needed for real-time auto-moderation evaluation)</li>
              <li>Voice data or attachments</li>
              <li>Personal information such as email addresses, real names, or payment details</li>
              <li>Data from servers U-bot is not a member of</li>
            </ul>
          </div>

          <div className="section">
            <h2>4. How We Use Data</h2>
            <p>Collected data is used solely to:</p>
            <ul>
              <li>Deliver the bot's core features (moderation, welcome messages, reaction roles, etc.)</li>
              <li>Allow server administrators to configure per-server settings</li>
              <li>Maintain moderation audit logs accessible to server administrators</li>
            </ul>
            <p>We do not sell, share, or use collected data for advertising or profiling purposes.</p>
          </div>

          <div className="section">
            <h2>5. Data Retention</h2>
            <p>Server configuration and moderation records are retained as long as U-bot remains in your server. When U-bot is removed from a server, you may request deletion of all associated data by contacting us through the support server. We will process such requests within a reasonable timeframe.</p>
          </div>

          <div className="section">
            <h2>6. Data Security</h2>
            <p>We take reasonable technical measures to protect stored data, including using encrypted database connections and restricting access to production systems. However, no system can guarantee absolute security.</p>
          </div>

          <div className="section">
            <h2>7. Third-Party Services</h2>
            <p>U-bot operates within Discord's platform and is subject to <a href="https://discord.com/privacy" style={{ color: '#5865f2' }} target="_blank" rel="noopener noreferrer">Discord's Privacy Policy</a>. We do not share your data with any other third parties.</p>
          </div>

          <div className="section">
            <h2>8. Children's Privacy</h2>
            <p>U-bot is not directed at children under the age of 13. We do not knowingly collect data from children under 13. If you believe a child has provided us with personal data, please contact us immediately.</p>
          </div>

          <div className="section">
            <h2>9. Changes to This Policy</h2>
            <p>This Privacy Policy may be updated at any time. Continued use of U-bot after changes are posted constitutes acceptance of the revised policy.</p>
          </div>

          <div className="section">
            <h2>10. Contact</h2>
            <p>For privacy-related questions or data deletion requests, please reach out through the official U-bot support server.</p>
          </div>
        </div>

        <p className="footer-note">Also see our <Link href="/terms">Terms of Service</Link>.</p>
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
