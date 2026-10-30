import Phaser from 'phaser'
import { nextStop } from './mission'
import type { MissionStore, MissionState } from './mission'
import type { AudioSystem } from './audio'

const C = { ink: 0x202124, floor: 0xf3efe4, wall: 0xd7d0c2, yellow: 0xf3bf4f, orange: 0xbc704c, blue: 0x3985d7, pale: 0xaeb9c1, green: 0x4fa889, red: 0xc75b4d }
const WORLD = { width: 1100, height: 700, left: 38, right: 1062, top: 68, bottom: 642 }

interface WorldObject { id: string; x: number; y: number; label: string; range: number }

const objects: WorldObject[] = [
  { id: 'trainer', x: 408, y: 352, label: 'ORIENTATION BENCH', range: 112 },
  { id: 'terminal', x: 888, y: 195, label: 'ACCESS TERMINAL', range: 105 },
  { id: 'panel', x: 158, y: 218, label: 'MAINTENANCE PANEL', range: 100 },
  { id: 'screwdriver', x: 342, y: 522, label: 'FLATHEAD SCREWDRIVER', range: 75 },
  { id: 'note', x: 470, y: 173, label: 'HANDWRITTEN NOTE', range: 82 },
  { id: 'crate', x: 528, y: 552, label: 'ROBOTICS SPARES', range: 92 },
  { id: 'workbench', x: 794, y: 466, label: 'CIRCUIT WORKBENCH', range: 125 },
  { id: 'door', x: 1022, y: 352, label: 'EXIT // E-07', range: 105 },
]

export class RoomScene extends Phaser.Scene {
  private store: MissionStore
  private audio: AudioSystem
  private player!: Phaser.Physics.Arcade.Sprite
  private shadow!: Phaser.GameObjects.Ellipse
  private keys!: Record<'W' | 'A' | 'S' | 'D' | 'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | 'E' | 'SPACE', Phaser.Input.Keyboard.Key>
  private prompt!: Phaser.GameObjects.Text
  private promptBg!: Phaser.GameObjects.Rectangle
  private highlight!: Phaser.GameObjects.Graphics
  private arrow!: Phaser.GameObjects.Graphics
  private terminalGlow!: Phaser.GameObjects.Graphics
  private doorGlow!: Phaser.GameObjects.Graphics
  private screwdriverIcon!: Phaser.GameObjects.Container
  private unsubscribe: (() => void) | null = null
  private nearest: WorldObject | null = null
  private lastMode = 'title'
  private lastInventory = 0
  private lastPower = false
  private lastDoor = false

  constructor(store: MissionStore, audio: AudioSystem) {
    super('RoomScene')
    this.store = store
    this.audio = audio
  }

