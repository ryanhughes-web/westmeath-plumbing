"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

interface WebGLShaderProps {
  xScale?: number
  yScale?: number
  distortion?: number
  /** Override fragment shader for custom colour themes */
  fragmentShader?: string
  className?: string
}

const defaultFragmentShader = `
  precision highp float;
  uniform vec2 resolution;
  uniform float time;
  uniform float xScale;
  uniform float yScale;
  uniform float distortion;

  void main() {
    vec2 p = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);
    float d = length(p) * distortion;
    float rx = p.x * (1.0 + d);
    float gx = p.x;
    float bx = p.x * (1.0 - d);
    float r = 0.05 / abs(p.y + sin((rx + time) * xScale) * yScale);
    float g = 0.05 / abs(p.y + sin((gx + time) * xScale) * yScale);
    float b = 0.05 / abs(p.y + sin((bx + time) * xScale) * yScale);
    gl_FragColor = vec4(r, g, b, 1.0);
  }
`

export function WebGLShader({
  xScale = 1.0,
  yScale = 0.5,
  distortion = 0.05,
  fragmentShader = defaultFragmentShader,
  className = "absolute inset-0 w-full h-full block",
}: WebGLShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<{
    scene: THREE.Scene | null
    camera: THREE.OrthographicCamera | null
    renderer: THREE.WebGLRenderer | null
    mesh: THREE.Mesh | null
    uniforms: Record<string, { value: unknown }> | null
    animationId: number | null
  }>({
    scene: null, camera: null, renderer: null,
    mesh: null, uniforms: null, animationId: null,
  })

  useEffect(() => {
    if (!canvasRef.current) return
    const canvas = canvasRef.current
    const { current: refs } = sceneRef

    const vertexShader = `
      attribute vec3 position;
      void main() { gl_Position = vec4(position, 1.0); }
    `

    const initScene = () => {
      // Guard: skip on browsers without WebGL support
      const test = document.createElement("canvas")
      if (!test.getContext("webgl") && !test.getContext("webgl2")) return

      refs.scene    = new THREE.Scene()
      refs.renderer = new THREE.WebGLRenderer({ canvas, alpha: true })
      refs.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      refs.camera   = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, -1)

      refs.uniforms = {
        resolution: { value: [canvas.offsetWidth, canvas.offsetHeight] },
        time:       { value: 0.0 },
        xScale:     { value: xScale },
        yScale:     { value: yScale },
        distortion: { value: distortion },
      }

      const positions = new THREE.BufferAttribute(
        new Float32Array([
          -1, -1, 0,  1, -1, 0, -1, 1, 0,
           1, -1, 0, -1,  1, 0,  1, 1, 0,
        ]), 3
      )
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute("position", positions)

      const material = new THREE.RawShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: refs.uniforms,
        side: THREE.DoubleSide,
      })

      refs.mesh = new THREE.Mesh(geometry, material)
      refs.scene.add(refs.mesh)
      handleResize()
    }

    const animate = () => {
      if (refs.uniforms) refs.uniforms.time.value = (refs.uniforms.time.value as number) + 0.008
      if (refs.renderer && refs.scene && refs.camera)
        refs.renderer.render(refs.scene, refs.camera)
      refs.animationId = requestAnimationFrame(animate)
    }

    const handleResize = () => {
      if (!refs.renderer || !refs.uniforms || !canvas.parentElement) return
      const w = canvas.parentElement.offsetWidth
      const h = canvas.parentElement.offsetHeight
      refs.renderer.setSize(w, h, false)
      refs.uniforms.resolution.value = [w, h]
    }

    initScene()
    animate()
    const ro = new ResizeObserver(handleResize)
    if (canvas.parentElement) ro.observe(canvas.parentElement)

    return () => {
      if (refs.animationId) cancelAnimationFrame(refs.animationId)
      ro.disconnect()
      if (refs.mesh) {
        refs.scene?.remove(refs.mesh)
        refs.mesh.geometry.dispose()
        if (refs.mesh.material instanceof THREE.Material) refs.mesh.material.dispose()
      }
      refs.renderer?.dispose()
    }
  }, [fragmentShader, xScale, yScale, distortion])

  return <canvas ref={canvasRef} className={className} />
}
