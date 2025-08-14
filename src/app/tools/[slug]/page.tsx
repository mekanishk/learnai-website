import React from 'react'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ExternalLink, Heart, Share2, Tag, Calendar, Star } from 'lucide-react'
import Link from 'next/link'
import { Metadata } from 'next'

const mockTools = [
  {
    id: '1',
    name: 'ChatGPT',
    slug: 'chatgpt',
    description: 'Advanced AI chatbot for conversations, writing, coding, and learning assistance. ChatGPT uses state-of-the-art language models to provide helpful, accurate, and contextual responses across a wide range of topics and tasks.',
    url: 'https://chat.openai.com',
    category: 'Education AI',
    tags: ['Free', 'Conversational AI', 'Writing', 'Coding', 'Learning'],
    image_url: null,
    upvotes: 1250,
    created_at: '2024-01-15T00:00:00Z',
    features: [
      'Natural language conversations',
      'Code generation and debugging',
      'Writing assistance and editing',
      'Math problem solving',
      'Language translation',
      'Creative content generation'
    ],
    pros: [
      'Highly accurate and contextual responses',
      'Supports multiple languages',
      'Great for learning and education',
      'Free tier available',
      'Regular updates and improvements'
    ],
    cons: [
      'Can sometimes generate incorrect information',
      'Limited knowledge cutoff date',
      'Usage limits on free tier',
      'Requires internet connection'
    ],
    pricing: 'Free tier available, Plus subscription $20/month',
    website: 'https://chat.openai.com'
  }
]

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const tool = mockTools.find(t => t.slug === slug)
  
  if (!tool) {
    return {
      title: 'Tool Not Found - LearnAI',
      description: 'The requested AI tool could not be found.'
    }
  }

  return {
    title: `${tool.name} - AI Tool Review | LearnAI`,
    description: tool.description,
    keywords: tool.tags.join(', '),
    openGraph: {
      title: `${tool.name} - AI Tool Review`,
      description: tool.description,
      type: 'article',
      url: `/tools/${slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tool.name} - AI Tool Review`,
      description: tool.description,
    }
  }
}

export default async function ToolDetailPage({ params }: PageProps) {
  const { slug } = await params
  const tool = mockTools.find(t => t.slug === slug)

  if (!tool) {
    notFound()
  }

  const relatedTools = mockTools.filter(t => 
    t.id !== tool.id && 
    (t.category === tool.category || t.tags.some(tag => tool.tags.includes(tag)))
  ).slice(0, 3)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
            <li>/</li>
            <li><Link href="/tools" className="hover:text-blue-600">Tools</Link></li>
            <li>/</li>
            <li className="text-gray-900 dark:text-white">{tool.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {tool.name}
                    </CardTitle>
                    <CardDescription className="text-lg">
                      {tool.description}
                    </CardDescription>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-4">
                  {tool.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <Heart className="w-5 h-5 text-red-500" />
                      <span className="font-semibold">{tool.upvotes}</span>
                      <span className="text-gray-600 dark:text-gray-400">likes</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-600 dark:text-gray-400">
                        Added {new Date(tool.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button asChild>
                      <a href={tool.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Visit Website
                      </a>
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle>Key Features</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {tool.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Pros and Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-600 dark:text-green-400">Pros</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tool.pros.map((pro, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-red-600 dark:text-red-400">Cons</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tool.cons.map((con, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Category</h4>
                  <p className="text-gray-600 dark:text-gray-300">{tool.category}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Pricing</h4>
                  <p className="text-gray-600 dark:text-gray-300">{tool.pricing}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Website</h4>
                  <a 
                    href={tool.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline break-all"
                  >
                    {tool.website}
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Related Tools</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedTools.map((relatedTool) => (
                    <div key={relatedTool.id} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0 pb-4 last:pb-0">
                      <Link 
                        href={`/tools/${relatedTool.slug}`}
                        className="block hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg p-2 -m-2 transition-colors"
                      >
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {relatedTool.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                          {relatedTool.description}
                        </p>
                        <div className="flex items-center mt-2 text-sm text-gray-500">
                          <Heart className="w-3 h-3 mr-1" />
                          {relatedTool.upvotes}
                        </div>
                      </Link>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* CTA */}
            <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <CardContent className="text-center p-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Know a great AI tool?
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  Help others discover amazing AI tools by submitting your recommendations.
                </p>
                <Button asChild size="sm">
                  <Link href="/submit">Submit a Tool</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
