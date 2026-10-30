import Phaser from 'phaser'
import { AudioSystem } from './audio'
import { RoomScene } from './RoomScene'
import type { MissionStore } from './mission'

declare global {
  interface Window {
    __gameProbe?: () => { x: number; y: number; z: number }
    __GAME_READY__?: boolean
  }
}

let session: { dispose: () => void } | null = null

export function startGame(canvas: HTMLCanvasElement, store: MissionStore): void {
  stopGame()
  const audio = new AudioSystem()
  const scene = new RoomScene(store, audio)
  const game = new Phaser.Game({
    type: Phaser.CANVAS,
    canvas,
    width: 1100,
    height: 700,
    backgroundColor: '#c9c2b5',
    scene,
    physics: { default: 'arcade', arcade: { gravity: { x: 0, y: 0 }, debug: false } },
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH, width: 1100, height: 700 },
    render: { antialias: true, pixelArt: false, roundPixels: false },
    fps: { target: 60, forceSetTimeOut: false },
    banner: false,
  })
  store.sfxHandler = id => audio.sfx(id)
  const unsubscribe = store.subscribe(() => {
    const muted = store.getSnapshot().muted
    if (audio.muted !== muted) audio.toggleMute()
  })
  const onBlur = () => store.pause()
  window.addEventListener('blur', onBlur)
  window.__gameProbe = () => {
    const player = scene.children.getByName('player-probe') as Phaser.Physics.Arcade.Sprite | null
    const sprite = player ?? (scene as unknown as { player?: Phaser.Physics.Arcade.Sprite }).player
    return { x: sprite?.x ?? 0, y: sprite?.y ?? 0, z: 0 }
  }
  session = {
    dispose: () => {
      window.removeEventListener('blur', onBlur)
      unsubscribe()
      store.sfxHandler = null
      audio.dispose()
      game.destroy(true)
      delete window.__gameProbe
      window.__GAME_READY__ = false
    },
  }
}

export function stopGame(): void {
  session?.dispose()
  session = null
}
