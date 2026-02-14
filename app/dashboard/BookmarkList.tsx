// 'use client'

// import { createClient } from '@/utils/supabase/client'
// import { useEffect, useState } from 'react'

// interface Bookmark {
//   id: string
//   title: string
//   url: string
//   created_at: string
// }

// interface BookmarkListProps {
//   userId: string
// }

// export default function BookmarkList({ userId }: BookmarkListProps) {
//   const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [deletingId, setDeletingId] = useState<string | null>(null)
//   const supabase = createClient()

//   useEffect(() => {
//     // Fetch initial bookmarks
//     async function fetchBookmarks() {
//       try {
//         const { data, error } = await supabase
//           .from('bookmarks')
//           .select('*')
//           .eq('user_id', userId)
//           .order('created_at', { ascending: false })

//         if (error) throw error
//         setBookmarks(data || [])
//       } catch (error) {
//         console.error('Error fetching bookmarks:', error)
//       } finally {
//         setIsLoading(false)
//       }
//     }

//     fetchBookmarks()

//     // Set up realtime subscription
//   //   const channel = supabase
//   //     .channel('bookmarks-changes')
//   //     .on(
//   //       'postgres_changes',
//   //       {
//   //         event: '*',
//   //         schema: 'public',
//   //         table: 'bookmarks',
//   //         filter: `user_id=eq.${userId}`,
//   //       },
//   //       (payload) => {
//   //         if (payload.eventType === 'INSERT') {
//   //           setBookmarks((current) => [payload.new as Bookmark, ...current])
//   //         } else if (payload.eventType === 'DELETE') {
//   //           setBookmarks((current) =>
//   //             current.filter((bookmark) => bookmark.id !== payload.old.id)
//   //           )
//   //         } else if (payload.eventType === 'UPDATE') {
//   //           setBookmarks((current) =>
//   //             current.map((bookmark) =>
//   //               bookmark.id === payload.new.id ? (payload.new as Bookmark) : bookmark
//   //             )
//   //           )
//   //         }
//   //       }
//   //     )
//   //     .subscribe()

//   //   return () => {
//   //     supabase.removeChannel(channel)
//   //   }
//   // }, [userId, supabase])/

//   const channel = supabase
//       .channel('public:bookmarks')
//       .on(
//         'postgres_changes',
//         {
//           event: 'INSERT',
//           schema: 'public',
//           table: 'bookmarks',
//           filter: `user_id=eq.${userId}`,
//         },
//         (payload) => {
//           console.log('INSERT received:', payload)
//           setBookmarks((current) => [payload.new as Bookmark, ...current])
//         }
//       )
//       .on(
//         'postgres_changes',
//         {
//           event: 'DELETE',
//           schema: 'public',
//           table: 'bookmarks',
//           filter: `user_id=eq.${userId}`,
//         },
//         (payload) => {
//           console.log('DELETE received:', payload)
//           setBookmarks((current) =>
//             current.filter((bookmark) => bookmark.id !== payload.old.id)
//           )
//         }
//       )
//       .on(
//         'postgres_changes',
//         {
//           event: 'UPDATE',
//           schema: 'public',
//           table: 'bookmarks',
//           filter: `user_id=eq.${userId}`,
//         },
//         (payload) => {
//           console.log('UPDATE received:', payload)
//           setBookmarks((current) =>
//             current.map((bookmark) =>
//               bookmark.id === payload.new.id ? (payload.new as Bookmark) : bookmark
//             )
//           )
//         }
//       )
//       .subscribe((status) => {
//         console.log('Realtime subscription status:', status)
//       })

//     return () => {
//       supabase.removeChannel(channel)
//     }
//   }, [userId])

//   const handleDelete = async (id: string) => {
//     setDeletingId(id)
//     try {
//       const { error } = await supabase
//         .from('bookmarks')
//         .delete()
//         .eq('id', id)

//       if (error) throw error
//     } catch (error) {
//       console.error('Error deleting bookmark:', error)
//       alert('Failed to delete bookmark')
//     } finally {
//       setDeletingId(null)
//     }
//   }

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString)
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//     })
//   }

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center py-12">
//         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//       </div>
//     )
//   }

