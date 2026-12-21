import Layout from '../components/Layout'
import PlayButton from '../components/PlayButton'
import Seo from '../components/Seo'
import { asset } from '../images'

/** Real cards from the app, with the words they come with. */
const FRONT = [
  ['fox', 'Sleep Tight, Merry Christmas'],
  ['bearcake', 'Baked Just for You'],
  ['flowercart', 'A Cartful of Birthday Wishes'],
]

const STEPS = [
  ['Choose a picture', 'Pick the occasion, then the card you like best.'],
  ['Write a few words', 'Not sure what to say? The app suggests a message, and you can change every word.'],
  ['Send it', 'By WhatsApp, text message or email. Or log in and choose a day, and we email it for you.'],
]

const OCCASIONS = [
  ['bears', 'Christmas'], ['popper', 'New Year'], ['rosestem', "Valentine's Day"],
  ['peonies', 'Birthday'], ['teacup', 'Thinking of you'], ['irises', 'Sympathy'],
]

// A card for Emma from Grandma, encoded the way the app does it.
const SAMPLE = 'eyJzY2VuZSI6InRlYWN1cCIsInRvIjoiRW1tYSIsImZyb20iOiJHcmFuZG1hIiwidGl0bGUiOiJUaGlua2luZyBvZiBZb3UiLCJtZXNzYWdlIjoiVGhlIGtldHRsZSBpcyBvbiBhbmQgSSBhbSB0aGlua2luZyBvZiB5b3UuIENvbWUgYW5kIHNlZSBtZSBzb29uLCBhbmQgYnJpbmcgeW91ciBzdG9yaWVzLiJ9'

const Picture = ({ name, eager }) =>
  <img src={asset(`cards/${name}.webp`)} alt="" width="832" height="1040" loading={eager ? 'eager' : 'lazy'} />

export default function Home() {
  return (
    <Layout>
      <Seo title="Greetbox: greeting cards for Android" description="Choose a picture, write a few words, and send a card to someone you love. They open it on any phone or computer, with nothing to install." />
      <main>
        <section className="hero">
          <div className="wrap">
            <div className="say">
              <p className="name">Greetbox</p>
              <h1>Send a card to someone you love</h1>
              <p>Choose a picture, write a few words, and send it. An Android app with large letters, big buttons and one question at a time.</p>
              <PlayButton />
            </div>
            <div className="fan">
              {FRONT.map(([name, title]) => <figure key={name}><Picture name={name} eager /><figcaption>{title}</figcaption></figure>)}
            </div>
          </div>
        </section>

        <section className="wrap steps">
          <h2>Three easy steps</h2>
          <ol>
            {STEPS.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
          </ol>
        </section>

        <section className="open">
          <div className="wrap">
            <h2>They don't need the app</h2>
            <p>Your card arrives as a link. They tap it, an envelope opens, and there is your card, on any phone or computer.</p>
            <a className="button" href={`./card/#${SAMPLE}`}>Open a sample card</a>
          </div>
        </section>

        <section className="wrap">
          <h2>A card for every occasion</h2>
          <ul className="occasions">
            {OCCASIONS.map(([name, label]) => <li key={name}><Picture name={name} /><h3>{label}</h3></li>)}
          </ul>
        </section>

        <section className="wrap price">
          <h2>More than 100 cards are free</h2>
          <p>Special cards are $0.99 each, or $9.99 for all the special cards of one occasion. Prices can differ by country. You pay once and use them as often as you like. Every sympathy card is free. There are no ads and there is no subscription.</p>
          <PlayButton />
        </section>
      </main>
    </Layout>
  )
}
