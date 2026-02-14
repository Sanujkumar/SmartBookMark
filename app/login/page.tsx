import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import LoginButton from './LoginButton'

export default async function LoginPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Smart Bookmark</h1>
          <p className="text-gray-600">Save and manage your bookmarks</p>
        </div>
        
        <div className="space-y-4">
          <LoginButton />
          
          <p className="text-sm text-gray-500 text-center mt-4">
            Sign in with your Google account to get started
          </p>
        </div>
      </div>
    </div>
  )
}
