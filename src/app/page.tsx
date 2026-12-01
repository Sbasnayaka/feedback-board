import { supabase } from '@/lib/supabase'
import FeedbackForm from '@/app/components/FeedbackForm'

// This is an async Server Component
export default async function Home() {
  // Fetch data directly on the server
  const { data: feedbacks, error } = await supabase
    .from('feedback')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return <p>Error loading feedback: {error.message}</p>
  }

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Feedback Board</h1>
      
      {/* Client Component for the form */}
      <FeedbackForm />

      <div className="mt-8 space-y-4">
        {feedbacks?.map((item) => (
          <div key={item.id} className="p-4 bg-gray-100 rounded-lg">
            <p className="text-gray-800">{item.content}</p>
            <p className="text-sm text-gray-500 mt-2">
              — {item.author || 'Anonymous'}
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}