import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'platform-engineering')

export default function PlatformEngineering() {
  return (
    <BlogDetail post={post}>
      <p>Platform engineering is sometimes described as “DevOps, renamed.” That gloss misses the idea’s purpose: a platform team treats developer experience as a product, with paved paths, internal support, and feedback loops. It is not simply another operations team, and it is not a mandate that every service use the same tools.</p>
      <h2>Friction becomes the backlog</h2>
      <p>Golden paths, templates, deployment workflows, test environments, observability defaults, and policy guardrails can reduce repeated decisions. The platform may not remove every dependency, but it should make the common and safe route easy to discover. Teams can still escape the paved path when requirements are different, with clear ownership and risk trade-offs.</p>
      <h2>Ownership stays with product teams</h2>
      <p>A platform team may own shared capabilities, but application teams should still understand their services, incidents, costs, and operational contracts. The goal is not to hide complexity forever; it is to expose complexity when decisions require application knowledge and absorb it when it does not.</p>
      <h2>Good platforms start with real workflows</h2>
      <p>Before purchasing a portal or building a self-service catalog, observe how a team creates a service, provisions access, deploys, investigates failures, and retires a system. Measure the work around the work. Internal feedback should reveal whether a new abstraction actually shortens lead time or merely changes which ticket engineers open.</p>
      <h2>Design for optional adoption</h2>
      <p>The most useful platforms feel credible because their defaults solve real problems and their interfaces improve over time. If adoption requires policy language instead of demonstrated value, teams will maintain shadow processes. A successful internal platform balances convenience, transparency, guardrails, and a path for user feedback.</p>
    </BlogDetail>
  )
}
