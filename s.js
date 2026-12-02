const canvas = document.getElementById("can")
canvas.width = window.innerWidth
canvas.height = window.innerHeight
const ctx = canvas.getContext("2d")
class Plane {
  constructor(cor) {
    this.rotation = {x: 0, y: 0, z: 0}
    this.position = {x: 0, y: 0, z: 0}
    this.scale    = {x: 1, y: 1, z: 1}
    this.vertices = [
      {x:-0.5,y: 0.5,z: 0.5},
      {x: 0.5,y: 0.5,z: 0.5},
      {x: 0.5,y:-0.5,z: 0.5},
      {x:-0.5,y:-0.5,z: 0.5}
    ]
    this.faces = [
      [0, 1, 3],
      [1, 2, 3]
    ]
    this.transparencia = 1.0
    this.corRGB = cor
  }
  set setHitbox(p) {
    this.hitbox = p
    return this
  }
  return_Obj() {
    return {
      transparencia: this.transparencia,
      vertices:      this.vertices,
      faces:         this.faces,
      colorRGB:      this.corRGB,
      rotate:        this.rotation,
      position:      this.position,
      scale:         this.scale,
      hitbox:        this.hitbox || null, 
      tipo:          "model"
    }
  }
}
class Cube {
  constructor(cor) {
    this.rotation = {x: 0, y: 0, z: 0}
    this.position = {x: 0, y: 0, z: 0}
    this.scale    = {x: 1, y: 1, z: 1}
    this.vertices = [
      {x:-0.5,y: 0.5,z: 0.5},
      {x: 0.5,y: 0.5,z: 0.5},
      {x: 0.5,y:-0.5,z: 0.5},
      {x:-0.5,y:-0.5,z: 0.5},
      {x:-0.5,y: 0.5,z:-0.5},
      {x: 0.5,y: 0.5,z:-0.5},
      {x: 0.5,y:-0.5,z:-0.5},
      {x:-0.5,y:-0.5,z:-0.5}
    ]
    this.faces = [
      [0, 1, 3], [1, 2, 3],
      [1, 5, 2], [5, 6, 2],
      [5, 4, 6], [4, 7, 6],
      [4, 0, 7], [0, 3, 7],
      [4, 5, 0], [5, 1, 0],
      [7, 6, 3], [6, 2, 3]
    ]
    this.transparencia = 1.0
    this.corRGB = cor
  }
  set setHitbox(p) {
    this.hitbox = p
    return this
  }
  return_Obj() {
    return {
      transparencia: this.transparencia,
      vertices:      this.vertices,
      faces:         this.faces,
      colorRGB:      this.corRGB,
      rotate:        this.rotation,
      position:      this.position,
      scale:         this.scale,
      hitbox:        this.hitbox || null, 
      tipo:          "model"
    }
  }
}
class Modelo {
  /**
  * essa classe transforma a partir de referência do arquivo age midelo legivel pra classe "Cena"
  * @param {array} cor - cor em array.
  */
  constructor(cor) {
    this.rotation = {x: 30, y: 0, z: 0}
    this.position = {x: 0, y: -2, z: 5}
    this.scale    = {x: 1, y: 1, z: 1}
    this.vertices = []
    this.faces    = []
    this.transparencia = 1.0
    this.corRGB   = cor
  }
  async carregar(m) {
    try {
      const cont = await fetch(m)
      if (!cont.ok) throw new Error(`Erro HTTP: ${cont.status}`);
      const texto = await cont.text()
      
      for (const linha of texto.split(/\r?\n/)) {
        const partes = linha.trim().split(/\s+/);
        if (partes[0] === 'v') {
          this.vertices.push({
            x: parseFloat(partes[1]),
            y: parseFloat(partes[2]),
            z: parseFloat(partes[3])
          })
        } else if (partes[0] === 'f') {
          const idx = partes.slice(1)
            .map(p => {
              const i = parseInt(p)
              return i < 0 ? this.vertices.length + i : i - 1
          })
          for (let i = 1; i < idx.length - 1; i++) {
            this.faces.push([idx[0], idx[i], idx[i + 1]])
          }
        }
      }
    } catch (erro) {
      console.error("Falha ao carregar o arquivo .obj:", erro);
    }
    return this
  }
  setHitbox(p) {
    this.hitbox = p
    return this
  }
  return_Obj() {
    return {
      transparencia: this.transparencia,
      vertices:      this.vertices,
      faces:         this.faces,
      colorRGB:      this.corRGB,
      rotate:        this.rotation,
      position:      this.position,
      scale:         this.scale,
      hitbox:        this.hitbox || null, 
      tipo:          "model"
    }
  }
}
class Texto {
  constructor(texto) {
    this.position = {x: 0,y: 1,z: 0}
    this.texto = texto
    this.transparencia = 1
  }
  contorno(s, l) {
    this.tamanho = s
    this.contorno = l
    return this
  }
  fonte(f, la) {
    this.largura = la
    this.fonte = f
    return this
  }
  cor(c) {
    this.cor = c
    return this 
  }
  return_Obj() {
    return {
      cor: this.cor,
      fonte: this.fonte,
      position: this.position,
      contorno: this.contorno,
      tamanho: this.tamanho,
      texto: this.texto,
      largura: this.largura,
      transparencia: this.transparencia,
      tipo: "text"
    }
  }
}
class Hitbox {
  constructor() {}
  criarHitbox(vertices) {
    // retorna posição minima e maxima para hitbox (caixa) de um modelo
    const min = {x: Infinity, y: Infinity, z: Infinity}
    const max = {x: -Infinity, y: -Infinity, z: -Infinity}
    for (const v of vertices) {
      min.x = Math.min(min.x, v.x); max.x = Math.max(max.x, v.x)
      min.y = Math.min(min.y, v.y); max.y = Math.max(max.y, v.y)
      min.z = Math.min(min.z, v.z); max.z = Math.max(max.z, v.z)
    }
    return {
      min, max
    }
  }
  bate(pos, raio) {
    for (const o of cena.models) {
      if (!o.hitbox) continue
      const b = o.hitbox, p = o.position
      const cx = Math.max(b.min.x + p.x, Math.min(pos.x, b.max.x + p.x))
      const cy = Math.max(b.min.y + p.y, Math.min(pos.y, b.max.y + p.y))
      const cz = Math.max(b.min.z + p.z, Math.min(pos.z, b.max.z + p.z))
      const dx = pos.x - cx, dy = pos.y - cy, dz = pos.z - cz
      if (dx*dx + dy*dy + dz*dz < raio*raio) return true
    }
    return false
  }
  mover(dx, dz, ce) {
    const raio = 0.3
    const c = ce.camera
    if (!this.bate({x: c.x + dx, y: c.y, z: c.z}, raio)) c.x += dx
    if (!this.bate({x: c.x, y: c.y, z: c.z + dz}, raio)) c.z += dz
  }
}
class Cena {
  constructor(ctx, fov, w, h) {
    this.camera = {x:0,y:0,z:0}
    this.yaw    = 0 //lados 
    this.pitch  = 0 //cima/baixo
    this.movCZ  = false // permissão pasa que a camera possa subir de acordo com o angulo
    this.luz    = [2, 2, 0]
    this.k      = Math.PI/180
    this.ctx    = ctx
    this.fov    = fov
    this.w      = w
    this.h      = h
    this.models = []
  }
  setMovCZ(k) {
    this.movCZ = k
    return this
  }
  rotateZ(p, deg) {
    const r   = deg
    const sin = Math.sin(r)
    const cos = Math.cos(r)
    return {
      x: p.x * cos - p.y * sin,
      y: p.x * sin + p.y * cos,
      z: p.z
    }
  }
  rotateY(p, deg) {
    const r   = deg
    const cos = Math.cos(r)
    const sin = Math.sin(r)
    return {
      x: p.x * cos + p.z * sin,
      y: p.y,
      z: p.x * -sin + p.z * cos
    }
  }
  rotateX(p, deg) {
    const r   = deg
    const cos = Math.cos(r)
    const sin = Math.sin(r)
    return {
      x: p.x,
      y: p.y * cos - p.z * sin,
      z: p.y * sin + p.z * cos
    }
  }
  toView(p) {
    const t = {
      x: p.x - this.camera.x,
      y: p.y - this.camera.y,
      z: p.z - this.camera.z
    }
    return this.rotateX(this.rotateY(t, -this.yaw), -this.pitch)
  }
  format(p) {
    const e = 1 / Math.tan(this.fov / 2)
    const z = Math.max(p.z, 0.01)
    return {
      x:  (e * p.x / z) * (this.h / 2) + this.w / 2,
      y: -(e * p.y / z) * (this.h / 2) + this.h / 2
    }
  }
  clear_Canva() {
    this.ctx.fillStyle = '#000000'
    this.ctx.fillRect(0,0,this.w,this.h)
  }
  magnitude(p) {
    return Math.sqrt(p.x**2 + p.y**2 + p.z**2)
  }
  add_Model(i) {
    if (typeof i !== 'object') {
      throw new Error("erro ao ver o tipo do cubo")
      return
    }
    this.models.push(i)
  }
  main() {
    this.clear_Canva() //resetar tela
    let count = -1
    for (const l of this.models) {
      let facesOrdenadas = []
      // ==> Preparação para renderização das faces
      
      if (l.tipo == "text") {
        const v = this.toView(l.position)
        if (v.z < 0.1) continue
        const k = 3 / this.magnitude({
          x: this.camera.x - l.position.x,
          y: this.camera.y - l.position.y,
          z: this.camera.z - l.position.z
        })
        if (k < 0.3) continue
        const p = this.format(v)
        this.ctx.globalAlpha = l.transparencia
        this.ctx.font = l.largura*k +"px " +l.fonte
        this.ctx.fillStyle = l.cor
        this.ctx.strokeStyle = l.contorno
        this.ctx.lineWidth = l.tamanho
        this.ctx.textAlign = "center"
        this.ctx.textBaseline = "middle"
        this.ctx.fillText(l.texto, p.x, p.y)
        this.ctx.strokeText(l.texto, p.x, p.y)
        this.ctx.globalAlpha = 1
      } else {
        for (const f of l.faces) {
          count++
          // rotação dos vértices
          const __l3D_1 = this.rotateZ(this.rotateY(this.rotateX(l.vertices[f[0]],l.rotate.x), l.rotate.y), l.rotate.z)
          const __l3D_2 = this.rotateZ(this.rotateY(this.rotateX(l.vertices[f[1]],l.rotate.x), l.rotate.y), l.rotate.z)
          const __l3D_3 = this.rotateZ(this.rotateY(this.rotateX(l.vertices[f[2]],l.rotate.x), l.rotate.y), l.rotate.z)
        
          // posição ao mundo 
          const __l3D_1_p = {
            x: __l3D_1.x+l.position.x,
            y: __l3D_1.y+l.position.y,
            z: __l3D_1.z+l.position.z
          }
          const __l3D_2_p = {
            x: __l3D_2.x+l.position.x,
            y: __l3D_2.y+l.position.y,
            z: __l3D_2.z+l.position.z
          }
          const __l3D_3_p = {
            x: __l3D_3.x+l.position.x,
            y: __l3D_3.y+l.position.y,
            z: __l3D_3.z+l.position.z
          }
        
          // retas da face (vetor unitário)
          const a = {
            x: __l3D_2_p.x - __l3D_1_p.x,
            y: __l3D_2_p.y - __l3D_1_p.y,
            z: __l3D_2_p.z - __l3D_1_p.z 
          }
          const b = {
            x: __l3D_3_p.x - __l3D_1_p.x,
            y: __l3D_3_p.y - __l3D_1_p.y,
            z: __l3D_3_p.z - __l3D_1_p.z 
          }
        
          // normal (reta perpendicular)
          const normal = {
            x: a.y * b.z - a.z * b.y,
            y: a.z * b.x - a.x * b.z,
            z: a.x * b.y - a.y * b.x
          }
          const nor = this.magnitude(normal)
          const n = {
            x: normal.x / nor,
            y: normal.y / nor,
            z: normal.z / nor
          }
          const view = {
            x: this.camera.x - __l3D_1_p.x,
            y: this.camera.y - __l3D_1_p.y,
            z: this.camera.z - __l3D_1_p.z 
          }
          const d = n.x * view.x + n.y * view.y + n.z * view.z
          if (d < 0) continue
        
          // media + iluminação (simples)
          const mX = (__l3D_1_p.x+__l3D_2_p.x+__l3D_3_p.x)/3
          const mY = (__l3D_1_p.y+__l3D_2_p.y+__l3D_3_p.y)/3
          const mZ = (__l3D_1_p.z+__l3D_2_p.z+__l3D_3_p.z)/3
        
          const mv = {
            x: mX - this.luz[0],
            y: mY - this.luz[1],
            z: mZ - this.luz[2]
          }
          const unit = v => {
            const m = this.magnitude(v)
            return {
              x: v.x/m,
              y: v.y/m,
              z: v.z/m
            }
          }
          const w = unit(mv)
          const L = unit({x: this.luz[0]-mX, y: this.luz[1]-mY, z: this.luz[2]-mZ})
          const V = unit({x: this.camera.x-mX, y: this.camera.y-mY, z: this.camera.z-mZ})
            
          const nl   = n.x*L.x + n.y*L.y + n.z*L.z
          const diff = Math.max(0, nl)
          
          let spec = 0
          if (nl > 0) {
            const R = {x: 2*nl*n.x - L.x, y: 2*nl*n.y - L.y, z: 2*nl*n.z - L.z}
            spec = Math.max(0, R.x*V.x + R.y*V.y + R.z*V.z) ** 32   // 32 = brilho
          }
  
          // preparar para lançar 
          facesOrdenadas.push({
            face: f,
            z:    this.magnitude(view),
            p1:   __l3D_1_p,
            p2:   __l3D_2_p,
            p3:   __l3D_3_p,
            ilum: 0.2 + 0.8 * diff,
            spec: 0.5*spec
          })
        }
        facesOrdenadas.sort((a,b) => b.z - a.z)
        for (const face of facesOrdenadas) {
          // desenho das faces (vertices)
          const p1 = this.format(this .toView(face.p1));
          const p2 = this.format(this.toView(face.p2));
          const p3 = this.format(this.toView(face.p3));
        
          // desenho com contexto 2d
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.lineTo(p3.x, p3.y);
          this.ctx.closePath();
          const c = l.colorRGB, s = face.spec * 255
          const r = Math.min(255, c[0]*face.ilum + s)
          const g = Math.min(255, c[1]*face.ilum + s)
          const b = Math.min(255, c[2]*face.ilum + s)
          this.ctx.fillStyle = `rgba(${r|0},${g|0},${b|0},${l.transparencia})`
          this.ctx.fill();
        }
      }
    }
  }
}
// entrada de teclado
const keys = {}

