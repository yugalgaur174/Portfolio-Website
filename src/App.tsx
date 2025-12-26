import React, { useState } from 'react'
import Scene from './Scene'
import Modal from './Modal'
import stations from './stations'
import './App.css'
import './styles.css'

export default function App() {
  const [currentStationIndex, setCurrentStationIndex] = useState(0)
  const [isTrainMoving, setIsTrainMoving] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeModal, setActiveModal] = useState<string | null>(null)

  const handleStationClick = (index: number) => {
    if (isTrainMoving) return
    const target = stations[index]
    if (!target) return
    setIsTrainMoving(true)
    
    import('gsap').then(({ gsap }) => {
      gsap.to({ t: progress }, {
        t: target.t,
        duration: Math.max(1.2, Math.abs(target.t - progress) * 4),
        ease: 'power2.inOut',
        onUpdate: function () {
          const val = (this as any).targets()[0].t
          setProgress(val)
        },
        onComplete: function () {
          setIsTrainMoving(false)
          setCurrentStationIndex(index)
          setActiveModal(target.name)
        }
      })
    })
  }

  return (
    <div className="app-container">      
      <Scene 
        t={progress} 
        onStationClick={handleStationClick} 
        isMoving={isTrainMoving}
        currentStation={currentStationIndex}
        activeModal={activeModal}
      />
      
      <Modal active={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  )
}
