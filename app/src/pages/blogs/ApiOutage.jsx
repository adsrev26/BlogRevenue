import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'api-outage')

export default function ApiOutage() {
  return (
    <BlogDetail post={post}>
      <p>An API can appear to fail without any one log saying exactly why. A client may give up, the gateway may close a connection, and the application may continue processing a request that will no longer be observed. Before selecting a cause, record what each layer means by timeout or failure.</p>
      <h2>Build a timeline across boundaries</h2>
      <p>Map request arrival, routing, application work, dependency calls, retries, and client deadlines. Keep clock precision and identifiers consistent enough to compare records. A client and server timeout configured differently can produce duplicate work or an apparently missing result.</p>
      <h2>Separate abandoned work from application errors</h2>
      <p>A 499-style client condition in one layer is not the same as a 500 in another. Retries can make the request count higher than the number of users. Tracing should show whether downstream work completed, was cancelled, or was run more than once.</p>
      <h2>Check capacity and queueing</h2>
      <p>If latency rises, inspect saturation in the components requests depend on: connection pools, worker pools, queues, databases, and downstream services. A downstream service may report healthy while consuming the pool needed by unrelated calls.</p>
      <h2>Test the relationship behind the incident</h2>
      <p>A single request may pass. The production pattern can depend on load, slow dependencies, retries, or uneven routing. Reproduce enough of those relationships to make the failure repeatable, then change one variable at a time.</p>
      <h2>Fix timeout budgets and cancellation together</h2>
      <p>Mitigation can reduce retries or restore capacity. A durable fix may require bounded waiting, resource limits, isolation, cancellation propagation, and timeout budgets that agree across layers. Dashboards for queue time and pool exhaustion often explain more than request duration alone.</p>
    </BlogDetail>
  )
}
