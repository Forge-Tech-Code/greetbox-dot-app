import Prose from '../components/Prose'
import Seo from '../components/Seo'

/* The app shows the same policy from its own docs/privacy.html: change both together. */
export default function Privacy() {
  return (
    <Prose title="Privacy at Greetbox">
      <Seo title="Privacy · Greetbox" description="What Greetbox keeps when you make, send or schedule a card, who helps us, and how to delete it." path="privacy/" />
    <p className="lede">For the Greetbox app and greetbox.app, made by Forge-Tech LLC. Last changed on 25 December 2026.</p>
      <p>You can make and send cards without an account. We show no ads, we do not track you, and we never sell what we know about you.</p>

      <h2>When you make a card</h2>
      <ul>
        <li>Your words go into the card's link, not to us. <strong>Anyone who has the link can read the card</strong>, so send it only to people who may see it.</li>
        <li>Your last card is kept on your own phone, so you can open it again. It goes when you write another card, log out or remove the app.</li>
        <li>Videos are made on your own device. We never see them.</li>
      </ul>

      <h2>When you schedule a card</h2>
      <p>To email a card on a day you choose, we need to keep:</p>
      <ul>
        <li>your email address, to log you in and to show who the card is from</li>
        <li>the card: its picture, your words and the names on it</li>
        <li>the email address it goes to, and the day and time</li>
      </ul>
      <p>We use this only to log you in, to send your card and to stop misuse. The person who gets the card sees your name and your email address.</p>
      <p><strong>We delete a scheduled card 30 days after it was due to go out.</strong> We delete a card you cancel straight away. We keep your email address until you delete your account.</p>

      <h2>When you save a birthday</h2>
      <p>The name and the day are kept only on your phone, to remind you. We never see them. They go when you remove them or remove the app. When you log out or delete your account, we ask if you want to remove them too.</p>

      <h2>If someone sent you a card</h2>
      <p>We have your email address only because the sender gave it to us, and we use it only to send that card. It is deleted with the card. You can ask us to delete it sooner.</p>

      <h2>When you buy a card</h2>
      <p>Google Play takes the payment. We never see your card number. Google tells the app which cards you own, and shows us a record of each order.</p>

      <h2>Who helps us</h2>
      <ul>
        <li><strong>Supabase</strong> keeps accounts and scheduled cards, in Germany.</li>
        <li><strong>Resend</strong> sends our emails. It keeps them for 30 days, in the United States, under the EU's standard contract terms for sending data abroad.</li>
        <li><strong>GitHub</strong> serves this website.</li>
        <li><strong>Google Play</strong> provides the app and takes payments.</li>
      </ul>
      <p>Like every online service, they see the internet address (IP address) of the devices that connect to them, and may keep it for a while for security.</p>

      <h2 id="delete">Delete your account</h2>
      <p>In the app, open <strong>Menu</strong>, then <strong>My scheduled cards</strong>, log in, then choose <strong>Delete my account</strong>. Your account and all your scheduled cards are deleted straight away, and cards that are still waiting will not go out. Copies in backups, and in Resend's records, are gone within about 37 days.</p>
      <p>If you can't log in or no longer have the app, write to us at <a href="mailto:info@forge-tech.dev">info@forge-tech.dev</a> from the same email address and we will do it for you. If you email us to delete your account, we can't remove the birthdays saved on your phone. You can remove them in the app, or by removing the app.</p>

      <h2>Your rights</h2>
      <p>You can ask us what we have about you, and ask us to correct it, delete it or send you a copy. We use your details because we need them to do what you asked, and to keep the service safe. If you are not happy with our answer, you can complain to the data protection office in your country.</p>

      <h2>Children</h2>
      <p>Greetbox is not meant for children under 16, and we do not knowingly keep their details.</p>

      <h2>Questions</h2>
      <p>Write to <a href="mailto:info@forge-tech.dev">info@forge-tech.dev</a>. If we change this page, we will change the date at the top.</p>
    </Prose>
  )
}
