import { site } from '../siteInfo'

export default function PlayButton() {
  return <a href={site.playUrl} className="play">Get it free on Google Play</a>
}
