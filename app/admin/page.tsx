import type { Metadata } from 'next'
import { AdminEditor } from '@/components/admin/editor'
import { LoginForm } from '@/components/admin/login-form'
import { isAdmin, isAdminConfigured } from '@/lib/admin-auth'
import { getContentForEdit, normalizeContent, DEFAULT_CONTENT } from '@/lib/content'
import { getRepoSuggestions } from '@/lib/github'

export const metadata: Metadata = {
  title: 'Admin — Portfolio',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  if (!(await isAdmin())) return <LoginForm configured={isAdminConfigured()} />

  let content = normalizeContent(DEFAULT_CONTENT)
  let sha: string | null = null
  let loadError = ''
  try {
    ;({ content, sha } = await getContentForEdit())
  } catch (e) {
    loadError = (e as Error).message
  }
  const suggestions = await getRepoSuggestions(content)
  const canSave = !!process.env.GITHUB_TOKEN && !loadError

  return (
    <>
      {loadError && (
        <div className="admin-ui bg-red-500/15 p-3 text-center text-sm text-red-200">
          {loadError} — affichage de la copie du dernier déploiement, publication désactivée.
        </div>
      )}
      <AdminEditor initial={content} initialSha={sha} suggestions={suggestions} canSave={canSave} />
    </>
  )
}
