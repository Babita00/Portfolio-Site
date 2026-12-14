import { Component, type ReactNode } from 'react';

interface SceneBoundaryProps {
  /** Shown instead of the scene when WebGL is unavailable or the scene fails to load. */
  fallback: ReactNode;
  children: ReactNode;
}

interface SceneBoundaryState {
  hasFailed: boolean;
}

export class SceneBoundary extends Component<SceneBoundaryProps, SceneBoundaryState> {
  state: SceneBoundaryState = { hasFailed: false };

  static getDerivedStateFromError(): SceneBoundaryState {
    return { hasFailed: true };
  }

  render() {
    return this.state.hasFailed ? this.props.fallback : this.props.children;
  }
}
