import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { z } from 'zod'

const submitSchema = z.object({
  name: z.string().min(1, 'Tool name is required').max(200),
  description: z.string().min(50, 'Description must be at least 50 characters').max(1000),
  url: z.string().url('Please enter a valid URL'),
  category: z.string().min(1, 'Category is required'),
  tags: z.string().optional(),
  email: z.string().email('Please enter a valid email address')
})

export async function POST(request: NextRequest) {

  try {
    const body = await request.json()
    const validatedData = submitSchema.parse(body)

    const tags = validatedData.tags 
      ? validatedData.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
      : []

    const { data: submission, error } = await supabase
      .from('submissions')
      .insert({
        name: validatedData.name,
        description: validatedData.description,
        url: validatedData.url,
        category: validatedData.category,
        tags,
        submitter_email: validatedData.email,
        status: 'pending'
      })
      .select()
      .single()

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ error: 'Failed to submit tool' }, { status: 500 })
    }


    return NextResponse.json({ 
      message: 'Tool submitted successfully! We\'ll review it and get back to you soon.',
      submission 
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ 
        error: 'Validation failed', 
        details: error.issues 
      }, { status: 400 })
    }

    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
