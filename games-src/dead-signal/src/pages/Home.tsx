import { useEffect, useMemo } from 'react'
import { MissionStore } from '@/game/mission'
import { startGame, stopGame } from '@/game/boot'
import GameUI from '@/components/GameUI'

export default function Home() {
  const store = useMemo(() => new MissionStore(), [])
  useEffect(() => {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement
    startGame(canvas, store)
    return () => { stopGame(); store.dispose() }
  }, [store])
  return <div id="game-root">
    <div className="world-frame"><canvas id="game-canvas" /></div>
    <GameUI store={store} />
  </div>
}
