'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Aptos, AptosConfig, Network } from '@aptos-labs/ts-sdk'

interface WalletContextType {
  account: string | null
  connect: () => Promise<void>
  disconnect: () => void
  isConnected: boolean
  aptos: Aptos
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function useWallet() {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<string | null>(null)
  const [aptos] = useState(() => {
    const config = new AptosConfig({ network: Network.TESTNET })
    return new Aptos(config)
  })

  useEffect(() => {
    // Check if wallet is already connected
    if (typeof window !== 'undefined' && (window as any).aptos) {
      (window as any).aptos.account().then((address: string) => {
        if (address) setAccount(address)
      }).catch(() => {})
    }
  }, [])

  const connect = async () => {
    try {
      if (typeof window !== 'undefined' && (window as any).aptos) {
        const response = await (window as any).aptos.connect()
        setAccount(response.address)
      } else {
        alert('Please install Petra Wallet extension')
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      alert('Failed to connect wallet. Please make sure Petra Wallet is installed.')
    }
  }

  const disconnect = () => {
    setAccount(null)
    if (typeof window !== 'undefined' && (window as any).aptos) {
      (window as any).aptos.disconnect()
    }
  }

  return (
    <WalletContext.Provider
      value={{
        account,
        connect,
        disconnect,
        isConnected: !!account,
        aptos,
      }}
    >
      {children}
    </WalletContext.Provider>
  )
}

