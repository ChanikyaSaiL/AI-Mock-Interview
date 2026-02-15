import { auth, currentUser } from '@clerk/nextjs/server'
import Link from 'next/link'

export default async function DashboardPage() {
  const { userId } = await auth()
  const user = await currentUser()

  if (!userId) {
    return <div>Not authenticated</div>
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Dashboard</h1>
        
        <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4">Welcome, {user?.firstName}!</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-4">
            Email: {user?.primaryEmailAddress?.emailAddress}
          </p>
          <p className="text-zinc-600 dark:text-zinc-400">
            User ID: {userId}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/questions" className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg font-semibold">
            Start Mock Interview
          </Link>
          <Link href="/settings" className="bg-gray-600 hover:bg-gray-700 text-white p-4 rounded-lg font-semibold">
            Settings
          </Link>
        </div>
      </div>
    </div>
  )
}
