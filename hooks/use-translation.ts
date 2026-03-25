import { useWedding } from '@/contexts/WeddingContext'
import { getTranslation } from '@/lib/translations'

export function useTranslation() {
  const { language } = useWedding()

  const t = (key: string): string => {
    return getTranslation(language, key)
  }

  return { t, language }
}