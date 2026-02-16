export default function JobCard({ job, placeholder = false }) {
  if (placeholder) {
    return (
      <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
        <div>
          <div className="mb-2 h-4 w-48 rounded bg-gray-200" />
          <div className="h-3 w-32 rounded bg-gray-200" />
        </div>
        <div>
          <div className="mb-2 h-3 w-12 rounded bg-gray-200" />
          <div className="h-3 w-20 rounded bg-gray-200" />
        </div>
      </div>
    )
  }

  return (
    <article className="rounded-xl bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold">{job.title}</h3>
          <p className="text-sm text-gray-500">{job.location}</p>
        </div>
        <p className="text-sm text-gray-600">{job.openings} postes</p>
      </div>
      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="text-sm text-gray-600">{job.summary}</p>
        <span className="rounded bg-green-100 px-2 py-1 text-sm text-green-700">{job.matchScore}%</span>
      </div>
    </article>
  )
}
