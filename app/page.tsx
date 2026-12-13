import { Home } from '@/components/home'
import { getPortfolioData } from '@/lib/github'

// La page est statique mais régénérée au plus toutes les heures (ISR),
// ou immédiatement quand GitHub appelle /api/github-webhook.
export const revalidate = 3600

export default async function Page() {
  const data = await getPortfolioData()
  return <Home data={data} />
}
