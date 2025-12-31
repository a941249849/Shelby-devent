'use client'

import { useState, useEffect } from 'react'
import { useWallet } from './WalletProvider'
import { AccountAddress } from '@aptos-labs/ts-sdk'

interface Todo {
  id: number
  content: string
  completed: boolean
}

export default function TodoList() {
  const { account, connect, disconnect, isConnected, aptos } = useWallet()
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState('')
  const [loading, setLoading] = useState(false)
  const [moduleAddress, setModuleAddress] = useState('')

  useEffect(() => {
    if (isConnected && account) {
      loadTodos()
    }
  }, [isConnected, account])

  const loadTodos = async () => {
    if (!account) return

    try {
      // Note: In a real app, you would deploy the module and use its address
      // For now, we'll use a placeholder. Replace with your deployed module address
      const MODULE_ADDRESS = moduleAddress || account
      
      const resource = await aptos.getAccountResource({
        accountAddress: account,
        resourceType: `${MODULE_ADDRESS}::todo_list::TodoList`,
      })

      if (resource) {
        const todosData = (resource as any).todos as any[]
        const formattedTodos = todosData.map((todo: any) => ({
          id: parseInt(todo.id),
          content: todo.content,
          completed: todo.completed,
        }))
        setTodos(formattedTodos)
      }
    } catch (error: any) {
      if (error.status === 404) {
        // Resource doesn't exist yet, initialize it
        console.log('TodoList resource not found. Initialize it first.')
      } else {
        console.error('Failed to load todos:', error)
      }
    }
  }

  const initialize = async () => {
    if (!account || !isConnected) {
      alert('Please connect your wallet first')
      return
    }

    setLoading(true)
    try {
      const MODULE_ADDRESS = moduleAddress || account
      
      const transaction = await aptos.transaction.build.simple({
        sender: account,
        data: {
          function: `${MODULE_ADDRESS}::todo_list::initialize`,
          functionArguments: [],
        },
      })

      const pendingTxn = await (window as any).aptos.signAndSubmitTransaction(transaction)
      await aptos.waitForTransaction({ transactionHash: pendingTxn.hash })
      
      alert('Todo list initialized successfully!')
      await loadTodos()
    } catch (error) {
      console.error('Failed to initialize:', error)
      alert('Failed to initialize todo list')
    } finally {
      setLoading(false)
    }
  }

  const createTodo = async () => {
    if (!newTodo.trim() || !account || !isConnected) {
      alert('Please enter a todo and connect your wallet')
      return
    }

    setLoading(true)
    try {
      const MODULE_ADDRESS = moduleAddress || account
      
      const transaction = await aptos.transaction.build.simple({
        sender: account,
        data: {
          function: `${MODULE_ADDRESS}::todo_list::create_todo`,
          functionArguments: [newTodo],
        },
      })

      const pendingTxn = await (window as any).aptos.signAndSubmitTransaction(transaction)
      await aptos.waitForTransaction({ transactionHash: pendingTxn.hash })
      
      setNewTodo('')
      await loadTodos()
    } catch (error: any) {
      if (error.status === 404) {
        alert('Please initialize the todo list first')
      } else {
        console.error('Failed to create todo:', error)
        alert('Failed to create todo')
      }
    } finally {
      setLoading(false)
    }
  }

  const toggleTodo = async (todoId: number) => {
    if (!account || !isConnected) return

    setLoading(true)
    try {
      const MODULE_ADDRESS = moduleAddress || account
      
      const transaction = await aptos.transaction.build.simple({
        sender: account,
        data: {
          function: `${MODULE_ADDRESS}::todo_list::toggle_todo`,
          functionArguments: [todoId],
        },
      })

      const pendingTxn = await (window as any).aptos.signAndSubmitTransaction(transaction)
      await aptos.waitForTransaction({ transactionHash: pendingTxn.hash })
      
      await loadTodos()
    } catch (error) {
      console.error('Failed to toggle todo:', error)
      alert('Failed to toggle todo')
    } finally {
      setLoading(false)
    }
  }

  const deleteTodo = async (todoId: number) => {
    if (!account || !isConnected) return

    setLoading(true)
    try {
      const MODULE_ADDRESS = moduleAddress || account
      
      const transaction = await aptos.transaction.build.simple({
        sender: account,
        data: {
          function: `${MODULE_ADDRESS}::todo_list::delete_todo`,
          functionArguments: [todoId],
        },
      })

      const pendingTxn = await (window as any).aptos.signAndSubmitTransaction(transaction)
      await aptos.waitForTransaction({ transactionHash: pendingTxn.hash })
      
      await loadTodos()
    } catch (error) {
      console.error('Failed to delete todo:', error)
      alert('Failed to delete todo')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Wallet Connection */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Wallet Connection
            </h2>
            {isConnected ? (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Connected: {account?.slice(0, 6)}...{account?.slice(-4)}
              </p>
            ) : (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Connect your Petra Wallet to get started
              </p>
            )}
          </div>
          <button
            onClick={isConnected ? disconnect : connect}
            className="px-4 py-2 bg-aptos-primary text-white rounded-lg hover:bg-aptos-secondary transition-colors"
          >
            {isConnected ? 'Disconnect' : 'Connect Wallet'}
          </button>
        </div>

        {/* Module Address Input */}
        {isConnected && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Module Address (optional, defaults to your address)
            </label>
            <input
              type="text"
              value={moduleAddress}
              onChange={(e) => setModuleAddress(e.target.value)}
              placeholder={account || 'Enter module address'}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-aptos-primary focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
        )}
      </div>

      {/* Todo List */}
      {isConnected && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              My Todos ({todos.length})
            </h2>
            <button
              onClick={initialize}
              disabled={loading}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
            >
              Initialize
            </button>
          </div>

          {/* Add Todo Form */}
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && createTodo()}
              placeholder="Add a new todo..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-aptos-primary focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              disabled={loading}
            />
            <button
              onClick={createTodo}
              disabled={loading || !newTodo.trim()}
              className="px-6 py-2 bg-aptos-primary text-white rounded-lg hover:bg-aptos-secondary transition-colors disabled:opacity-50"
            >
              Add
            </button>
          </div>

          {/* Todos List */}
          {loading && (
            <div className="text-center py-4 text-gray-600 dark:text-gray-400">
              Loading...
            </div>
          )}

          {!loading && todos.length === 0 && (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              No todos yet. Create your first todo above!
            </div>
          )}

          <div className="space-y-2">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 text-aptos-primary rounded focus:ring-aptos-primary"
                  disabled={loading}
                />
                <span
                  className={`flex-1 ${
                    todo.completed
                      ? 'line-through text-gray-500 dark:text-gray-400'
                      : 'text-gray-800 dark:text-white'
                  }`}
                >
                  {todo.content}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  disabled={loading}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors disabled:opacity-50 text-sm"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isConnected && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Please connect your wallet to view and manage your todos
          </p>
        </div>
      )}
    </div>
  )
}

