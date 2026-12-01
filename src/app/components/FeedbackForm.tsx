'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase' // Import for client-side actions if needed, or use a Server Action
import { revalidatePath } from 'next/cache' // For revalidation

export default function FeedbackForm() {
  const [content, setContent] = useState('')
  const [author, setAuthor] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // This is a Server Action. It runs on the server.
  async function submitFeedback(formData: FormData) {
    'use server' // The magic directive

    const content = formData.get('content') as string
    const author = formData.get('author') as string

    if (!content) return

    // Use Supabase on the server
    const { error } = await supabase.from('feedback').insert({ content, author })
    if (error) throw new Error(error.message)

    // Revalidate the path to show the new feedback instantly
    revalidatePath('/')
  }

  return (
    <form action={submitFeedback} className="space-y-4 p-6 bg-white border rounded-lg">
      <div>
        <label htmlFor="content" className="block text-sm font-medium">Feedback</label>
        <textarea
          id="content"
          name="content"
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          rows={3}
        />
      </div>
      <div>
        <label htmlFor="author" className="block text-sm font-medium">Name (Optional)</label>
        <input
          type="text"
          id="author"
          name="author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  )
}