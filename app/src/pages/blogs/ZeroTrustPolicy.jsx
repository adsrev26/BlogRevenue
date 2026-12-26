import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'zero-trust-policy')

export default function ZeroTrustPolicy() {
  return (
    <BlogDetail post={post}>
      <p>Zero trust is easiest to misunderstand as a promise that no request can be wrong. In practice, it is a design principle: network location alone should not decide that a request is safe. The subject, resource, action, and context still need to be considered.</p>
      <h2>The resource, not the perimeter, becomes the reference point</h2>
      <p>A request for an application should be evaluated against that application’s policies. That may include identity, device state, workload identity, requested action, and whether the account has a normal need for access. A person inside an office is not automatically trusted for every system, and a person working remotely is not automatically suspicious.</p>
      <h2>Least privilege is usually the durable part</h2>
      <p>Before adding new checks, identify who has access and whether that access is still needed. Broad administrator roles, shared accounts, stale service credentials, and inherited group membership can undermine otherwise careful architecture.</p>
      <p>Segmenting a network or adding an application gateway can help, but only where dependencies are understood. Replacing one perimeter with a collection of unexplained exceptions may simply move the problem.</p>
      <h2>Verify signals that improve decisions</h2>
      <p>More telemetry does not automatically make authorization better. Teams need to decide which signals are reliable, how stale they become, and what happens when they are unavailable. A device check that blocks all work during a trusted management outage is not necessarily a good control.</p>
      <h2>Rollout work is mostly ordinary security work</h2>
      <p>Inventories, identity cleanup, stronger sign-in, application ownership, service accounts, and clear policy review are often the first steps. Some organizations then tighten segmentation or create resource-specific access policies.</p>
      <p>The useful question is not “Did we buy a zero-trust product?” It is “Can we explain which requests receive access, on what basis, and what happens if a credential or component is compromised?” CISA’s <a href="https://www.cisa.gov/zero-trust-maturity-model">Zero Trust Maturity Model</a> is one public framework teams can use as a starting point.</p>
    </BlogDetail>
  )
}
