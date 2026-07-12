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
    return <div className="text-center py-4 text-[#f8fafc]">Carregando...</div>
  }

  if (error) {
    return <div className="text-[#ef4444] text-center py-4">{error}</div>
  }

  if (selections.length === 0) {
    return <div className="text-center py-4 text-[#cbd5e1]">Nenhuma seleção ainda.</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-[#0f0f14] border-b border-[#c4b5fd]">
            <th className="px-4 py-2 text-left font-semibold text-[#f8fafc]">Nome do Convidado</th>
            <th className="px-4 py-2 text-left font-semibold text-[#f8fafc]">Presente Escolhido</th>
            <th className="px-4 py-2 text-left font-semibold text-[#f8fafc]">Data</th>
          </tr>
        </thead>
        <tbody>
          {selections.map(selection => (
            <tr key={selection.id} className="border-b border-[#333] hover:bg-[#0f0f14]">
              <td className="px-4 py-3 text-[#f8fafc]">{selection.guest_name}</td>
              <td className="px-4 py-3 text-[#f8fafc]">{selection.gift_name}</td>
              <td className="px-4 py-3 text-[#cbd5e1]">{selection.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
