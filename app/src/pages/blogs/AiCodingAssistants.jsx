import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'ai-coding-assistants')

export default function AiCodingAssistants() {
  return (
    <BlogDetail post={post}>
      <p>An AI coding assistant can turn a blank file into a plausible starting point in seconds. It can draft tests, translate between languages, explain unfamiliar code, and remove repetitive work. That speed is useful, but fluency is not proof of correctness. A generated function can look complete while ignoring an edge case, an authorization boundary, or the repository’s established behavior.</p>
      <h2>Use the assistant at the right altitude</h2>
      <p>Assistants are often strongest for bounded tasks: describing an existing module, sketching a utility, generating representative test cases, or converting a clear example to the project’s conventions. They are less reliable when the problem requires hidden business context, an accurate mental model of distributed systems, or a precise security decision that has not been stated.</p>
      <p>The quality of the prompt is part of the engineering process, not an alternative to it. Include constraints, relevant interfaces, error behavior, expected tests, and repository conventions. Omit secrets and unnecessary private context.</p>
      <h2>Review generated code differently</h2>
      <p>Review every change for the same risks as human-written code: requirements, correctness, maintainability, performance, dependencies, and security. Also watch for common AI failure patterns: invented APIs, outdated libraries, silently swallowed errors, overly broad exception handling, and tests that restate the implementation instead of verifying behavior.</p>
      <h2>The fastest path is not always the best diff</h2>
      <p>A small, understandable change is usually easier to validate than a generated rewrite of an entire subsystem. Ask the assistant to explain assumptions, compare alternatives, and identify missing tests. The developer remains accountable for the result, even if the first draft came from a model.</p>
      <h2>Keep human judgment in the loop</h2>
      <p>The best workflow treats an assistant as a collaborator that accelerates exploration, while local tests and experienced review decide what is acceptable. When a suggestion saves time and the team can verify it, use it. When it creates opaque complexity or cannot be checked reliably, stop and choose a simpler approach.</p>
    </BlogDetail>
  )
}
