import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { modules, type Module } from './data/curriculum'

const progressKey = 'marketing-skills-progress-v1'
const palette = ['#df765f', '#a274a0', '#62918a', '#d09d50', '#637ba1', '#bb7868']

function readProgress(): string[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(progressKey) ?? '[]')
    return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string' && modules.some((module) => module.id === id)) : []
  } catch {
    return []
  }
}

function getInitialRoute(): { view: 'home' | 'learn'; moduleId: string } {
  const route = window.location.hash.replace(/^#/, '').split('/')
  const module = modules.find((item) => item.id === route[1])
  return route[0] === 'learn' && module ? { view: 'learn', moduleId: module.id } : { view: 'home', moduleId: modules[0].id }
}

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button className="brand" onClick={onClick} aria-label="Marketing Skills home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-name">marketing<span> skills</span></span>
    </button>
  )
}

function Header({ onHome, onCurriculum, onAbout, view }: { onHome: () => void; onCurriculum: () => void; onAbout: () => void; view: 'home' | 'learn' }) {
  return (
    <header className="site-header">
      <Logo onClick={onHome} />
      <nav className="top-nav" aria-label="Main navigation">
        <button className={view === 'learn' ? 'nav-link active' : 'nav-link'} onClick={onCurriculum}>Curriculum</button>
        <button className="nav-link" onClick={onAbout}>About</button>
      </nav>
      <button className="header-cta" onClick={onCurriculum}>{view === 'learn' ? 'Keep learning' : 'Start learning'} <span aria-hidden="true">↗</span></button>
    </header>
  )
}

function Home({ completed, onStart }: { completed: string[]; onStart: (id?: string) => void }) {
  const featured = modules.slice(0, 3)
  const nextModule = modules.find((module) => !completed.includes(module.id))
  return (
    <>
      <section className="hero page-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> YOUR PRACTICAL MARKETING CLASSROOM</div>
          <h1>Good marketing<br />starts with <em>curiosity.</em></h1>
          <p className="hero-tagline">Learn. Practice. Improve.</p>
          <p className="hero-description">Build a clear foundation, practice useful digital skills, and learn how to make thoughtful marketing decisions—one small lesson at a time.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => onStart()}>Explore the modules <span aria-hidden="true">→</span></button>
            <button className="text-action" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>How it works <span aria-hidden="true">↓</span></button>
          </div>
          <div className="hero-note"><span className="tiny-check">✓</span> Independent learning project <span className="note-divider">·</span> No account needed</div>
        </div>
        <div className="hero-art">
          <div className="art-sun" />
          <div className="art-card art-card-back"><span className="art-kicker">A LITTLE PROGRESS</span><div className="art-line long" /><div className="art-line medium" /><div className="art-line short" /></div>
          <div className="art-card course-preview">
            <div className="preview-top"><span className="preview-label">YOUR LEARNING PATH</span><span className="preview-spark">✳</span></div>
            <div className="preview-progress"><span style={{ width: `${Math.round((completed.length / modules.length) * 100)}%` }} /></div>
            <div className="preview-count">{String(completed.length).padStart(2, '0')} <span>/ {modules.length} modules completed</span></div>
            <div className="preview-next"><div className="preview-icon">{nextModule ? nextModule.number : '✓'}</div><div><small>{nextModule ? `UP NEXT · ${nextModule.time.toUpperCase()}` : 'ALL MODULES COMPLETE'}</small><strong>{nextModule ? nextModule.title : 'Review any module'}</strong></div><span className="preview-arrow">↗</span></div>
            <button className="preview-link" onClick={() => onStart(nextModule?.id)}>Open your learning path <span>→</span></button>
          </div>
          <div className="art-sticker"><span>LEARN<br />BY DOING</span><b>✳</b></div>
          <div className="art-caption">A good question is a great place to start.</div>
        </div>
        <div className="hero-scroll" aria-hidden="true"><span /> SCROLL TO EXPLORE</div>
      </section>

      <section className="quick-facts page-wrap" aria-label="About the curriculum">
        <div><strong>11</strong><span>focused modules</span></div>
        <div><strong>55+</strong><span>practical concepts</span></div>
        <div><strong>0</strong><span>accounts or sign-ups</span></div>
        <div className="facts-note">Start anywhere.<br /><em>Build at your own pace.</em></div>
      </section>

      <section className="featured-section" id="curriculum-home">
        <div className="page-wrap">
          <div className="section-heading">
            <div><div className="eyebrow">THE LEARNING PATH</div><h2>Start with the <em>essentials.</em></h2></div>
            <button className="text-action section-link" onClick={() => onStart()}>View all 11 modules <span aria-hidden="true">→</span></button>
          </div>
          <p className="section-intro">Clear, bite-sized lessons take you from the core ideas to the skills marketers use every day.</p>
          <div className="featured-grid">
            {featured.map((module, index) => <ModuleCard key={module.id} module={module} index={index} onClick={() => onStart(module.id)} />)}
          </div>
        </div>
      </section>

      <section className="steps-section page-wrap" id="how-it-works">
        <div className="steps-intro"><div className="eyebrow">A SIMPLE WAY TO LEARN</div><h2>Small steps.<br /><em>Useful skills.</em></h2><p>No jargon marathon. Each module introduces an idea, shows it in context, and gives you a moment to apply it.</p><button className="text-action" onClick={() => onStart()}>Find your first lesson <span aria-hidden="true">→</span></button></div>
        <div className="steps-list">
          <div className="step-row"><span className="step-number">01</span><div><h3>Understand the idea</h3><p>Read plain-language explanations of the concepts behind everyday marketing.</p></div><span className="step-mark">✳</span></div>
          <div className="step-row"><span className="step-number">02</span><div><h3>See it in practice</h3><p>Explore simple examples that connect each concept to a real-world decision.</p></div><span className="step-mark">◒</span></div>
          <div className="step-row"><span className="step-number">03</span><div><h3>Try it for yourself</h3><p>Use short prompts and knowledge checks to turn reading into active learning.</p></div><span className="step-mark">↗</span></div>
        </div>
      </section>

      <section className="closing-cta"><div className="closing-orbit" aria-hidden="true">✳</div><div className="eyebrow">THERE'S ALWAYS MORE TO LEARN</div><h2>Start wherever<br />you <em>are.</em></h2><p>Choose a topic that interests you. The next step is yours.</p><button className="button button-light" onClick={() => onStart()}>Browse the learning path <span>→</span></button></section>
    </>
  )
}

