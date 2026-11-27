import { fragment, vertex } from './shader.ts'

/**
 * What the sheet is drawn in: read from the theme's tokens.
 */
export interface PaperInk {
  readonly ground: readonly [number, number, number]
  readonly line: readonly [number, number, number, number]
  readonly wash: readonly [number, number, number, number]
  readonly light: number
}

export interface PaperFrame {
  readonly width: number
  readonly height: number
  readonly scale: number
  readonly scroll: number
  readonly drift: number
  readonly ink: PaperInk
}

const uniformNames = [
  'size',
  'scale',
  'scroll',
  'ground',
  'line',
  'wash',
  'light',
  'drift',
] as const

type UniformName = (typeof uniformNames)[number]

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) throw new Error('paper: no shader')
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'paper: compile failed')
  }
  return shader
}

function link(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertex))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? 'paper: link failed')
  }
  return program
}

/**
 * A sheet of laid paper on a canvas. It draws only when asked: the page
 * scrolling, the window resizing, the theme changing, a page turning.
 * Nothing in it moves on its own.
 */
export class Paper {
  readonly #gl: WebGL2RenderingContext
  readonly #canvas: HTMLCanvasElement
  readonly #uniforms: Record<UniformName, WebGLUniformLocation | null>

  constructor(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    })
    if (!gl) throw new Error('paper: no WebGL2')
    this.#gl = gl
    this.#canvas = canvas

    const program = link(gl)
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    )
    const corner = gl.getAttribLocation(program, 'corner')
    gl.enableVertexAttribArray(corner)
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)

    this.#uniforms = Object.fromEntries(
      uniformNames.map((name) => [
        name,
        gl.getUniformLocation(program, name),
      ]),
    ) as Record<UniformName, WebGLUniformLocation | null>
  }

  draw(frame: PaperFrame) {
    const gl = this.#gl
    const u = this.#uniforms
    const width = Math.round(frame.width * frame.scale)
    const height = Math.round(frame.height * frame.scale)
    if (this.#canvas.width !== width || this.#canvas.height !== height) {
      this.#canvas.width = width
      this.#canvas.height = height
    }
    gl.viewport(0, 0, width, height)
    gl.uniform2f(u.size, frame.width, frame.height)
    gl.uniform1f(u.scale, frame.scale)
    gl.uniform1f(u.scroll, frame.scroll)
    gl.uniform3f(u.ground, ...frame.ink.ground)
    gl.uniform4f(u.line, ...frame.ink.line)
    gl.uniform4f(u.wash, ...frame.ink.wash)
    gl.uniform1f(u.light, frame.ink.light)
    gl.uniform1f(u.drift, frame.drift)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  dispose() {
    this.#gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}

function rgb(hex: string): [number, number, number] {
  const value = Number.parseInt(hex.trim().replace('#', ''), 16)
  return [
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  ]
}

/**
 * Reads the sheet's inks from the theme tokens on `element`.
 */
export function readInk(element: Element): PaperInk {
  const style = getComputedStyle(element)
  const token = (name: string) => style.getPropertyValue(name)
  return {
    ground: rgb(token('--ground')),
    line: [...rgb(token('--ink-faint')), Number(token('--paper-line'))],
    wash: [...rgb(token('--halo-muted')), Number(token('--paper-wash'))],
    light: Number(token('--paper-light')),
  }
}
