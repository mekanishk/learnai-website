'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Mail, Calendar, Users, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

export default function NewsletterPage() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubscribed(true)
    setIsLoading(false)
    setEmail('')
  }

  if (isSubscribed) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto text-center"
          >
            <Card className="p-8">
              <CardContent>
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Welcome to LearnAI Newsletter!
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Thank you for subscribing! You&apos;ll receive our weekly digest of the latest AI tools, 
                  trends, and insights directly in your inbox.
                </p>
                <Button onClick={() => setIsSubscribed(false)}>
                  Subscribe Another Email
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Stay Ahead with AI
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Get weekly insights, tool recommendations, and AI trends delivered to your inbox. 
              Join thousands of professionals staying future-ready.
            </p>
          </motion.div>
        </div>

        {/* Newsletter Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="text-center">
              <CardHeader>
                <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <CardTitle className="text-2xl font-bold">10,000+</CardTitle>
                <CardDescription>Active Subscribers</CardDescription>
              </CardHeader>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="text-center">
              <CardHeader>
                <Calendar className="w-8 h-8 text-teal-500 mx-auto mb-2" />
                <CardTitle className="text-2xl font-bold">Weekly</CardTitle>
                <CardDescription>Fresh Content</CardDescription>
              </CardHeader>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="text-center">
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <CardTitle className="text-2xl font-bold">95%</CardTitle>
                <CardDescription>Open Rate</CardDescription>
              </CardHeader>
            </Card>
          </motion.div>
        </div>

        {/* Subscription Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <Card>
            <CardHeader className="text-center">
              <Mail className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <CardTitle className="text-2xl">Subscribe to LearnAI Newsletter</CardTitle>
              <CardDescription>
                Join our community and never miss the latest AI innovations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 text-lg"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? 'Subscribing...' : 'Subscribe Now'}
                </Button>
              </form>
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-4">
                No spam, unsubscribe at any time. We respect your privacy.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* What You'll Get */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            What You&apos;ll Get
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-blue-600 dark:text-blue-400 font-bold">1</span>
                    </div>
                    Weekly Tool Roundup
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    Discover 5-10 carefully curated AI tools each week, with detailed reviews 
                    and use cases to help you choose the right tools for your needs.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="w-8 h-8 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-teal-600 dark:text-teal-400 font-bold">2</span>
                    </div>
                    Industry Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    Stay informed about AI trends, market analysis, and expert predictions 
                    that will shape the future of artificial intelligence.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-purple-600 dark:text-purple-400 font-bold">3</span>
                    </div>
                    Exclusive Content
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    Get access to subscriber-only tutorials, case studies, and early access 
                    to new features and tools before they&apos;re publicly available.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="w-8 h-8 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-red-600 dark:text-red-400 font-bold">4</span>
                    </div>
                    Community Access
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    Join our exclusive Discord community where subscribers share experiences, 
                    ask questions, and collaborate on AI projects.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Recent Newsletters */}
        <div className="max-w-4xl mx-auto mt-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Recent Newsletters
          </h2>
          <div className="space-y-6">
            {[
              {
                title: "The Rise of Multimodal AI: 10 Tools Changing Everything",
                date: "January 15, 2025",
                excerpt: "Explore the latest multimodal AI tools that can process text, images, and audio simultaneously..."
              },
              {
                title: "AI Code Assistants: Beyond GitHub Copilot",
                date: "January 8, 2025",
                excerpt: "Discover 8 powerful alternatives to GitHub Copilot that are revolutionizing software development..."
              },
              {
                title: "Creative AI Tools for Content Creators",
                date: "January 1, 2025",
                excerpt: "Start the new year with 12 AI tools that will supercharge your content creation workflow..."
              }
            ].map((newsletter, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">
                          {newsletter.title}
                        </CardTitle>
                        <CardDescription className="mt-2">
                          {newsletter.excerpt}
                        </CardDescription>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap ml-4">
                        {newsletter.date}
                      </span>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
