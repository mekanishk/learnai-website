import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Mail, Users, Target, Zap, Heart, Globe } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About LearnAI
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We&apos;re on a mission to democratize access to AI tools and help everyone become future-ready 
            in the age of artificial intelligence.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              LearnAI exists to bridge the gap between cutting-edge AI technology and everyday users. 
              We believe that everyone should have access to the tools that can enhance their productivity, 
              creativity, and learning capabilities.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Our curated directory helps you discover, evaluate, and master the best AI tools available, 
              making the complex world of artificial intelligence accessible to all.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <Target className="w-8 h-8 text-blue-500 mb-2" />
                <CardTitle className="text-lg">Curated Quality</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  Every tool is carefully reviewed and tested by our team
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <Users className="w-8 h-8 text-teal-500 mb-2" />
                <CardTitle className="text-lg">Community Driven</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  Built with input from our growing community of AI enthusiasts
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <Zap className="w-8 h-8 text-purple-500 mb-2" />
                <CardTitle className="text-lg">Always Updated</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  Fresh tools and updates added daily to keep you current
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <Heart className="w-8 h-8 text-red-500 mb-2" />
                <CardTitle className="text-lg">User Focused</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  Designed with your learning journey and success in mind
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            LearnAI by the Numbers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600 dark:text-gray-300">AI Tools</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600 mb-2">10k+</div>
              <div className="text-gray-600 dark:text-gray-300">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
              <div className="text-gray-600 dark:text-gray-300">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">24/7</div>
              <div className="text-gray-600 dark:text-gray-300">Updates</div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">AI</span>
                </div>
                <CardTitle>AI Research Team</CardTitle>
                <CardDescription>
                  Experts in artificial intelligence and machine learning
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 text-center">
                  Our research team stays on top of the latest AI developments to bring you the most innovative tools.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">UX</span>
                </div>
                <CardTitle>Design Team</CardTitle>
                <CardDescription>
                  Creating intuitive and beautiful user experiences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 text-center">
                  Our designers ensure that discovering and using AI tools is as simple and enjoyable as possible.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">CM</span>
                </div>
                <CardTitle>Community Team</CardTitle>
                <CardDescription>
                  Building and supporting our amazing community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 text-center">
                  Our community managers help users get the most out of AI tools and foster collaboration.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact Section */}
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <Globe className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <CardTitle className="text-2xl">Get in Touch</CardTitle>
            <CardDescription>
              Have questions, suggestions, or want to collaborate? We&apos;d love to hear from you!
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <a href="mailto:hello@learnai.tools">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Us
                </a>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/submit">
                  Submit a Tool
                </Link>
              </Button>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Email: hello@learnai.tools
            </p>
          </CardContent>
        </Card>

        {/* Privacy & Terms */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row gap-6 justify-center text-sm text-gray-600 dark:text-gray-400">
            <Link href="/privacy" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
