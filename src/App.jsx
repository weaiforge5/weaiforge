import PageShell from './components/PageShell'

// Route selection happens before render (src/main.jsx in the browser,
// src/entry-server.jsx at build time), so App receives the resolved page.
export default function App({ route, Page }) {
  return <PageShell path={route?.path}>
    <Page {...route?.props}/>
  </PageShell>
}
