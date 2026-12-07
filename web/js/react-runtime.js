export const React = globalThis.React;

if (!React) {
  throw new Error("React no se cargó. Revisa la conexión al CDN de React.");
}

export const h = React.createElement.bind(React);
export const Fragment = React.Fragment;
