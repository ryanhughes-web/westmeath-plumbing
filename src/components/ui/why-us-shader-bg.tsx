"use client"

import React from "react"
import { WebGLShader } from "@/components/ui/web-gl-shader"

/**
 * WebGL wave shader tuned to the site's blue palette.
 * Produces flowing blue light ribbons on a light #EFF6FF background —
 * same palette as the rest of the site, no dark colours.
 *
 * #EFF6FF bg  →  vec3(0.937, 0.965, 1.000)
 * #1E40AF     →  vec3(0.118, 0.251, 0.686)
 * #3B82F6     →  vec3(0.231, 0.510, 0.965)
 * #F97316 acc →  vec3(0.976, 0.451, 0.086)  (very subtle)
 */
const blueShader = `
  precision highp float;
  uniform vec2  resolution;
  uniform float time;
  uniform float xScale;
  uniform float yScale;
  uniform float distortion;

  void main() {
    vec2 p = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);

    float d = length(p) * distortion;

    // Three slightly offset x-coords create the chromatic ribbon feel
    float x1 = p.x * (1.0 + d * 0.8);
    float x2 = p.x;
    float x3 = p.x * (1.0 - d * 0.6);

    float w1 = 0.018 / abs(p.y + sin((x1 + time) * xScale) * yScale);
    float w2 = 0.018 / abs(p.y + sin((x2 + time) * xScale) * yScale);
    float w3 = 0.018 / abs(p.y + sin((x3 + time) * xScale) * yScale);

    // Site background: #EFF6FF
    vec3 bg     = vec3(0.937, 0.965, 1.000);
    // Primary blue: #1E40AF
    vec3 blue1  = vec3(0.118, 0.251, 0.686);
    // Secondary blue: #3B82F6
    vec3 blue2  = vec3(0.231, 0.510, 0.965);
    // Orange accent (kept very subtle): #F97316
    vec3 orange = vec3(0.976, 0.451, 0.086);

    // Blend wave contributions — keep intensity soft so text stays readable
    float core  = clamp(w2 * 0.80, 0.0, 0.55);
    float fringe = clamp((w1 + w3) * 0.25, 0.0, 0.30);
    float acc   = clamp(w1 * w3 * 0.08, 0.0, 0.08);   // orange only at crossings

    vec3 col = bg;
    col = mix(col, blue2, core);
    col = mix(col, blue1, fringe);
    col = mix(col, orange, acc);

    gl_FragColor = vec4(col, 1.0);
  }
`

export function WhyUsShaderBg() {
  const [show, setShow] = React.useState(false)

  React.useEffect(() => {
    // Skip WebGL on touch/mobile devices — saves battery and avoids GPU strain
    const isTouch = window.matchMedia("(pointer: coarse)").matches
    if (!isTouch) setShow(true)
  }, [])

  if (!show) return null

  return (
    <WebGLShader
      fragmentShader={blueShader}
      xScale={0.9}
      yScale={0.38}
      distortion={0.06}
      className="absolute inset-0 w-full h-full block"
    />
  )
}
