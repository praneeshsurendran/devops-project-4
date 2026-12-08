export function TaskDeckLayout({ children }) {
  return <main className="shell"><header className="topbar"><a className="brand" href="/" aria-label="Task Deck home"><span className="brand__mark">T</span> taskdeck</a><span className="topbar__note">A little more organized, every day.</span></header>{children}<footer>Simple plans. Steady progress.</footer></main>;
}
