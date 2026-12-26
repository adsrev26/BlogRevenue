import posts from '../../data/blogs.json'
import BlogDetail from './BlogDetail'

const post = posts.find((item) => item.slug === 'ai-coding-assistants')

export default function AiCodingAssistants() {
  return (
    <BlogDetail post={post}>
      <p>AI coding tools are most useful when the task and desired result are clear. They can draft a function, explain a module, suggest test cases, or help convert a small example into another language. A fluent answer is still only a candidate, not evidence that the code fits the repository or the problem.</p>
      <h2>Give the tool enough context, but not secrets</h2>
      <p>Useful prompts describe the public interface, relevant constraints, error behavior, and tests. If a repository convention is important, include or point to an example. Do not paste passwords, private customer data, or credentials simply to make the response more specific.</p>
      <h2>Watch for plausible but incorrect details</h2>
      <p>Generated code may call an API that does not exist, use a dependency version incorrectly, or implement the happy path while ignoring an authorization case. It may also be overcomplicated or subtly inconsistent with local patterns.</p>
      <p>A review should cover the same areas as any other change: requirements, failure behavior, performance, dependencies, security, and maintainability. Tests should verify observable behavior rather than merely match the implementation.</p>
      <h2>Keep the change small enough to check</h2>
      <p>A tool can be helpful for an isolated function or test. Asking it to rewrite a whole subsystem creates more assumptions and review work than one engineer can safely absorb. If the change cannot be explained in a few sentences or checked locally, reconsider the scope.</p>
      <h2>Ownership does not disappear</h2>
      <p>The person committing the code remains responsible for it. Useful AI-assisted workflows therefore keep human review, automated checks, and rollback paths in place. The tool may shorten the first draft, but it should not replace the decisions and verification that determine whether the change is safe to ship.</p>
    </BlogDetail>
  )
}
