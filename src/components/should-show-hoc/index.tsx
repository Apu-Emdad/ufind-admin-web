import React from 'react';

export function ShouldShowHOC(WrappedComponent: React.ComponentType, key: string, menu: any = {}): JSX.Element | null {
  if (!menu || !menu[key] || menu[key] === false) return null;
  return (<WrappedComponent />) as JSX.Element;
}
