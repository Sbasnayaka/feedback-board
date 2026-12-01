'use server'

import { revalidatePath } from 'next/cache'
import { supabase } from '@/lib/supabase'

export async function submitFeedback(formData: FormData) {
  const content = String(formData.get('content') ?? '').trim()
  const author  = String(formData.get('author')  ?? '').trim() || null

  if (!content) return

  const { error } = await supabase
    .from('feedback')
    .insert({ content, author })

  if (error) throw new Error(error.message)

  revalidatePath('/')
}