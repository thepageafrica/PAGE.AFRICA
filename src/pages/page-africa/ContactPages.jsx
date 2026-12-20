import Reveal from '../../shared/Reveal'
import { Action } from './UI'
import { contact, donation, partner } from './content'

function BankTransfer({ heading: Heading }) {
  return <>
    <Heading>Bank transfer</Heading>
    <p>{donation.accountNumber ? 'Account number: ' + donation.accountNumber : 'Bank transfer details are coming soon.'}</p>
  </>
}

function PayPal({ heading: Heading }) {
  return <>
    <Heading>PayPal</Heading>
    {donation.paypalUrl ? <Action href={donation.paypalUrl}>Donate with PayPal</Action> : <p>PayPal donations are coming soon.</p>}
  </>
}

export function ContactPage() {
  return <section className="pa-section"><div className="pa-wrap">
    <div className="pa-inner-columns">
      <Reveal className="pa-inner-panel">
        <h2>Contact us</h2>
        <a className="pa-text-link" href={contact}>{contact.slice('mailto:'.length)}</a>
      </Reveal>
      <Reveal className="pa-inner-panel" delay={.08}>
        <h2>Partner with us</h2>
        <a className="pa-text-link" href={partner}>{partner.slice('mailto:'.length)}</a>
      </Reveal>
    </div>
    <Reveal className="pa-inner-panel pa-report-panel">
      <h2>Donate to us</h2>
      <div className="pa-inner-columns">
        <div><BankTransfer heading="h3" /></div>
        <div><PayPal heading="h3" /></div>
      </div>
    </Reveal>
  </div></section>
}

export function DonatePage() {
  return <section className="pa-section"><div className="pa-wrap pa-inner-columns">
    <Reveal className="pa-inner-panel">
      <BankTransfer heading="h2" />
    </Reveal>
    <Reveal className="pa-inner-panel" delay={.08}>
      <PayPal heading="h2" />
    </Reveal>
  </div></section>
}
