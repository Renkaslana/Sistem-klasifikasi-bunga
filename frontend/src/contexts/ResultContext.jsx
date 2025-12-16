import { createContext, useContext, useState } from 'react'

const ResultContext = createContext()

export function ResultProvider({ children }) {
  const [hasResults, setHasResults] = useState(false)

  return (
    <ResultContext.Provider value={{ hasResults, setHasResults }}>
      {children}
    </ResultContext.Provider>
  )
}

export function useResults() {
  const context = useContext(ResultContext)
  if (!context) {
    throw new Error('useResults must be used within ResultProvider')
  }
  return context
}
