import JobCard from '../components/JobCard'
import CandidateCard from '../components/CandidateCard'
import { getDashboard } from '../lib/api'

export default async function DashboardPage() {
  const dashboard = await getDashboard().catch(() => ({
    offers: [],
    topCandidates: []
  }))

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <section className="lg:col-span-8">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Dashboard RH</h1>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {dashboard.offers.length > 0
            ? dashboard.offers.map((job) => <JobCard key={job.id} job={job} />)
            : [1, 2].map((item) => <JobCard key={item} placeholder />)}
        </div>
      </section>

      <aside className="lg:col-span-4">
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <h2 className="mb-3 font-medium">Top candidats suggérés</h2>
          <div className="space-y-3">
            {dashboard.topCandidates.length > 0
              ? dashboard.topCandidates.map((candidate) => (
                  <CandidateCard key={candidate.id} candidate={candidate} />
                ))
              : <CandidateCard placeholder />}
          </div>
        </div>
      </aside>
    </div>
  )
}
