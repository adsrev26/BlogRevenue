import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'good-documentation')

export default function GoodDocumentation() {
  return (
    <BlogDetail post={post}>
      <p>Documentation earns its place when it helps someone act with less uncertainty. A new engineer might need to find service boundaries. An operator might need to restore a backup. A support person might need to know which version of a process is current. The reader and task should come before page length.</p>
      <h2>Separate stable decisions from changing detail</h2>
      <p>Some material is worth writing down: the reason for an architectural choice, the owner of a service, recovery steps, and the assumptions behind a deployment. Implementation detail that changes every release may be better represented in code, tests, or generated references.</p>
      <p>An architecture decision record does not need to be grand. A short statement of context, the choice, alternatives, and consequences can prevent later teams from treating a temporary compromise as settled design.</p>
      <h2>Write procedures for the moment they are needed</h2>
      <p>During an incident or release, people need prerequisites, exact actions, ownership, escalation points, and rollback expectations. Avoid instructions that assume the reader already knows which environment or account to use.</p>
      <p>Examples should be realistic enough to test but avoid credentials or sensitive data. For destructive steps, say what to verify before continuing. For manual work, state whether the order matters.</p>
      <h2>Place documents where the work happens</h2>
      <p>A page can be accurate and still be useless if nobody can find it. Stable titles, a short index, good headings, and links from the related service or workflow matter. Documentation near code is easier to review with code changes, while runbooks may belong in an operational system.</p>
      <h2>Maintenance needs an owner and a trigger</h2>
      <p>“Keep it up to date” is not a maintenance plan. Critical procedures can have review dates or checks tied to deployments. Other pages can be reviewed when an owner changes, a dependency changes, or readers report an outdated instruction.</p>
      <p>The goal is not a complete record of everything. It is a trustworthy map to the information people repeatedly need.</p>
    </BlogDetail>
  )
}
