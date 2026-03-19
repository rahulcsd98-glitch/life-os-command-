/// <reference types="vite/client" />

declare module '@react-three/fiber' {
  export function Canvas(props: any): JSX.Element;
  export function useFrame(callback: (state: any, delta: number) => void): void;
}

declare module '@react-three/drei' {
  export function OrbitControls(props?: any): JSX.Element;
}

declare namespace JSX {
  interface IntrinsicElements {
    points: any;
    bufferGeometry: any;
    bufferAttribute: any;
    pointsMaterial: any;
    lineSegments: any;
    lineBasicMaterial: any;
    group: any;
    mesh: any;
    ambientLight: any;
    directionalLight: any;
  }
}
