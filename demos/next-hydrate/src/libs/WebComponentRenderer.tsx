// components/WebComponentRenderer.tsx
"use client"; // This is the key change!

import { JSX, ReactNode, useState, useEffect } from "react";
import { renderToString as renderStencilToString } from '@sencillo/core/hydrate';
import { renderToString as renderReactToString } from 'react-dom/server';

interface WebComponentRendererProps {
  tagName: string;
  children?: ReactNode;
  [key: string]: any;
}

const WebComponentRenderer = ({ tagName, children, ...props }: WebComponentRendererProps): JSX.Element => {
  const [hydratedHtml, setHydratedHtml] = useState<string>('');

  useEffect(() => {
    const hydrateComponent = async () => {
      // 1. Convert props to an attributes string
      const attributes = Object.entries(props)
        .filter(([_, value]) => value !== undefined && value !== null)
        .map(([key, value]) => {
          if (typeof value === 'boolean') return value ? key : '';
          return `${key}="${String(value).replace(/"/g, '&quot;')}"`;
        })
        .filter(Boolean)
        .join(' ');
      
      // 2. Render React children to an HTML string (now allowed in a Client Component)
      const childrenHtml = children ? renderReactToString(children) : '';

      // 3. Construct the initial HTML
      const componentHtml = `<${tagName} ${attributes}>${childrenHtml}</${tagName}>`;

      // 4. Call the Stencil renderer
      const result = await renderStencilToString(componentHtml, { fullDocument: false });

      // 5. Update the state with the final HTML
      if (result.html) {
        setHydratedHtml(result.html);
      }
    };

    hydrateComponent();
  }, [tagName, children, props]); // Re-run if props change

  // Render the final HTML once it's available
  // The outer div prevents React hydration errors by ensuring the server and client render the same initial empty shell.
  return <div dangerouslySetInnerHTML={{ __html: hydratedHtml }} />;
};

export default WebComponentRenderer;