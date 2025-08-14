'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/supabase'

export default function SupabaseTest() {
  const [connectionStatus, setConnectionStatus] = useState<'testing' | 'connected' | 'error'>('testing')
  const [errorMessage, setErrorMessage] = useState<string>('')

  useEffect(() => {
    testSupabaseConnection()
  }, [])

  const testSupabaseConnection = async () => {
    if (!supabase) {
      setConnectionStatus('error')
      setErrorMessage('Supabase client not initialized - check environment variables')
      return
    }
    
    try {
      // Test 1: Basic connection
      const { error } = await supabase.from('_supabase_migrations').select('*').limit(1)
      
      if (error) {
        // This table might not exist, let's try a different approach
        console.log('Migration table test failed, trying alternative...')
        
        // Test 2: Check if we can connect to the database
        const { error: healthError } = await supabase.rpc('version')
        
        if (healthError) {
          // Test 3: Try to get current user (this should always work)
          const { error: userError } = await supabase.auth.getUser()
          
          if (userError) {
            throw new Error(`Connection failed: ${userError.message}`)
          }
          
          setConnectionStatus('connected')
          return
        }
        
        setConnectionStatus('connected')
        return
      }
      
      setConnectionStatus('connected')
      
    } catch (error) {
      console.error('Supabase connection test failed:', error)
      setConnectionStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Unknown error occurred')
    }
  }

  const testAuth = async () => {
    if (!supabase) {
      alert('Supabase client not initialized')
      return
    }
    
    try {
      const { data, error } = await supabase.auth.getUser()
      if (error) throw error
      
      alert(`Auth test successful!\nUser: ${data.user ? data.user.email : 'No user logged in'}`)
    } catch (error) {
      alert(`Auth test failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  const testDatabase = async () => {
    if (!supabase) {
      alert('Supabase client not initialized')
      return
    }
    
    try {
      // Try to create a simple test query
      const { error } = await supabase
        .from('_supabase_migrations')
        .select('*')
        .limit(1)
      
      if (error) {
        // Try alternative approach
        const { error: altError } = await supabase.rpc('version')
        if (altError) throw altError
      }
      
      alert('Database connection successful!')
    } catch (error) {
      alert(`Database test failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        🗄️ Supabase Connection Test
      </h2>
      
      {/* Connection Status */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Status:
          </span>
          {connectionStatus === 'testing' && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
              🔄 Testing...
            </span>
          )}
          {connectionStatus === 'connected' && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              ✅ Connected
            </span>
          )}
          {connectionStatus === 'error' && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
              ❌ Error
            </span>
          )}
        </div>
        
        {connectionStatus === 'error' && (
          <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-2 rounded">
            {errorMessage}
          </p>
        )}
        
        {connectionStatus === 'connected' && (
          <p className="text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 p-2 rounded">
            🎉 Supabase connection successful!
          </p>
        )}
      </div>

      {/* Test Buttons */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={testAuth}
          className="px-3 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
        >
          Test Auth
        </button>
        <button
          onClick={testDatabase}
          className="px-3 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors"
        >
          Test Database
        </button>
        <button
          onClick={testSupabaseConnection}
          className="px-3 py-2 bg-purple-500 text-white text-sm rounded hover:bg-purple-600 transition-colors"
        >
          Retest Connection
        </button>
      </div>

      {/* Environment Info */}
      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded text-xs">
        <p className="text-gray-600 dark:text-gray-400">
          <strong>URL:</strong> {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Set' : '❌ Missing'}
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          <strong>Anon Key:</strong> {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing'}
        </p>
      </div>
    </div>
  )
}
