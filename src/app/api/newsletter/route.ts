import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { z } from 'zod'

const subscribeSchema = z.object({
  email: z.string().email('Please enter a valid email address')
})

export async function POST(request: NextRequest) {

  try {
    const body = await request.json()
    const { email } = subscribeSchema.parse(body)

    const { data: existing } = await supabase
      .from('newsletter_subscribers')
      .select('id, active')
      .eq('email', email)
      .single()

    if (existing) {
      if (existing.active) {
        return NextResponse.json({ 
          message: 'You\'re already subscribed to our newsletter!' 
        })
      } else {
        const { error } = await supabase
          .from('newsletter_subscribers')
          .update({ active: true, subscribed_at: new Date().toISOString() })
          .eq('email', email)

        if (error) {
          console.error('Database error:', error)
          return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 })
        }

        return NextResponse.json({ 
          message: 'Welcome back! Your subscription has been reactivated.' 
        })
      }
    }

    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email, active: true })

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 })
    }


    return NextResponse.json({ 
      message: 'Successfully subscribed! Welcome to LearnAI newsletter.' 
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