function ModuleCard({ module, index, onClick, complete = false }: { module: Module; index: number; onClick: () => void; complete?: boolean }) {
  const style = { '--module-accent': palette[index % palette.length] } as CSSProperties
  return (
    <button className="module-card" style={style} onClick={onClick}>
      <div className="module-card-top"><span className="module-index">{module.number}</span><span className="module-card-arrow">↗</span></div>
      <div className="module-card-meta">{module.category.toUpperCase()} <span>·</span> {module.time}</div>
      <h3>{module.title}</h3><p>{module.description}</p>
      <div className="module-card-bottom"><span>{complete ? 'COMPLETED' : `${module.topics.length} TOPICS`}</span><span className="module-card-go">{complete ? '✓' : '→'}</span></div>
    </button>
  )
}

function LearningView({ activeModule, completed, onSelectModule, onToggleComplete, onHome }: {
  activeModule: Module; completed: string[]; onSelectModule: (id: string) => void; onToggleComplete: (id: string) => void; onHome: () => void
}) {
  const [search, setSearch] = useState('')
  const [choice, setChoice] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [answerText, setAnswerText] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const filteredModules = useMemo(() => modules.filter((module) => `${module.title} ${module.category}`.toLowerCase().includes(search.toLowerCase())), [search])
  const moduleIndex = modules.findIndex((module) => module.id === activeModule.id)
  const progress = Math.round((completed.length / modules.length) * 100)

  useEffect(() => {
    setChoice(null)
    setSubmitted(false)
    setAnswerText('')
  }, [activeModule.id])

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT', 'TEXTAREA'].includes((event.target as HTMLElement | null)?.tagName ?? '')) {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  const goToAdjacent = (offset: number) => {
    const nextModule = modules[moduleIndex + offset]
    if (nextModule) {
      onSelectModule(nextModule.id)
      document.getElementById('lesson-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <main className="learning-shell page-wrap" id="lesson-top">
      <aside className="course-sidebar">
        <button className="back-home" onClick={onHome}><span>←</span> Back to home</button>
        <div className="sidebar-label">YOUR LEARNING PATH</div>
        <div className="progress-card"><div className="progress-ring" style={{ '--progress': `${progress * 3.6}deg` } as CSSProperties}><span>{progress}%</span></div><div><strong>{completed.length ? 'Nice momentum.' : 'Ready when you are.'}</strong><p>{completed.length} of {modules.length} modules complete</p></div></div>
        <label className="module-search"><span aria-hidden="true">⌕</span><input ref={searchRef} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a module" aria-label="Find a module" /><kbd>/</kbd></label>
        <div className="sidebar-modules" aria-label="Course modules">
          {filteredModules.map((module) => {
            const index = modules.findIndex((item) => item.id === module.id)
            return <button key={module.id} className={`sidebar-module ${activeModule.id === module.id ? 'selected' : ''}`} onClick={() => onSelectModule(module.id)} style={{ '--module-accent': palette[index % palette.length] } as CSSProperties} aria-current={activeModule.id === module.id ? 'page' : undefined}>
              <span className="side-number">{completed.includes(module.id) ? '✓' : module.number}</span><span className="side-title">{module.title}</span><span className="side-chevron">{activeModule.id === module.id ? '↗' : ''}</span>
            </button>
          })}
          {filteredModules.length === 0 && <p className="no-results">No modules match “{search}”.</p>}
        </div>
        <div className="sidebar-privacy"><span aria-hidden="true">◉</span><p>Your progress stays in this browser. No account needed.</p></div>
      </aside>

      <article className="lesson-content">
        <div className="lesson-breadcrumb"><span>LEARNING PATH</span><span>/</span><span>{activeModule.category.toUpperCase()}</span><span>/</span><span className="crumb-current">MODULE {activeModule.number}</span></div>
        <div className="lesson-heading">
          <div className="lesson-heading-top"><span className="module-pill" style={{ '--module-accent': palette[moduleIndex % palette.length] } as CSSProperties}>MODULE {activeModule.number}</span><span className="lesson-time">◷ &nbsp;{activeModule.time} <span>·</span> {activeModule.level}</span></div>
          <h1>{activeModule.title}</h1><p className="lesson-description">{activeModule.description}</p>
          <div className="outcome-note"><span className="outcome-star">✳</span><div><small>BY THE END, YOU'LL BE ABLE TO</small><p>{activeModule.outcome}</p></div></div>
        </div>

        <div className="concept-heading"><div><div className="eyebrow">THE BUILDING BLOCKS</div><h2>Explore the concepts</h2></div><span>{String(activeModule.topics.length).padStart(2, '0')} short lessons</span></div>
        <div className="concept-list">
          {activeModule.topics.map((topic, index) => <section className="concept-card" key={topic.title}>
            <div className="concept-number" style={{ '--module-accent': palette[moduleIndex % palette.length] } as CSSProperties}>{String(index + 1).padStart(2, '0')}</div>
            <div className="concept-body"><h3>{topic.title}</h3><p>{topic.detail}</p><div className="example-box"><span>IN PRACTICE</span><p>{topic.example}</p></div></div>
          </section>)}
        </div>

        <section className="practice-panel">
          <div className="practice-header"><span className="practice-icon">✳</span><div><div className="eyebrow">YOUR TURN</div><h2>Put it into practice</h2></div></div>
          <p>{activeModule.exercise}</p>
          <label className="practice-input-label" htmlFor="practice-answer">Your working notes <span>Optional · stays on this page only</span></label>
          <textarea id="practice-answer" value={answerText} onChange={(event) => setAnswerText(event.target.value)} placeholder="Make a note for yourself…" rows={3} />
        </section>

        <section className="quiz-panel">
          <div className="quiz-heading"><div><div className="eyebrow">QUICK KNOWLEDGE CHECK</div><h2>One last question.</h2></div><span className="quiz-count">01 / 01</span></div>
          <p className="quiz-question">{activeModule.question}</p>
          <div className="quiz-options" role="group" aria-label="Answer options">
            {activeModule.choices.map((item, index) => {
              const isCorrect = submitted && index === activeModule.answer
              const isWrong = submitted && choice === index && index !== activeModule.answer
              return <label key={item} className={`quiz-option ${choice === index ? 'chosen' : ''} ${isCorrect ? 'correct' : ''} ${isWrong ? 'incorrect' : ''}`}><input type="radio" name={`quiz-${activeModule.id}`} value={index} checked={choice === index} disabled={submitted} onChange={() => setChoice(index)} /><span className="option-marker">{isCorrect ? '✓' : String.fromCharCode(65 + index)}</span><span>{item}</span></label>
            })}
          </div>
          {submitted && <div className={`quiz-feedback ${choice === activeModule.answer ? 'is-correct' : 'is-try-again'}`} role="status"><strong>{choice === activeModule.answer ? 'That’s right.' : 'Not quite yet.'}</strong><span>{activeModule.explanation}</span></div>}
          <button className="button button-primary quiz-submit" disabled={choice === null} onClick={() => submitted ? (setChoice(null), setSubmitted(false)) : setSubmitted(true)}>{submitted ? 'Try another answer' : 'Check my answer'} <span aria-hidden="true">→</span></button>
        </section>

        <div className="lesson-finish"><div><span className="finish-spark">✳</span><div><strong>{completed.includes(activeModule.id) ? 'This module is in your progress.' : 'Finished exploring this module?'}</strong><p>Mark it complete whenever you feel ready to move on.</p></div></div><button className={`button ${completed.includes(activeModule.id) ? 'button-completed' : 'button-primary'}`} onClick={() => onToggleComplete(activeModule.id)}>{completed.includes(activeModule.id) ? 'Completed ✓' : 'Mark as complete'} </button></div>

        <div className="lesson-pager"><button onClick={() => goToAdjacent(-1)} disabled={moduleIndex === 0}><span>←</span><span><small>PREVIOUS MODULE</small><strong>{modules[moduleIndex - 1]?.title ?? 'You’re at the start'}</strong></span></button><button className="pager-next" onClick={() => goToAdjacent(1)} disabled={moduleIndex === modules.length - 1}><span><small>NEXT MODULE</small><strong>{modules[moduleIndex + 1]?.title ?? 'You reached the end'}</strong></span><span>→</span></button></div>
      </article>
    </main>
  )
}

function Footer({ onHome, onCurriculum, onHow }: { onHome: () => void; onCurriculum: () => void; onHow: () => void }) {
  return <footer className="site-footer" id="about"><div className="footer-main page-wrap"><div className="footer-brand"><Logo onClick={onHome} /><p>An independent learning project for curious people who want to understand marketing and practice it thoughtfully.</p></div><div className="footer-links"><div><span>EXPLORE</span><button onClick={onCurriculum}>Learning modules</button><button onClick={onHow}>How it works</button></div><div><span>ABOUT THIS PROJECT</span><p>Learn. Practice. Improve.</p><p className="footer-muted">No affiliation with any company or service.</p></div></div></div><div className="footer-bottom page-wrap"><span>© {new Date().getFullYear()} Marketing Skills</span><span>Made for learning. Your progress stays on your device.</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button></div></footer>
}

export default function App() {
  const initial = getInitialRoute()
  const [view, setView] = useState<'home' | 'learn'>(initial.view)
  const [activeId, setActiveId] = useState(initial.moduleId)
  const [completed, setCompleted] = useState<string[]>(readProgress)
  const activeModule = modules.find((module) => module.id === activeId) ?? modules[0]

  useEffect(() => {
    try { window.localStorage.setItem(progressKey, JSON.stringify(completed)) } catch { /* Learning still works when storage is unavailable. */ }
  }, [completed])

  useEffect(() => {
    const syncRoute = () => {
      const next = getInitialRoute()
      setView(next.view)
      if (next.view === 'learn') setActiveId(next.moduleId)
    }
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  const openModule = (id = modules[0].id) => {
    setActiveId(id)
    setView('learn')
    window.history.pushState(null, '', `#learn/${id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const goHome = () => {
    setView('home')
    window.history.pushState(null, '', '#home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const scrollToSection = (id: string) => {
    if (view !== 'home') goHome()
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), view === 'home' ? 0 : 100)
  }
  const selectModule = (id: string) => {
    setActiveId(id)
    window.history.pushState(null, '', `#learn/${id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const toggleComplete = (id: string) => setCompleted((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])

  return <div className="app-shell">
    <Header onHome={goHome} onCurriculum={() => view === 'learn' ? window.scrollTo({ top: 0, behavior: 'smooth' }) : scrollToSection('curriculum-home')} onAbout={() => scrollToSection('about')} view={view} />
    {view === 'home' ? <Home completed={completed} onStart={openModule} /> : <LearningView activeModule={activeModule} completed={completed} onSelectModule={selectModule} onToggleComplete={toggleComplete} onHome={goHome} />}
    <Footer onHome={goHome} onCurriculum={() => view === 'learn' ? window.scrollTo({ top: 0, behavior: 'smooth' }) : scrollToSection('curriculum-home')} onHow={() => scrollToSection('how-it-works')} />
  </div>
}
