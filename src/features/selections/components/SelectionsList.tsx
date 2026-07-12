import { useEffect, useState } from 'react'
import { supabase } from '@/shared/services/supabaseClient'

interface SelectionData {
  id: string
  guest_name: string
  gift_name: string
  created_at: string
}

export function SelectionsList() {
  const [selections, setSelections] = useState<SelectionData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSelections = async () => {
      setLoading(true)
      setError(null)

      try {
        const { data, error: err } = await supabase
          .from('guest_selections')
          .select('id, guest_name, created_at, gift_id(name)')
          .order('created_at', { ascending: false })

        if (err) {
          throw err
        }

        const formattedData = data?.map((item: any) => ({
          id: item.id,
          guest_name: item.guest_name,
          gift_name: item.gift_id?.name || 'Presente deletado',
          created_at: new Date(item.created_at).toLocaleDateString('pt-BR'),
        }))

        setSelections(formattedData || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao carregar seleções')
      } finally {
        setLoading(false)
      }
    }

    fetchSelections()
  }, [])

  if (loading) {
    return <div className="text-center py-4">Carregando...</div>
  }

  if (error) {
    return <div className="text-red-600 text-center py-4">{error}</div>
  }

  if (selections.length === 0) {
    return <div className="text-center py-4 text-gray-600">Nenhuma seleção ainda.</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="px-4 py-2 text-left font-semibold">Nome do Convidado</th>
            <th className="px-4 py-2 text-left font-semibold">Presente Escolhido</th>
            <th className="px-4 py-2 text-left font-semibold">Data</th>
          </tr>
        </thead>
        <tbody>
          {selections.map((selection) => (
            <tr key={selection.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-3">{selection.guest_name}</td>
              <td className="px-4 py-3">{selection.gift_name}</td>
              <td className="px-4 py-3 text-gray-600">{selection.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
