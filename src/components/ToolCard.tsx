import React from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { ExternalLink, Heart, Tag } from 'lucide-react'
import { motion } from 'framer-motion'

interface Tool {
  id: string
  name: string
  slug: string
  description: string
  url: string
  category: string
  tags: string[]
  image_url: string | null
  upvotes: number
  created_at: string
}

interface ToolCardProps {
  tool: Tool
  onUpvote?: (toolId: string) => void
}

export function ToolCard({ tool, onUpvote }: ToolCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                <Link href={`/tools/${tool.slug}`} className="hover:text-blue-600 transition-colors">
                  {tool.name}
                </Link>
              </CardTitle>
              <CardDescription className="mt-2 text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                {tool.description}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1">
              {tool.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </span>
              ))}
              {tool.tags.length > 3 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                  +{tool.tags.length - 3}
                </span>
              )}
            </div>
            
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Category: {tool.category}
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onUpvote?.(tool.id)}
                className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors"
              >
                <Heart className="w-4 h-4" />
                <span>{tool.upvotes}</span>
              </Button>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              asChild
              className="flex items-center space-x-1"
            >
              <a href={tool.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4" />
                <span>Visit</span>
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
