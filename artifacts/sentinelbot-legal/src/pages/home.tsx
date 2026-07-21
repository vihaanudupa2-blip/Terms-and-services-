import { Link } from "wouter";

export default function Home() {
  return (
    <>
      <main className="home-main">
        <svg className="logo" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#5865f2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
        <h1>U-<span className="accent">bot</span></h1>
        <p>Legal documents for U-bot#9111</p>
        <div className="links">
          <Link href="/terms" className="card-link">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5865f2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
            <span>Terms of Service</span>
            <small>Usage rules &amp; legal terms</small>
          </Link>
          <Link href="/privacy" className="card-link">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5865f2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span>Privacy Policy</span>
            <small>What data we collect &amp; why</small>
          </Link>
        </div>
      </main>
      <footer className="home-footer">© 2026 U-bot. Not affiliated with Discord Inc.</footer>
    </>
  );
}
