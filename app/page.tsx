export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For Team Leads &amp; Managers
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Every Meeting Has a{" "}
          <span className="text-[#58a6ff]">Price Tag</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your Google or Outlook calendar and watch the dollar cost of your meetings tick up in real time — based on actual attendee salaries. Get post-meeting cost summaries delivered to your inbox.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-lg"
        >
          Start Free Trial — $8/mo
        </a>
        <div className="mt-12 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#8b949e]">Weekly All-Hands · 12 attendees</span>
            <span className="text-xs bg-[#1f2937] text-green-400 px-2 py-0.5 rounded-full">LIVE</span>
          </div>
          <div className="text-4xl font-mono font-bold text-[#f85149] mb-1">$247.83</div>
          <div className="text-sm text-[#8b949e]">and counting... (23 min elapsed)</div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="bg-[#0d1117] rounded-lg p-3">
              <div className="text-lg font-bold text-white">$648</div>
              <div className="text-xs text-[#8b949e]">avg/meeting</div>
            </div>
            <div className="bg-[#0d1117] rounded-lg p-3">
              <div className="text-lg font-bold text-white">$9,200</div>
              <div className="text-xs text-[#8b949e]">this month</div>
            </div>
            <div className="bg-[#0d1117] rounded-lg p-3">
              <div className="text-lg font-bold text-white">34%</div>
              <div className="text-xs text-[#8b949e]">over budget</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold mb-2 uppercase tracking-wide">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$8</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Google & Outlook calendar sync",
              "Real-time cost counter during meetings",
              "Salary data per team member",
              "Post-meeting email cost summaries",
              "Monthly cost reports & trends",
              "Unlimited meetings & attendees"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does it calculate meeting costs?",
              a: "You enter each team member's annual salary (or a role-based estimate). We divide by working hours per year to get an hourly rate, then multiply by meeting duration and attendee count in real time."
            },
            {
              q: "Does it integrate with Google Calendar and Outlook?",
              a: "Yes. Connect via OAuth and we use webhooks to detect when meetings start and end, automatically tracking costs without any manual input."
            },
            {
              q: "Who can see the meeting cost?",
              a: "You control visibility. Share a live cost link with all attendees to create accountability, or keep it private for manager-only reporting."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