//   if (bookmarks.length === 0) {
//     return (
//       <div className="text-center py-12">
//         <svg
//           className="mx-auto h-12 w-12 text-gray-400"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
//           />
//         </svg>
//         <h3 className="mt-2 text-sm font-medium text-gray-900">No bookmarks</h3>
//         <p className="mt-1 text-sm text-gray-500">
//           Get started by adding a new bookmark above.
//         </p>
//       </div>
//     )
//   }

//   return (
//     <div className="space-y-3">
//       {bookmarks.map((bookmark) => (
//         <div
//           key={bookmark.id}
//           className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
//         >
//           <div className="flex-1 min-w-0 mr-4">
//             <h3 className="text-base font-medium text-gray-900 truncate">
//               {bookmark.title}
//             </h3>
//             <a
//               href={bookmark.url}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-sm text-blue-600 hover:text-blue-800 hover:underline truncate block mt-1"
//             >
//               {bookmark.url}
//             </a>
//             <p className="text-xs text-gray-500 mt-1">
//               Added {formatDate(bookmark.created_at)}
//             </p>
//           </div>
//           <button
//             onClick={() => handleDelete(bookmark.id)}
//             disabled={deletingId === bookmark.id}
//             className="flex-shrink-0 px-3 py-1 text-sm font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
//           >
//             {deletingId === bookmark.id ? 'Deleting...' : 'Delete'}
//           </button>
//         </div>
//       ))}
//     </div>
//   )
// }


'use client'

import { createClient } from '@/utils/supabase/client'
import { useEffect, useState, useCallback } from 'react'

interface Bookmark {
  id: string
  title: string
  url: string
  created_at: string
}

interface BookmarkListProps {
  userId: string
}

export default function BookmarkList({ userId }: BookmarkListProps) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const supabase = createClient()

  // Fetch bookmarks function
  const fetchBookmarks = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('bookmarks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setBookmarks(data || [])
    } catch (error) {
      console.error('Error fetching bookmarks:', error)
    } finally {
      setIsLoading(false)
    }
  }, [userId, supabase])

  useEffect(() => {
    // Initial fetch
    fetchBookmarks()

    // Try realtime subscription
    const channel = supabase
      .channel(`bookmarks-${userId}`, {
        config: {
          broadcast: { self: true }
        }
      })
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          console.log('✅ INSERT received:', payload)
          setBookmarks((current) => [payload.new as Bookmark, ...current])
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          console.log('✅ DELETE received:', payload)
          setBookmarks((current) =>
            current.filter((bookmark) => bookmark.id !== payload.old.id)
          )
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          console.log('✅ UPDATE received:', payload)
          setBookmarks((current) =>
            current.map((bookmark) =>
              bookmark.id === payload.new.id ? (payload.new as Bookmark) : bookmark
            )
          )
        }
      )
      .subscribe((status, err) => {
        console.log('📡 Realtime status:', status)
        if (err) {
          console.error('❌ Realtime error:', err)
        }
        
        // If realtime fails, use polling fallback
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          console.log('⚠️ Realtime failed, using polling fallback')
        }
      })

    // Polling fallback - Check every 3 seconds
    const pollingInterval = setInterval(() => {
      fetchBookmarks()
    }, 3000)

    return () => {
      supabase.removeChannel(channel)
      clearInterval(pollingInterval)
    }
  }, [userId, fetchBookmarks, supabase])

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    try {
      const { error } = await supabase
        .from('bookmarks')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      // Immediately update UI (optimistic update)
      setBookmarks((current) => current.filter((b) => b.id !== id))
    } catch (error) {
      console.error('Error deleting bookmark:', error)
      alert('Failed to delete bookmark')
      // Refetch on error
      fetchBookmarks()
    } finally {
      setDeletingId(null)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No bookmarks</h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by adding a new bookmark above.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {bookmarks.map((bookmark) => (
        <div
          key={bookmark.id}
          className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
        >
          <div className="flex-1 min-w-0 mr-4">
            <h3 className="text-base font-medium text-gray-900 truncate">
              {bookmark.title}
            </h3>
            <a
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-800 hover:underline truncate block mt-1"
            >
              {bookmark.url}
            </a>
            <p className="text-xs text-gray-500 mt-1">
              Added {formatDate(bookmark.created_at)}
            </p>
          </div>
          <button
            onClick={() => handleDelete(bookmark.id)}
            disabled={deletingId === bookmark.id}
            className="flex-shrink-0 px-3 py-1 text-sm font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
          >
            {deletingId === bookmark.id ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      ))}
    </div>
  )
}  