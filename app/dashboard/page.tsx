import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import BookmarkList from './BookmarkList'
import AddBookmarkForm from './AddBookmarkForm'
import LogoutButton from './LogoutButton'

export default async function DashboardPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">My Bookmarks</h1>
              <p className="text-sm text-gray-600 mt-1">
                Signed in as {user.email}
              </p>
            </div>
            <LogoutButton />
          </div>
        </div>

        {/* Add Bookmark Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Add New Bookmark</h2>
          <AddBookmarkForm userId={user.id} />
        </div>

        {/* Bookmarks List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Your Bookmarks</h2>
          <BookmarkList userId={user.id} />
        </div>
      </div>
    </div>
  )
}
