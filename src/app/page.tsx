import { GoldenClock } from '@/components/GoldenClock'

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-gold-light via-gold-primary to-gold-dark bg-clip-text text-transparent mb-4">
          Golden Hybrid Clock
        </h1>
        <p className="text-gray-400 text-lg">
          アナログとデジタルの融合した黄金の時計
        </p>
      </div>

      <GoldenClock />

      <footer className="mt-20 text-gray-600 text-sm">
        &copy; 2024 Golden Premium Collection
      </footer>
    </main>
  )
}
