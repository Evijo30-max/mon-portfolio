import { Home } from '@/components/home'
import { getContent } from '@/lib/content'
import { getPortfolioData } from '@/lib/github'

// Page statique régénérée au plus toutes les heures (ISR), et immédiatement
// après une sauvegarde dans /admin ou un appel du webhook GitHub.
export const revalidate = 3600

export default async function Page() {
  const content = await getContent()
  const data = await getPortfolioData(content)
  return <Home content={content} data={data} />
}