  create() {
    this.physics.world.setBounds(WORLD.left, WORLD.top, WORLD.right - WORLD.left, WORLD.bottom - WORLD.top)
    this.drawRoom()
    this.drawObjects()
    this.createPlayer()
    this.createCollision()
    this.createAtmosphere()

    this.highlight = this.add.graphics().setDepth(20)
    this.arrow = this.add.graphics().setDepth(25)
    this.promptBg = this.add.rectangle(550, 616, 350, 42, C.ink, 0.94).setDepth(30).setVisible(false)
    this.prompt = this.add.text(550, 616, '', { fontFamily: 'Arial, sans-serif', fontSize: '15px', color: '#fffaf0', fontStyle: 'bold' }).setOrigin(0.5).setDepth(31)

    const keyboard = this.input.keyboard!
    this.keys = {
      W: keyboard.addKey('W'), A: keyboard.addKey('A'), S: keyboard.addKey('S'), D: keyboard.addKey('D'),
      UP: keyboard.addKey('UP'), DOWN: keyboard.addKey('DOWN'), LEFT: keyboard.addKey('LEFT'), RIGHT: keyboard.addKey('RIGHT'),
      E: keyboard.addKey('E'), SPACE: keyboard.addKey('SPACE'),
    }
    keyboard.addCapture(['W', 'A', 'S', 'D', 'UP', 'DOWN', 'LEFT', 'RIGHT', 'SPACE'])
    keyboard.on('keydown-E', () => {
      if (this.nearest && this.store.getSnapshot().mode === 'playing' && !this.store.getSnapshot().dialogue) {
        this.audio.sfx('ui')
        this.store.interact(this.nearest.id)
      }
    })
    keyboard.on('keydown-SPACE', () => {
      const state = this.store.getSnapshot()
      if (state.mode === 'title') {
        if (state.hasSave) this.store.continueGame(); else this.store.startNew()
      }
    })

    this.unsubscribe = this.store.subscribe(() => this.syncState(this.store.getSnapshot()))
    this.syncState(this.store.getSnapshot())
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.unsubscribe?.())
  }

  private drawRoom() {
    const g = this.add.graphics()
    g.fillStyle(0xc9c2b5).fillRect(0, 0, WORLD.width, WORLD.height)
    g.fillStyle(C.wall).fillRoundedRect(24, 52, 1052, 610, 16)
    g.fillStyle(C.ink).fillRoundedRect(34, 62, 1032, 590, 12)
    g.fillStyle(C.floor).fillRoundedRect(42, 70, 1016, 574, 8)
    g.lineStyle(1, 0xded8ca, 0.75)
    for (let x = 62; x < 1050; x += 48) g.lineBetween(x, 74, x, 640)
    for (let y = 86; y < 640; y += 48) g.lineBetween(44, y, 1056, y)
    g.lineStyle(2, 0xc8c0b1, 1).strokeRoundedRect(58, 86, 984, 540, 4)

    // Cable runs and floor markings give the room an engineered, inhabited rhythm.
    g.lineStyle(8, C.ink, 0.16).lineBetween(160, 274, 160, 596)
    g.lineBetween(160, 596, 790, 596)
    g.lineStyle(3, C.orange, 0.75).lineBetween(160, 274, 160, 596)
    g.lineBetween(160, 596, 790, 596)
    g.fillStyle(C.yellow, 0.45)
    for (let x = 932; x < 1000; x += 18) {
      const stripe = this.add.triangle(x, 606, 0, 0, 9, 0, 0, 22, C.yellow, 0.45).setDepth(1)
      stripe.setRotation(0)
    }

    this.add.text(64, 98, 'SUBLEVEL 07  /  MAINTENANCE MEMORY', { fontFamily: 'Arial', fontSize: '12px', color: '#827b70', fontStyle: 'bold', letterSpacing: 2 })
    this.add.text(68, 604, 'CAUTION, AUTONOMOUS SYSTEMS', { fontFamily: 'Arial', fontSize: '11px', color: '#8a8173', fontStyle: 'bold', letterSpacing: 1 })

    // Wall ribs.
    g.fillStyle(C.pale, 0.7)
    for (let x = 96; x <= 1000; x += 112) g.fillRoundedRect(x, 62, 56, 10, 3)
  }

  private drawObjects() {
    this.drawTrainer()
    this.drawPanel()
    this.drawTerminal()
    this.drawNote()
    this.drawScrewdriver()
    this.drawCrate()
    this.drawWorkbench()
    this.drawDoor()
    this.drawServerRack()
    this.drawVent()

    objects.forEach(o => {
      const color = o.id === 'door' ? '#9b6047' : '#6f6a61'
      this.add.text(o.x, o.y + (o.id === 'door' ? 92 : 65), o.label, {
        fontFamily: 'Arial', fontSize: '10px', color, fontStyle: 'bold', letterSpacing: 1,
      }).setOrigin(0.5).setDepth(4)
    })
  }

  private drawTrainer() {
    const g = this.add.graphics().setDepth(2)
    g.fillStyle(C.ink, 0.13).fillRoundedRect(358, 322, 124, 70, 11)
    g.fillStyle(C.pale).fillRoundedRect(350, 314, 124, 70, 11)
    g.lineStyle(3, C.ink, 0.7).strokeRoundedRect(350, 314, 124, 70, 11)
    g.fillStyle(C.yellow).fillRoundedRect(360, 322, 104, 22, 5)
    g.fillStyle(C.ink, 0.8).fillRoundedRect(360, 350, 40, 26, 4)
    g.fillStyle(C.green).fillCircle(418, 362, 5).fillStyle(C.orange).fillCircle(436, 362, 5).fillStyle(C.blue).fillCircle(454, 362, 5)
    this.add.text(412, 333, 'LEARN HERE', { fontFamily: 'Arial', fontSize: '11px', color: '#282724', fontStyle: 'bold' }).setOrigin(0.5).setDepth(3)
    const glow = this.add.circle(412, 349, 70, C.yellow, 0.16).setDepth(1)
    this.tweens.add({ targets: glow, alpha: 0.04, scale: 1.12, duration: 1100, yoyo: true, repeat: -1, ease: 'Sine.InOut' })
  }

  private drawPanel() {
    const g = this.add.graphics().setDepth(2)
    g.fillStyle(C.ink, 0.16).fillRoundedRect(110, 151, 104, 126, 10)
    g.fillStyle(C.pale).fillRoundedRect(104, 143, 104, 126, 10)
    g.lineStyle(3, C.ink, 0.7).strokeRoundedRect(104, 143, 104, 126, 10)
    g.fillStyle(C.yellow).fillRoundedRect(114, 154, 84, 28, 5)
    g.fillStyle(C.ink).fillCircle(122, 198, 4).fillCircle(190, 198, 4).fillCircle(122, 250, 4).fillCircle(190, 250, 4)
    g.lineStyle(4, C.ink, 0.55).lineBetween(130, 205, 182, 205).lineBetween(130, 221, 182, 221).lineBetween(130, 237, 166, 237)
    this.add.text(156, 168, 'PWR / 05', { fontFamily: 'Arial', fontSize: '11px', color: '#282724', fontStyle: 'bold' }).setOrigin(0.5).setDepth(3)
  }

  private drawTerminal() {
    const g = this.add.graphics().setDepth(2)
    g.fillStyle(C.ink, 0.14).fillRoundedRect(826, 150, 134, 105, 12)
    g.fillStyle(C.pale).fillRoundedRect(818, 142, 134, 105, 12)
    g.lineStyle(3, C.ink, 0.7).strokeRoundedRect(818, 142, 134, 105, 12)
    g.fillStyle(C.ink).fillRoundedRect(830, 154, 110, 64, 7)
    g.fillStyle(C.orange).fillRoundedRect(846, 227, 78, 6, 3)
    g.fillStyle(C.ink, 0.35).fillRoundedRect(858, 247, 54, 22, 5)
    g.fillStyle(C.pale).fillRoundedRect(824, 267, 122, 18, 6)
    g.lineStyle(2, C.ink, 0.5).strokeRoundedRect(824, 267, 122, 18, 6)
    this.terminalGlow = this.add.graphics().setDepth(3)
    this.add.text(885, 186, '', { fontFamily: 'monospace', fontSize: '12px', color: '#d8efff' }).setName('terminal-text')
  }

  private drawNote() {
    const g = this.add.graphics().setDepth(2)
    g.fillStyle(C.ink, 0.12).fillRoundedRect(438, 138, 66, 58, 4)
    g.fillStyle(0xffdf78).fillRoundedRect(434, 134, 66, 58, 4)
    g.lineStyle(2, C.orange, 0.5).lineBetween(444, 151, 490, 151).lineBetween(444, 163, 482, 163).lineBetween(444, 175, 472, 175)
  }

  private drawScrewdriver() {
    const c = this.add.container(342, 522).setDepth(3)
    const g = this.add.graphics()
    g.fillStyle(C.ink, 0.12).fillEllipse(2, 9, 72, 18)
    g.lineStyle(7, C.pale, 1).lineBetween(-22, 0, 24, 0)
    g.lineStyle(3, C.ink, 0.7).lineBetween(22, 0, 32, 0)
    g.fillStyle(C.orange).fillRoundedRect(-38, -8, 28, 16, 6)
    g.lineStyle(2, C.ink, 0.7).strokeRoundedRect(-38, -8, 28, 16, 6)
    c.add(g)
    this.screwdriverIcon = c
    this.tweens.add({ targets: c, y: 518, duration: 1400, yoyo: true, repeat: -1, ease: 'Sine.InOut' })
  }

  private drawCrate() {
    const g = this.add.graphics().setDepth(2)
    g.fillStyle(C.ink, 0.14).fillRoundedRect(475, 522, 110, 68, 9)
    g.fillStyle(C.yellow).fillRoundedRect(468, 514, 110, 68, 9)
    g.lineStyle(3, C.ink, 0.75).strokeRoundedRect(468, 514, 110, 68, 9)
    g.fillStyle(C.ink).fillRoundedRect(508, 537, 30, 22, 4)
    g.fillStyle(C.blue).fillRoundedRect(514, 542, 18, 11, 3)
    g.lineStyle(3, C.orange, 0.9).lineBetween(476, 531, 498, 531).lineBetween(548, 531, 570, 531)
  }

  private drawWorkbench() {
    const g = this.add.graphics().setDepth(2)
    g.fillStyle(C.ink, 0.13).fillRoundedRect(706, 424, 184, 102, 12)
    g.fillStyle(C.pale).fillRoundedRect(698, 416, 184, 102, 12)
    g.lineStyle(3, C.ink, 0.7).strokeRoundedRect(698, 416, 184, 102, 12)
    g.fillStyle(C.orange).fillRoundedRect(698, 473, 184, 12, 2)
    g.fillStyle(C.ink, 0.28).fillRoundedRect(716, 502, 14, 38, 4).fillRoundedRect(850, 502, 14, 38, 4)
    // Board, LED and loose components on the bench.
    g.fillStyle(0x558b79).fillRoundedRect(724, 430, 62, 34, 4)
    g.fillStyle(C.yellow).fillCircle(810, 444, 11)
    g.fillStyle(C.blue).fillRoundedRect(802, 436, 16, 15, 5)
    g.lineStyle(2, C.ink, 0.6).lineBetween(834, 450, 858, 435).lineBetween(834, 456, 862, 456)
  }

  private drawDoor() {
    const g = this.add.graphics().setDepth(2)
    g.fillStyle(C.ink).fillRoundedRect(992, 254, 74, 196, 8)
    g.fillStyle(C.pale).fillRoundedRect(1000, 264, 58, 176, 5)
    g.lineStyle(3, C.ink, 0.4).lineBetween(1008, 350, 1050, 350)
    g.fillStyle(C.yellow).fillRoundedRect(1008, 276, 42, 28, 4)
    this.add.text(1029, 290, 'E-07', { fontFamily: 'Arial', fontSize: '12px', color: '#242424', fontStyle: 'bold' }).setOrigin(0.5).setDepth(3)
    this.doorGlow = this.add.graphics().setDepth(3)
  }

  private drawServerRack() {
    const g = this.add.graphics().setDepth(2)
    g.fillStyle(C.ink, 0.13).fillRoundedRect(606, 127, 118, 155, 10)
    g.fillStyle(C.pale).fillRoundedRect(598, 119, 118, 155, 10)
    g.lineStyle(3, C.ink, 0.65).strokeRoundedRect(598, 119, 118, 155, 10)
    for (let y = 132; y < 254; y += 30) {
      g.fillStyle(C.ink, 0.82).fillRoundedRect(610, y, 94, 20, 3)
      g.fillStyle(y === 192 ? C.orange : C.blue).fillCircle(690, y + 10, 3)
      g.fillStyle(C.pale, 0.5).fillRect(620, y + 8, 44, 3)
    }
    this.add.text(657, 292, 'MEMORY CACHE', { fontFamily: 'Arial', fontSize: '10px', color: '#6f6a61', fontStyle: 'bold', letterSpacing: 1 }).setOrigin(0.5)
  }

  private drawVent() {
    const g = this.add.graphics().setDepth(1)
    g.fillStyle(C.pale, 0.75).fillRoundedRect(330, 104, 68, 42, 6)
    g.lineStyle(2, C.ink, 0.45).strokeRoundedRect(330, 104, 68, 42, 6)
    for (let y = 114; y < 140; y += 8) g.lineBetween(340, y, 388, y)
  }

  private createPlayer() {
    const texture = this.add.graphics()
    texture.fillStyle(C.ink, 0.95).fillRoundedRect(8, 18, 40, 38, 12)
    texture.fillStyle(C.yellow).fillRoundedRect(5, 3, 46, 40, 12)
    texture.lineStyle(3, C.ink, 0.8).strokeRoundedRect(5, 3, 46, 40, 12)
    texture.fillStyle(C.orange).fillRoundedRect(12, 9, 32, 6, 3)
    texture.fillStyle(C.blue).fillRoundedRect(11, 18, 34, 20, 8)
    texture.fillStyle(0xc8edff).fillCircle(22, 28, 2.5).fillCircle(35, 28, 2.5)
    texture.fillStyle(C.ink).fillRoundedRect(10, 50, 12, 9, 3).fillRoundedRect(34, 50, 12, 9, 3)
    texture.generateTexture('mara-player', 56, 64)
    texture.destroy()
    this.shadow = this.add.ellipse(284, 402, 46, 18, C.ink, 0.16).setDepth(5)
    this.player = this.physics.add.sprite(284, 388, 'mara-player').setDepth(6).setName('player-probe')
    this.player.setBodySize(32, 24).setOffset(12, 36)
    this.player.setCollideWorldBounds(true)
  }

  private createCollision() {
    const walls = this.physics.add.staticGroup()
    const block = (x: number, y: number, w: number, h: number) => {
      const zone = this.add.zone(x, y, w, h)
      this.physics.add.existing(zone, true)
      walls.add(zone)
    }
    block(550, 65, 1100, 20); block(550, 647, 1100, 20)
    block(34, 350, 20, 700); block(1066, 350, 20, 700)
    block(412, 349, 124, 70); block(156, 188, 104, 76); block(885, 195, 136, 104)
    block(657, 180, 124, 150); block(790, 456, 188, 96)
    block(523, 548, 112, 66); block(1028, 350, 64, 190)
    this.physics.add.collider(this.player, walls)
  }

  private createAtmosphere() {
    for (let i = 0; i < 9; i++) {
      const x = 100 + ((i * 137) % 850)
      const y = 110 + ((i * 83) % 430)
      const mote = this.add.circle(x, y, 1.5 + (i % 2), C.yellow, 0.24).setDepth(1)
      this.tweens.add({ targets: mote, y: y - 18, alpha: 0.06, duration: 2600 + i * 230, yoyo: true, repeat: -1, ease: 'Sine.InOut' })
    }
  }

  private syncState(state: MissionState) {
    const f = state.flags
    this.screwdriverIcon.setVisible(!f.screwdriver)
    this.terminalGlow.clear()
    if (f.powerRestored) {
      this.terminalGlow.fillStyle(C.blue).fillRoundedRect(835, 159, 100, 54, 5)
      this.terminalGlow.fillStyle(0xbfe8ff).fillRect(846, 170, 58, 4).fillRect(846, 182, 78, 4).fillRect(846, 194, 43, 4)
    } else {
      this.terminalGlow.fillStyle(C.ink, 0.7).fillCircle(925, 233, 3)
    }
    this.doorGlow.clear()
    this.doorGlow.fillStyle(f.doorReady ? C.green : C.red).fillRoundedRect(1014, 316, 30, 8, 3)
    if (f.doorReady) this.doorGlow.fillStyle(C.green, 0.16).fillCircle(1029, 320, 28)

    if ((this.lastMode === 'title' || this.lastMode === 'victory') && state.mode === 'playing') {
      this.player.setPosition(284, 388)
      this.player.setVelocity(0, 0)
    }
    if (state.inventory.length > this.lastInventory) this.audio.sfx('pickup')
    if (f.powerRestored && !this.lastPower) this.audio.sfx('win')
    if (f.doorReady && !this.lastDoor) this.audio.sfx('win')
    if (state.mode === 'playing' && this.lastMode === 'title') this.audio.startMusic()
    if (state.mode === 'victory' && this.lastMode !== 'victory') this.audio.sfx('win')
    this.lastMode = state.mode
    this.lastInventory = state.inventory.length
    this.lastPower = f.powerRestored
    this.lastDoor = f.doorReady
  }

  update(_time: number, delta: number) {
    if (!this.player) return
    const state = this.store.getSnapshot()
    const canMove = state.mode === 'playing' && !state.modal && !state.dialogue
    let vx = 0, vy = 0
    if (canMove) {
      if (this.keys.A.isDown || this.keys.LEFT.isDown) vx -= 1
      if (this.keys.D.isDown || this.keys.RIGHT.isDown) vx += 1
      if (this.keys.W.isDown || this.keys.UP.isDown) vy -= 1
      if (this.keys.S.isDown || this.keys.DOWN.isDown) vy += 1
    }
    const length = Math.hypot(vx, vy) || 1
    const speed = 210
    this.player.setVelocity((vx / length) * speed, (vy / length) * speed)
    this.shadow.setPosition(this.player.x, this.player.y + 22)
    this.player.setFlipX(vx < 0)

    this.nearest = null
    let best = Infinity
    if (canMove) {
      for (const object of objects) {
        if (object.id === 'screwdriver' && state.flags.screwdriver) continue
        const distance = Phaser.Math.Distance.Between(this.player.x, this.player.y, object.x, object.y)
        if (distance < object.range && distance < best) { best = distance; this.nearest = object }
      }
    }
    this.highlight.clear()
    if (this.nearest) {
      this.highlight.lineStyle(3, C.orange, 0.8).strokeCircle(this.nearest.x, this.nearest.y, 43 + Math.sin(this.time.now / 220) * 3)
      this.prompt.setText(`[ E ]  ${this.nearest.id === 'screwdriver' ? 'TAKE' : 'INTERACT'}  ${this.nearest.label}`)
      this.promptBg.setVisible(true); this.prompt.setVisible(true)
      const width = Math.min(480, this.prompt.width + 46)
      this.promptBg.setSize(width, 42)
    } else {
      this.promptBg.setVisible(false); this.prompt.setVisible(false)
    }
    // Bouncing arrow over the next place the player should go.
    this.arrow.clear()
    const stop = nextStop(state)
    const target = objects.find(o => o.id === stop.id)
    if (target && state.mode === 'playing' && !state.modal && !state.dialogue && target !== this.nearest) {
      const bob = Math.sin(this.time.now / 260) * 7
      const ay = target.y - 66 + bob
      this.arrow.fillStyle(C.orange, 0.95).fillTriangle(target.x - 15, ay - 18, target.x + 15, ay - 18, target.x, ay + 6)
      this.arrow.lineStyle(3, C.ink, 0.85).strokeTriangle(target.x - 15, ay - 18, target.x + 15, ay - 18, target.x, ay + 6)
    }
    if (state.mode === 'playing') this.store.addElapsed(delta / 1000)
    window.__GAME_READY__ = true
  }
}
