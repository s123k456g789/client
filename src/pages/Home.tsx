import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="page home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">miniBeton</span>
          <h1>הבית הדיגיטלי של הקבלנים והלקוחות</h1>
          <p>
            ניהול ההגשה וההרשמה בקו נקי, אלגנטי ואירופאי. בחר את הדרך שלך וגש לטופס המתאים בהתאם לתפקידך.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/signin">
              כניסה
            </Link>
            <Link className="button button-secondary" to="/signup">
              עדיין לא נרשמת? לחץ כאן
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
