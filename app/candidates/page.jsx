import CandidateCard from '../../components/CandidateCard'
import { getCandidates } from '../../lib/api'

export default async function CandidatesPage() {
  const candidates = await getCandidates().catch(() => [])

  return (
    <section>
      <h1 className="mb-4 text-2xl font-semibold">Candidats</h1>
      <div className="space-y-3">
        {candidates.length > 0
          ? candidates.map((candidate) => <CandidateCard key={candidate.id} candidate={candidate} />)
          : <p className="rounded-xl bg-white p-4 text-sm text-gray-500 shadow-sm">Aucun candidat trouvé.</p>}
      </div>
    </section>
  )
}
