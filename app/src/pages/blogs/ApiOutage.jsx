import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'api-outage')

export default function ApiOutage() {
  return (
    <BlogDetail post={post}>
      <p>The incident had no clean signature. Sometimes API requests timed out; sometimes they succeeded after the client had already given up. Logs in the gateway showed one story, application traces showed another, and a downstream dependency reported healthy. By the time dashboards agreed that something was wrong, individual observations had become almost impossible to compare.</p>
      <h2>Start with a timeline, not a theory</h2>
      <p>The team mapped request arrival, gateway routing, application work, downstream calls, retries, and client deadlines. This exposed an important detail: the client timeout could expire before the server’s own timeout, creating duplicate work that looked like extra load.</p>
      <p>A useful incident timeline includes boundaries. It is not enough to know that latency rose. The team needs to identify where time was spent and when queued work began to interact with other requests.</p>
      <h2>Separate disappearance from failure</h2>
      <p>Different layers may call the same request “failed” for different reasons. A client can abandon a slow response, a load balancer can close a connection, and an upstream dependency can continue processing. Correlation identifiers and consistent span timestamps helped the team distinguish retries and abandoned work from actual application errors.</p>
      <h2>Test one hypothesis at a time</h2>
      <p>The first theory was connection exhaustion. It was plausible and easy to state, but the measurements did not support it consistently. The next hypothesis connected saturation in a shared pool to the specific timeout pattern. A controlled test reproduced the interaction: after one slow downstream dependency consumed available capacity, unrelated requests began to wait.</p>
      <h2>Make the fix match the failure</h2>
      <p>The immediate mitigation reduced unnecessary retries and restored capacity. The durable fix required clearer pool limits, bounded waiting, better isolation, and timeout budgets that agreed across layers. The team also added dashboards for queue time and exhaustion, not just request duration and error count.</p>
      <h2>The outage nobody could reproduce became a system lesson</h2>
      <p>Intermittent outages are difficult because production conditions are often combinations of load, timing, topology, and partial degradation. Reproduction should aim to recreate those relationships rather than simply rerun the request. Good tracing and a shared timeline make it possible to find the pattern before the system has already forgotten it.</p>
    </BlogDetail>
  )
}
