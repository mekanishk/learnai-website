import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const search = searchParams.get('search')
  const sort = searchParams.get('sort') || 'newest'
  const limit = parseInt(searchParams.get('limit') || '20')
  const offset = parseInt(searchParams.get('offset') || '0')


  try {
    let query = supabase
      .from('tools')
      .select(`
        *,
        categories (
          name,
          slug
        )
      `)
      .eq('status', 'approved')

    if (category && category !== 'All') {
      query = query.eq('categories.slug', category.toLowerCase().replace(' ', '-'))
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%,tags.cs.{${search}}`)
    }

    switch (sort) {
      case 'newest':
        query = query.order('created_at', { ascending: false })
        break
      case 'oldest':
        query = query.order('created_at', { ascending: true })
        break
      case 'popular':
        query = query.order('upvotes', { ascending: false })
        break
      case 'name':
        query = query.order('name', { ascending: true })
        break
    }

    query = query.range(offset, offset + limit - 1)

    const { data: tools, error } = await query

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ error: 'Failed to fetch tools' }, { status: 500 })
    }

    return NextResponse.json({ tools, count: tools?.length || 0 })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
