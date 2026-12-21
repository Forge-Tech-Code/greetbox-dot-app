import Prose from '../components/Prose'
import Seo from '../components/Seo'
import { site } from '../siteInfo'

/* Draft terms, not reviewed by a lawyer. Bump the date below when the wording changes. */
export default function Terms() {
  return (
    <Prose title="Terms">
      <Seo title="Terms · Greetbox" description="The terms for using the Greetbox app and greetbox.app." path="terms/" />
      <p className="lede">
        These terms cover the Greetbox app and this website, made by <a href={site.companyUrl}>{site.company}</a>. By
        using Greetbox you agree to them.
      </p>
      <p>Last updated 21 December 2026.</p>

      <h2>Buying cards</h2>
      <p>
        The app is free, and so are many cards. Special cards, and packs of them, are one-time purchases through Google
        Play. There is no subscription. Google Play's terms and refund policy apply to the purchase.
      </p>

      <h2>What you write</h2>
      <p>
        Your words are yours, and you are responsible for them. Do not use Greetbox to threaten, harass or deceive
        anyone, or to send advertising. We may cancel scheduled cards or close an account used that way.
      </p>

      <h2>Scheduled cards</h2>
      <p>
        We do our best to send a scheduled card on the day you chose, but email can be late, or land in the spam folder.
        For something that must arrive, send the link yourself.
      </p>

      <h2>Responsibility</h2>
      <p>
        Greetbox is provided as it is. As far as the law allows, we are not liable for lost cards or for indirect losses
        from using it. Nothing in these terms limits rights you have under the consumer law of the country you
        live in, or any responsibility that cannot be excluded by law.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms. The date above shows the latest version.</p>

      <p>Questions: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </Prose>
  )
}
