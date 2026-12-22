"use client"

import { Component, type ReactNode } from "react"

interface WebGLGuardProps {
  children: ReactNode
  fallback: ReactNode
}

interface WebGLGuardState {
  hasError: boolean
}

export class WebGLGuard extends Component<WebGLGuardProps, WebGLGuardState> {
  state: WebGLGuardState = { hasError: false }

  static getDerivedStateFromError(): WebGLGuardState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

export function isWebGLSupported(): boolean {
  if (typeof window === "undefined") return false
  try {
    const canvas = document.createElement("canvas")
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    )
  } catch {
    return false
  }
}
