import Link from "next/link";
export default function Information() {
  return <main className="container section stack-32"><Link href="/" className="wordmark">MiniMii</Link><h1>Launch information</h1><p>MiniMii’s website is a product preview. Public release details, support contacts, privacy policy, and terms will be provided before services launch.</p><p>No accounts, payments, or plugin installations are available here. Character and outfit choices only change this browser preview for the current visit.</p><Link className="button secondary" href="/dashboard/download">View release status</Link></main>;
}
