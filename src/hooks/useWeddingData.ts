import { useState } from 'react'
import weddingData from '../data/wedding-data.json'
import type { WeddingData } from '../types/wedding'

const initialData = weddingData as WeddingData

export const useWeddingData = () => {
  const [data] = useState<WeddingData>(initialData)

  return {
    data,
    isLoading: false,
    loadError: null,
  }
}
