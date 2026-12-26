import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'zero-trust-policy')

export default function ZeroTrustPolicy() {
  return (
    <BlogDetail post={post}>
      <p>“Zero trust” is often presented as a product, a single security tool, or a promise that every request can be verified perfectly. The more useful idea is a policy approach: location or network membership should not automatically be treated as sufficient proof that a request is safe.</p>
      <p>It does not mean that trust never exists. People, devices, services, and applications must still receive permissions to perform work. Zero trust asks designers to define those permissions explicitly, verify relevant context, and limit the impact of a compromised identity or component.</p>
      <h2>What changes in a policy conversation</h2>
      <p>Traditional models can make an internal network feel like a protected zone. A user who is inside may inherit broad access, while traffic between internal systems receives less scrutiny. Zero trust shifts attention toward the specific resource and request: who or what is asking, whether it is authorized, how healthy the device or workload appears, and what level of risk the action involves.</p>
      <p>Context still matters. Identity, device posture, application sensitivity, behavior, and policy history can inform each decision. The goal is not to collect every possible signal, but to choose signals that improve authorization decisions without creating unusable friction.</p>
      <h2>Controls that support the model</h2>
      <p>Strong identity, phishing-resistant authentication, well-managed endpoints, least-privilege access, segmentation, workload identity, logging, and continuous policy review are more important than a fashionable diagram. They work together: identity tells us who is asking, device controls add context, authorization determines the permitted action, and telemetry helps detect misuse.</p>
      <h2>Progress is usually incremental</h2>
      <p>Organizations often begin by inventorying applications and identities, removing obvious excessive access, improving authentication, and defining more precise application policies. Network segmentation or application gateways may follow once teams understand dependencies. A large rewrite can be disruptive and may hide legacy requirements that still need support.</p>
      <h2>Common misconceptions</h2>
      <p>Zero trust is not merely a VPN replacement, a guarantee of no breaches, or a system that verifies every packet while ignoring architecture and response. Nor does every request need to be approved by a human. Useful policies automate low-risk checks and escalate or constrain high-risk actions.</p>
      <p>The real measure is whether security decisions become more explicit and the blast radius becomes smaller when credentials or components are compromised.</p>
    </BlogDetail>
  )
}
