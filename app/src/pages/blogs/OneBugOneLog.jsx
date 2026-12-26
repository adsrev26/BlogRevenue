import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'one-bug-one-log')

export default function OneBugOneLog() {
  return (
    <BlogDetail post={post}>
      <p>An intermittent failure is difficult mainly because production timing is not the same as a single local run. The first useful step is to resist naming the database, network, application, or cache as the cause. Start with a narrow description: which requests fail, how often, under what load, and what changed around the same time?</p>
      <h2>Correlation identifiers do the joining work</h2>
      <p>A request identifier should let logs and traces describe the same operation. If gateway, application, queue, and dependency logs use different units or clocks, the identifier is less valuable than a shared timeline. One useful review is to compare one success and one failure that have the same route and payload.</p>
      <p>The comparison should include latency at boundaries. A downstream call might have returned slowly, a client might have timed out first, or a retry might have added a second operation. Each explanation implies a different fix.</p>
      <h2>Write down hypotheses instead of collecting guesses</h2>
      <p>A reasonable hypothesis says what evidence should exist if it is correct. “The network is flaky” is too broad. “The shared pool reaches exhaustion after downstream latency rises, and waiting requests then time out” is more testable. The second statement points to measurements and a reproduction.</p>
      <h2>Reproduce the conditions, not just the request</h2>
      <p>Rerunning one call may never produce the overlap seen in production. Controlled concurrency, queue depth, limited capacity, or delayed dependencies may be necessary. Keep instrumentation modest at first; heavy tracing can change timing and hide a race.</p>
      <p>Once the behavior reproduces, add one variable at a time. A pass/fail matrix is more useful than a large set of logs with no baseline. A fix should explain the ordering or capacity problem, not merely hide it with a retry.</p>
      <h2>Leave a record for the next investigation</h2>
      <p>Capture the observed symptoms, timeline, rejected hypotheses, reproduction, fix, and follow-up. This does not have to be a long report. The purpose is to help the next person understand what was ruled out and why. Good debugging is not a dramatic moment of finding a villain in code; it is a disciplined reduction of uncertainty.</p>
    </BlogDetail>
  )
}
