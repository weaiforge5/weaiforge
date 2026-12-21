// Service illustrations: 0 product engineering, 1 systems integration, 2 AI workflows.
export default function Sketch({ index }) {
  return <svg className="sketch" width="58" height="50" viewBox="0 0 58 50" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" aria-hidden="true">
    {index === 0 && <>
      <path d="M4 26L29 39l25-13v8L29 47 4 34Z"/><path d="M29 39v8M4 26l10-5m40 5-10-5"/>
      <path d="M4 15L29 2l25 13-25 13Z" fill="var(--signal)" stroke="var(--signal)"/>
      <path d="M4 15v6l25 13 25-13v-6M29 28v6"/>
    </>}
    {index === 1 && <>
      <path d="M2 20l12-6 12 6v14l-12 6-12-6Z M2 20l12 6 12-6M14 26v14M32 13l12-6 12 6v14l-12 6-12-6ZM32 13l12 6 12-6M44 19v14"/>
      <path d="M14 13V8l9-5 7 4M44 34v5l-10 5-7-4" stroke="var(--signal)" strokeWidth="3"/>
    </>}
    {index === 2 && <>
      <path d="M5 17l24 12 24-12M29 29v15M5 17l24-12 24 12v14L29 44 5 31Z"/>
      <path d="M5 24l24 12 24-12"/><path d="M16 17l13-6 13 6-13 6Z" fill="var(--signal)" stroke="var(--signal)"/>
    </>}
  </svg>
}
