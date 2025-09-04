'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'

interface SearchBarProps {
  onSearch: (query: string) => void
  placeholder?: string
}

export function SearchBar({ onSearch, placeholder = 'Buscar productos...' }: SearchBarProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 text-foreground bg-transparent border-b border-foreground/30 focus:outline-none focus:border-foreground transition-colors duration-300 text-sm font-light"
        />
      </div>
      <button
        type="submit"
        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs font-light tracking-widest text-foreground hover:text-muted-foreground transition-colors duration-300"
      >
        BUSCAR
      </button>
    </form>
  )
}
