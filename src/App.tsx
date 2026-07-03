import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotesIndex from './pages/notes/NotesIndex'
import SimulationsIndex from './pages/sims/SimulationsIndex'
import NotFound from './pages/NotFound'

const WaveParticleDuality = lazy(() => import('./pages/notes/WaveParticleDuality'))
const SchrodingerEquation = lazy(() => import('./pages/notes/SchrodingerEquation'))
const ParticleInABoxNote = lazy(() => import('./pages/notes/ParticleInABoxNote'))
const HarmonicOscillatorNote = lazy(() => import('./pages/notes/HarmonicOscillatorNote'))
const TunnelingNote = lazy(() => import('./pages/notes/TunnelingNote'))
const UncertaintyNote = lazy(() => import('./pages/notes/UncertaintyNote'))
const HydrogenAtomNote = lazy(() => import('./pages/notes/HydrogenAtomNote'))

const ParticleInABoxSim = lazy(() => import('./pages/sims/ParticleInABoxSim'))
const HarmonicOscillatorSim = lazy(() => import('./pages/sims/HarmonicOscillatorSim'))
const TunnelingSim = lazy(() => import('./pages/sims/TunnelingSim'))
const DoubleSlitSim = lazy(() => import('./pages/sims/DoubleSlitSim'))
const UncertaintySim = lazy(() => import('./pages/sims/UncertaintySim'))
const HydrogenAtomSim = lazy(() => import('./pages/sims/HydrogenAtomSim'))

function PageFallback() {
  return <div className="py-24 text-center text-sm text-slate-500">Loading…</div>
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/notes" element={<NotesIndex />} />
          <Route path="/notes/wave-particle-duality" element={<WaveParticleDuality />} />
          <Route path="/notes/schrodinger-equation" element={<SchrodingerEquation />} />
          <Route path="/notes/particle-in-a-box" element={<ParticleInABoxNote />} />
          <Route path="/notes/harmonic-oscillator" element={<HarmonicOscillatorNote />} />
          <Route path="/notes/tunneling" element={<TunnelingNote />} />
          <Route path="/notes/uncertainty" element={<UncertaintyNote />} />
          <Route path="/notes/hydrogen-atom" element={<HydrogenAtomNote />} />

          <Route path="/simulations" element={<SimulationsIndex />} />
          <Route path="/simulations/particle-in-a-box" element={<ParticleInABoxSim />} />
          <Route path="/simulations/harmonic-oscillator" element={<HarmonicOscillatorSim />} />
          <Route path="/simulations/tunneling" element={<TunnelingSim />} />
          <Route path="/simulations/double-slit" element={<DoubleSlitSim />} />
          <Route path="/simulations/uncertainty" element={<UncertaintySim />} />
          <Route path="/simulations/hydrogen-atom" element={<HydrogenAtomSim />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
