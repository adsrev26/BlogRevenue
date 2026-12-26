import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'passkeys-after-password')

export default function PasskeysAfterPassword() {
  return (
    <BlogDetail post={post}>
      <p>A passkey uses public-key cryptography instead of asking someone to type and reuse a password. The private credential stays with the device or authenticator, while the relying service keeps public information used to verify a sign-in.</p>
      <h2>Why it is less attractive to password thieves</h2>
      <p>A passkey is associated with a relying service and is generally not a reusable text secret. A copied password from another breach should not work as a passkey at the service. A sign-in also normally includes verification through the device, such as a PIN or biometric unlock.</p>
      <p>This can reduce some phishing risk. It does not remove account security work, and users can still make mistakes around prompts or recovery.</p>
      <h2>Recovery is part of the login design</h2>
      <p>People lose phones, replace hardware, and change ecosystems. An organization needs to decide how a user proves ownership of an account after the original authenticator is unavailable. A recovery process that is weaker than sign-in can become the route to account takeover.</p>
      <p>Support staff should have clear identity checks and escalation procedures. Endpoints, session handling, account deprovisioning, and unusual sign-in events still need attention after authentication succeeds.</p>
      <h2>Deployment varies for users</h2>
      <p>Browser support, device access, cloud sync, accessibility, and user trust differ. A rollout should test the main sign-in and recovery journeys with those differences in mind rather than assuming passkeys will solve every adoption problem.</p>
      <h2>Passkeys are an authenticator, not a complete identity program</h2>
      <p>They can remove many reused-password risks, but least privilege, monitoring, help-desk controls, and reliable recovery remain necessary. FIDO Alliance describes passkeys and FIDO standards on <a href="https://fidoalliance.org/passkeys/">its passkeys overview</a>.</p>
    </BlogDetail>
  )
}
