export default function CandidateCard({ candidate, placeholder = false }) {
  if (placeholder) {
    return (
      <div className="rounded border p-3">
        <div className="mb-2 h-6 w-24 rounded bg-gray-200" />
        <div className="h-3 w-40 rounded bg-gray-200" />
      </div>
    )
  }

  return (
    <article className="flex items-center gap-3 rounded border bg-white p-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 font-medium">
        {candidate.name?.[0] || '?'}
      </div>
      <div>
        <h3 className="font-medium">{candidate.name}</h3>
        <p className="text-sm text-gray-500">{candidate.title}</p>
      </div>
      <div className="ml-auto text-sm font-medium text-accent">{candidate.match}%</div>
    </article>
  )
}
