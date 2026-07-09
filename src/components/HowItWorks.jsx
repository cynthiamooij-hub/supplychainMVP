export default function HowItWorks() {
  return (
    <section style={{ borderTop: '0.5px solid var(--tc-border)' }}>
      <div className="tc-page py-2xl md:py-3xl">
        <p className="tc-subhead mb-md">How It Works</p>
        <h2 className="tc-h2 max-w-content mb-md">The Smart Intake Model</h2>
        <p className="tc-body max-w-content mb-xl">
          Long questionnaires sent to every supplier produce low response rates and unreliable data. The
          Corporate recognises existing standards instead: if you already hold a valid EcoVadis scorecard,
          you are exempt from the full assessment. Everyone else completes one single, structured
          assessment — once, clearly.
        </p>

        <div className="tc-grid-2">
          <div className="tc-card-elevated">
            <h3 className="tc-h3 mb-sm">Recognise existing standards</h3>
            <p className="tc-body">
              A valid EcoVadis scorecard already demonstrates your performance. Submit it and you're done
              — no further assessment required.
            </p>
          </div>
          <div className="tc-card-elevated">
            <h3 className="tc-h3 mb-sm">Ask once, then partner</h3>
            <p className="tc-body">
              The assessment is the start of a working relationship, not a one-off audit. Strong
              performers earn preferential standing with The Corporate.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
