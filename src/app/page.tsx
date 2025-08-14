'use client'

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SearchBar } from '@/components/SearchBar'
import { ToolCard } from '@/components/ToolCard'
import { ArrowRight, Sparkles, Users, Zap, BookOpen, Palette, Code, Brain } from 'lucide-react'
import { motion } from 'framer-motion'

const featuredTools = [
  {
    id: '1',
    name: 'ChatGPT',
    slug: 'chatgpt',
    description: 'Advanced AI chatbot for conversations, writing, coding, and learning assistance.',
    url: 'https://chat.openai.com',
    category: 'Education AI',
    tags: ['Free', 'Conversational AI', 'Writing'],
    image_url: null,
    upvotes: 1250,
    created_at: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    name: 'Midjourney',
    slug: 'midjourney',
    description: 'AI-powered image generation tool for creating stunning artwork and designs.',
    url: 'https://midjourney.com',
    category: 'Creative AI',
    tags: ['Paid', 'Image Generation', 'Art'],
    image_url: null,
    upvotes: 980,
    created_at: '2024-01-10T00:00:00Z'
  },
  {
    id: '3',
    name: 'GitHub Copilot',
    slug: 'github-copilot',
    description: 'AI pair programmer that helps you write code faster and with fewer errors.',
    url: 'https://github.com/features/copilot',
    category: 'Development',
    tags: ['Paid', 'Code Assistant', 'Programming'],
    image_url: null,
    upvotes: 875,
    created_at: '2024-01-08T00:00:00Z'
  }
]

const categories = [
  {
    name: 'Education AI',
    slug: 'education',
    description: 'AI tools for learning, tutoring, and educational content creation',
    icon: BookOpen,
    count: 45
  },
  {
    name: 'Productivity Tools',
    slug: 'productivity',
    description: 'AI-powered tools to boost your productivity and efficiency',
    icon: Zap,
    count: 38
  },
  {
    name: 'Creative AI',
    slug: 'creative',
    description: 'AI tools for art, design, music, and creative content generation',
    icon: Palette,
    count: 32
  },
  {
    name: 'Development',
    slug: 'development',
    description: 'AI coding assistants and development tools for programmers',
    icon: Code,
    count: 28
  }
]

export default function HomePage() {
  const handleSearch = (query: string) => {
    console.log('Search query:', query)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Discover and Master the{' '}
                <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  Best AI Tools
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
                LearnAI: Discover and Master the Best AI Tools to Become future ready
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl mx-auto mb-12"
            >
              <SearchBar onSearch={handleSearch} className="mb-6" />
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/tools">
                    Browse All Tools
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/submit">Submit a Tool</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-8 text-sm text-gray-600 dark:text-gray-400"
            >
              <div className="flex items-center">
                <Sparkles className="h-5 w-5 mr-2 text-blue-500" />
                500+ AI Tools
              </div>
              <div className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-teal-500" />
                10k+ Users
              </div>
              <div className="flex items-center">
                <Brain className="h-5 w-5 mr-2 text-purple-500" />
                Updated Daily
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Tools Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured AI Tools
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover the most popular and powerful AI tools that are transforming how we work, learn, and create.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredTools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ToolCard tool={tool} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="/tools">
                View All Tools
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Explore by Category
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Find the perfect AI tools for your specific needs across different categories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={`/tools/${category.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                    <CardHeader className="text-center">
                      <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg w-fit">
                        <category.icon className="h-8 w-8 text-white" />
                      </div>
                      <CardTitle className="text-xl font-semibold">
                        {category.name}
                      </CardTitle>
                      <CardDescription className="text-center">
                        {category.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                        {category.count} tools
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Stay Updated
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Get the latest AI tools and updates delivered to your inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Button size="lg">
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              No spam, unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
