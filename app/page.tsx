'use client'

import { useState, useEffect } from 'react'
import { WalletProvider, useWallet } from './components/WalletProvider'
import TodoList from './components/TodoList'

function TodoApp() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
              Aptos Todo DApp
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              A decentralized todo list built on Aptos MoveVM
            </p>
          </header>
          <TodoList />
        </div>
      </div>
    </WalletProvider>
  )
}

export default TodoApp

