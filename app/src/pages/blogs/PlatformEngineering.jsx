import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'platform-engineering')

export default function PlatformEngineering() {
  return (
    <BlogDetail post={post}>
      <p>Platform engineering is about making common software delivery work easier for teams. A platform team may provide templates, deployment workflows, development environments, observability defaults, or policy guardrails. The important part is not the label. It is whether a shared capability solves repeated friction.</p>
      <h2>Start from the work around the software</h2>
      <p>Ask teams how they create a service, request access, run tests, deploy, investigate an incident, and retire something. A portal may look useful while the real delay remains in approval queues or incomplete ownership data.</p>
      <h2>Paved paths need a reasonable exit</h2>
      <p>A default path can reduce decisions and make routine work safer. But unusual workloads and security boundaries are not always accommodated by it. Teams should know who owns the exception and how their responsibility differs from the standard path.</p>
      <h2>Shared tooling does not remove application ownership</h2>
      <p>A platform can provide infrastructure and defaults while application teams remain responsible for service behavior, data, costs, and incident response. Hide complexity only where that knowledge is not needed for the task. Expose it when it affects a decision.</p>
      <h2>Adoption should come from usefulness</h2>
      <p>Internal platforms are easier to evaluate when there is a clear before-and-after workflow. Teams should see whether lead time, support requests, or repeated setup work actually improve. A catalog or dashboard is not sufficient evidence.</p>
      <p>Feedback should reach the people making the platform. If teams keep side processes, find out whether the platform is missing capabilities, creates extra work, or has unclear ownership before adding another policy or tool.</p>
    </BlogDetail>
  )
}