// pc
addEventListener('keydown', e => keys[e.key.toLowerCase()] = true)
addEventListener('keyup',   e => keys[e.key.toLowerCase()] = false)

// Mobile
const con = document.getElementById("inputs")
const ativos = new Map()   // pointerId -> tecla

con.addEventListener('pointerdown', (event) => {
  const botao = event.target.closest('button')
  if (!botao) return
  const tecla = botao.textContent.trim().toLowerCase()
  keys[tecla] = true
  ativos.set(event.pointerId, tecla)
})

function soltar(event) {
  const tecla = ativos.get(event.pointerId)
  if (!tecla) return
  keys[tecla] = false
  ativos.delete(event.pointerId)
}
addEventListener('pointerup', soltar)
addEventListener('pointercancel', soltar)

const model = await new Modelo([255, 0, 255])
  .carregar("./utah2.obj")

model.setHitbox(new Hitbox().criarHitbox(model.vertices))
// model.transparencia = 0.6
const texto = new Texto("nome Teste")
  .contorno(1, "#ffffff")
  .fonte("bold Arial", 40)
  .cor("#005567")

const cena  = new Cena(ctx, 90,  canvas.width, canvas.height)
//cena.add_Cube(cubo1.return_Obj())
cena.add_Model(model.return_Obj())
cena.add_Model(texto.return_Obj())
const p = /Win32|MacIntel|Linux x86_64|Win64/i.test(navigator.userAgent);
// fps + renderização
let   lastTime   = 0
let   frameCount = 0
let   fps = 0
const t = `[ram do disp: ${navigator.deviceMemory}GB]`
function main() {
  cena.main()
  cena.models[0].rotate.y += 0.02
  //cena.models[0].rotate.x += 0.02
  //cena.models[0].rotate.z += 0.02
  const now = performance.now()
  frameCount++
  if (now - lastTime >= 1000) {
    fps = Math.round((frameCount*1000)/(now-lastTime))
    lastTime = now
    frameCount = 0
    document.getElementById("fps").innerText = `FPS: ${fps}`
    document.getElementById("ram").innerText = `${t} usando: ${(performance.memory.usedJSHeapSize / 1024 / 1024).toFixed(1)}MB, total: ${(performance.memory.totalJSHeapSize / 1024 / 1024).toFixed(1)}MB, limite: ${(performance.memory.jsHeapSizeLimit / 1024 / 1024).toFixed(1)}MB`
  }
  const vel = 0.03
  const frente  = {
    x: Math.sin(cena.yaw),
    z: Math.cos(cena.yaw)
  }
  const direita = {
    x: Math.cos(cena.yaw),
    z: -Math.sin(cena.yaw)
  }
  if (keys.w) {
    cena.camera.x += frente.x*vel
    cena.camera.z += frente.z*vel
  }
  if (keys.s) {
    cena.camera.x -= frente.x*vel
    cena.camera.z -= frente.z*vel
  }
  if (keys.d) {
    cena.camera.x += direita.x*vel
    cena.camera.z += direita.z*vel
  }
  if (keys.a) {
    cena.camera.x -= direita.x*vel
    cena.camera.z -= direita.z*vel
  }
  if (keys.q) cena.yaw   -= vel
  if (keys.e) cena.yaw   += vel
  if (keys.r) cena.pitch -= vel
  if (keys.f) cena.pitch += vel
  requestAnimationFrame(main)
}
main()