import JobCard from '../../components/JobCard'
import { getOffers } from '../../lib/api'

export default async function OffersPage() {
  const offers = await getOffers().catch(() => [])

  return (
    <section>
      <h1 className="mb-4 text-2xl font-semibold">Offres</h1>
      <div className="grid gap-4">
        {offers.length > 0
          ? offers.map((job) => <JobCard key={job.id} job={job} />)
          : <p className="rounded-xl bg-white p-4 text-sm text-gray-500 shadow-sm">Aucune offre disponible pour le moment.</p>}
      </div>
    </section>
  )
}
