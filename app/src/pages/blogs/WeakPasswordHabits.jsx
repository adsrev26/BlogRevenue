import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'weak-password-habits')

export default function WeakPasswordHabits() {
  return (
    <BlogDetail post={post}>
      <p>A reused password is not just a repeated piece of text. It is a bridge between accounts. If the same sign-in works at an old forum and a newer email service, an attacker or malicious download that obtains it from one place may try it at the other. This is called credential stuffing, and it works even when there is no weakness in the service’s encryption.</p>
      <p>The habit is understandable. People have many accounts and limited memory. A safer system needs to remove memory from the equation rather than demand more of it.</p>
      <h2>Start with the accounts that reopen other accounts</h2>
      <p>Email is often the first priority because password-reset messages pass through it. Banking, work, cloud storage, and social accounts may follow. On each important account, use a unique password and a second sign-in method where the service offers one.</p>
      <p>Modern password managers can generate and store long, unrelated passwords. Choose a strong account password for the manager, enable its own available protections, and keep recovery information somewhere you can reach if a phone or computer is lost.</p>
      <h2>Multi-factor authentication is not one single feature</h2>
      <p>A prompt in an authenticator app or a hardware security key is generally stronger than relying only on a text message. That does not mean every option has the same trade-offs. Availability, account recovery, and the way a service verifies the second factor matter.</p>
      <p>A text-message code may still be useful, especially where stronger options are unavailable. Avoid approving unexpected prompts, and do not share a code merely because a caller or message says an account is in trouble.</p>
      <h2>When an account is exposed</h2>
      <p>Begin from a clean device if possible. Change the affected password, sign out unfamiliar sessions, and update the password on any other account that used it. Check recovery addresses and phone numbers, review forwarding rules in email, and follow the service’s account-recovery guidance.</p>
      <p>NIST’s current digital identity guidance recommends risk-based authentication and emphasizes usability and resistance to attacks rather than periodic password changes by themselves. Password policies should be written with real user behavior in mind.</p>
      <h2>A routine people can maintain</h2>
      <p>Use the password manager to find reused or old credentials, review the highest-value accounts first, and add a stronger second factor. Then leave the routine alone until a breach notice, account warning, or planned security review gives a reason to return. Good security is less about constant churn and more about removing avoidable reuse and keeping recovery paths accurate.</p>
      <p>Sources: <a href="https://pages.nist.gov/800-63-4/sp800-63b.html">NIST SP 800-63B</a>; <a href="https://pages.nist.gov/800-63-4/sp800-63b/reviewer-guide.html">NIST SP 800-63B reviewer guide</a>.</p>
    </BlogDetail>
  )
}
