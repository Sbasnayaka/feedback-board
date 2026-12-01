'use client'

import { useFormStatus } from 'react-dom'
import { submitFeedback } from '@/app/actions'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 transition"
    >
      {pending ? 'Submitting…' : 'Submit Feedback'}
    </button>
  )
}

export default function FeedbackForm() {
  return (
    <form
      action={submitFeedback}
      className="space-y-4 p-6 bg-white border border-gray-200 rounded-xl shadow-sm"
    >
      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700">
          Feedback
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={3}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="author" className="block text-sm font-medium text-gray-700">
          Name <span className="text-gray-400">(optional)</span>
        </label>
        <input
          id="author"
          name="author"
          type="text"
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
      </div>

      <SubmitButton />
    </form>
  )
}