'use client'

import React, { useState, useEffect } from 'react'
import { SearchBar } from '@/components/SearchBar'
import { ToolCard } from '@/components/ToolCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Filter, Grid, List } from 'lucide-react'
import { motion } from 'framer-motion'

const allTools = [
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
  },
  {
    id: '4',
    name: 'Notion AI',
    slug: 'notion-ai',
    description: 'AI-powered writing assistant integrated into Notion workspace.',
    url: 'https://notion.so/product/ai',
    category: 'Productivity Tools',
    tags: ['Paid', 'Writing', 'Productivity'],
    image_url: null,
    upvotes: 720,
    created_at: '2024-01-05T00:00:00Z'
  },
  {
    id: '5',
    name: 'Stable Diffusion',
    slug: 'stable-diffusion',
    description: 'Open-source AI model for generating images from text descriptions.',
    url: 'https://stability.ai/stable-diffusion',
    category: 'Creative AI',
    tags: ['Free', 'Open Source', 'Image Generation'],
    image_url: null,
    upvotes: 650,
    created_at: '2024-01-03T00:00:00Z'
  },
  {
    id: '6',
    name: 'Grammarly',
    slug: 'grammarly',
    description: 'AI-powered writing assistant for grammar, spelling, and style improvements.',
    url: 'https://grammarly.com',
    category: 'Productivity Tools',
    tags: ['Freemium', 'Writing', 'Grammar'],
    image_url: null,
    upvotes: 580,
    created_at: '2024-01-01T00:00:00Z'
  }
]

const categories = ['All', 'Education AI', 'Creative AI', 'Development', 'Productivity Tools']
const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'name', label: 'Name A-Z' }
]

export default function ToolsPage() {
  const [tools] = useState(allTools)
  const [filteredTools, setFilteredTools] = useState(allTools)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  useEffect(() => {
    let filtered = tools

    if (searchQuery) {
      filtered = filtered.filter(tool =>
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(tool => tool.category === selectedCategory)
    }

    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        case 'oldest':
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        case 'popular':
          return b.upvotes - a.upvotes
        case 'name':
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

    setFilteredTools(filtered)
  }, [tools, searchQuery, selectedCategory, sortBy])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            AI Tools Directory
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Discover and explore the best AI tools for your needs
          </p>
          
          <SearchBar onSearch={handleSearch} className="max-w-2xl" />
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="flex items-center"
              >
                <Filter className="w-4 h-4 mr-1" />
                {category}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-4 lg:ml-auto">
            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 dark:border-gray-600 dark:text-white"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {/* View Mode Toggle */}
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-none"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Showing {filteredTools.length} of {tools.length} tools
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>

        {/* Tools Grid/List */}
        {filteredTools.length > 0 ? (
          <div className={
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }>
            {filteredTools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={viewMode === 'list' ? 'w-full' : ''}
              >
                <ToolCard tool={tool} />
              </motion.div>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <CardContent>
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
                No tools found matching your criteria
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('All')
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Load More Button (for pagination) */}
        {filteredTools.length > 0 && (
          <div className="text-center mt-12">
            <Button size="lg" variant="outline">
              Load More Tools
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
