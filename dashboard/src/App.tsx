import { useResponses } from './hooks/useResponses'
import Header from './components/Header'
import MetricsCards from './components/MetricsCards'
import SatisfactionChart from './components/SatisfactionChart'
import NpsChart from './components/NpsChart'
import CategoryChart from './components/CategoryChart'
import DeliveryChart from './components/DeliveryChart'
import ResponseTable from './components/ResponseTable'

export default function App() {
  const { data, loading, error } = useResponses()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400 text-sm">
        Loading responses...
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 font-medium mb-1">Could not load responses.csv</p>
          <p className="text-sm text-gray-400">{error}</p>
          <p className="text-xs text-gray-400 mt-2">
            Make sure responses.csv is placed in <code>dashboard/public/</code>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <Header />
        <MetricsCards data={data} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <SatisfactionChart data={data} />
          <NpsChart data={data} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <CategoryChart data={data} />
          <DeliveryChart data={data} />
        </div>
        <ResponseTable data={data} />
      </div>
    </div>
  )
}
