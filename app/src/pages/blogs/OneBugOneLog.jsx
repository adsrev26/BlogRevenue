import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'one-bug-one-log')

export default function OneBugOneLog() {
  return (
    <BlogDetail post={post}>
      <p>The alert arrived quietly: a small percentage of requests occasionally failed in production. The service still looked healthy, error rates were not dramatic, and no one could reproduce it locally. That combination creates a particular kind of pressure. Every explanation sounds plausible, and every restart feels tempting.</p>
      <p>We began with the one artifact that could connect the scattered reports: the request identifier. With it, we could compare application logs, dependency timings, and the narrow window around the failure instead of reviewing hours of unrelated noise.</p>
      <h2>The log was an answer to a better question</h2>
      <p>At first, the log seemed ordinary. One request had progressed normally, paused for longer than expected, and ended through an error path. The surrounding entries showed that the delay aligned with an upstream call, but that raised a new question rather than closing the investigation: did the upstream call fail, or did this process stop waiting correctly and leave the dependency in an unexpected state?</p>
      <p>We compared successful and failed requests with the same route and payload. The difference was not simply “fast versus slow.” Failures clustered around a concurrency pattern that would be difficult to create with a single local request.</p>
      <h2>Build a reproduction from evidence</h2>
      <p>Instead of guessing at the database, network, or application, we recreated the observed concurrency level in a controlled environment. We kept the test narrow and recorded timings at each boundary. Only after the failure became reliable did we instrument the suspected section more heavily.</p>
      <p>This mattered because broad instrumentation can change timing and hide an intermittent race. A focused reproduction gave us a stable baseline, while a single-line log or metric could have sent the team toward a different subsystem.</p>
      <h2>Patience is a debugging practice</h2>
      <p>The root cause was not revealed by a dramatic stack trace. It emerged from the sequence: a resource was reused while cleanup was still in progress, and an occasional overlap changed which operation completed first. A retry could hide the symptom, but it could not make the underlying ordering safe.</p>
      <p>Good debugging is not about quickly finding a villain in the code. It is about narrowing uncertainty with observable evidence, testing one hypothesis at a time, and preserving enough context for the next person. The final fix is only one part of that work; the timeline and lessons are what keep the team from repeating the same investigation.</p>
    </BlogDetail>
  )
}
