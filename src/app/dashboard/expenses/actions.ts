'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/utils/supabase/server'

export async function addExpense(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const amount = parseFloat(formData.get('amount') as string)
  const category = formData.get('category') as string
  const date = formData.get('date') as string
  const description = formData.get('description') as string

  const { error } = await supabase
    .from('expenses')
    .insert({
      user_id: user.id,
      amount,
      category,
      date,
      description
    })

  if (error) throw error

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/expenses')
}

export async function updateExpense(id: string, formData: FormData) {
  const supabase = await createClient()

  const amount = parseFloat(formData.get('amount') as string)
  const category = formData.get('category') as string
  const date = formData.get('date') as string
  const description = formData.get('description') as string

  const { error } = await supabase
    .from('expenses')
    .update({
      amount,
      category,
      date,
      description
    })
    .eq('id', id)

  if (error) throw error

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/expenses')
}

export async function deleteExpense(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('expenses')
    .delete()
    .eq('id', id)

  if (error) throw error

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/expenses')
}
