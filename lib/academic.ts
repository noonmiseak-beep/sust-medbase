import { supabase } from './supabase'

// Fetch all active academic years in display order.
export async function getAcademicYears() {
  const { data, error } = await supabase
    .from('curriculum_years')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true })

  if (error) {
    throw error
  }

  return data
}
