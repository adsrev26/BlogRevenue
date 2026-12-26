import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'weak-password-habits')

export default function WeakPasswordHabits() {
  return (
    <BlogDetail post={post}>
      <p>For many years, the password advice we heard was to make a single memorable phrase and keep changing it. The problem is that human memory does not scale well across dozens of services. When people can remember only a few passwords, they reuse them; when a password policy demands frequent changes, they add predictable sequences or rotate back to an old favorite. A breach on one small forum can therefore become the first link in a much larger chain.</p>
      <p>Credential stuffing tools can try reused username-and-password pairs across popular services with remarkable efficiency. The attack is not always sophisticated, and that is precisely why it remains effective. It exploits convenience rather than breaking strong cryptography.</p>
      <h2>The cost is wider than one account</h2>
      <p>Reuse has a multiplier effect. A compromised social account may reveal answers that help with a separate recovery flow. A leaked work password may expose internal systems if identity protections are weak. An email inbox can become a route to password resets for every connected service. Even if the original account has little value, the inbox or identity behind it often has enormous reach.</p>
      <p>For individuals, the safest shift is to stop asking memory to do the job of an entire security system.</p>
      <h2>Make safer habits practical</h2>
      <p>A password manager creates unique, long random passwords and fills them without requiring memorization. It can also warn about reused or exposed credentials and help distinguish legitimate login pages from convincing copies. The initial setup takes effort, but the ongoing experience is usually simpler than remembering variants.</p>
      <p>Enable multi-factor authentication for important accounts, especially email and financial services. Where available, prefer passkeys or phishing-resistant authentication. Text-message codes are often better than no second factor, but they are not equally resistant to account-recovery tricks and SIM-related attacks. The right control depends on the threat and the service.</p>
      <h2>Build a good recovery plan</h2>
      <p>Store recovery codes somewhere secure, use a recovery email that you control, and keep account contact details current. Review authorized devices and active sessions periodically. After a suspected compromise, preserve useful evidence, change credentials from a trusted device, revoke sessions, and notify affected services rather than resetting everything and hoping the problem disappears.</p>
      <h2>A small routine that scales</h2>
      <p>Check for exposed passwords, update reused or weak credentials, enable stronger second factors, and review account recovery settings. Repeat periodically or after a major breach notification. A password routine is successful when it is easier to follow than the old habit: unique passwords, less memorization, and clear recovery paths.</p>
    </BlogDetail>
  )
}
