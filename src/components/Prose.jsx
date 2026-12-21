import Layout from './Layout'

/** A legal page: readable prose, one directory below the root. */
export default function Prose({ title, children }) {
  return (
    <Layout depth={1}>
      <main className="prose">
        <a className="name" href="../">Greetbox</a>
        <article>
          <h1>{title}</h1>
          {children}
        </article>
      </main>
    </Layout>
  )
}
