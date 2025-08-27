// components/WebComponentRenderer.tsx
import { JSX } from "react";
import { renderToString as renderStencilToString } from '@sencillo/core/hydrate';

interface WebComponentRendererProps {
  /** The HTML tag name of the web component to render */
  tagName: string;
  /** An HTML string to be rendered inside the web component. */
  innerHTML?: string;
  /** All other props will be passed as attributes to the web component */
  [key: string]: any;
}

const WebComponentRenderer = async ({ tagName, innerHTML = '', ...props }: WebComponentRendererProps): Promise<JSX.Element> => {
  // 1. Convert the props object into an HTML attributes string (this part is unchanged)
  const attributes = Object.entries(props)
    .filter(([key, value]) => value !== undefined && value !== null)
    .map(([key, value]) => {
      if (typeof value === 'boolean') {
        return value ? key : '';
      }
      return `${key}="${String(value).replace(/"/g, '&quot;')}"`;
    })
    .filter(Boolean)
    .join(' ');

  // 2. Construct the HTML, now using the `innerHTML` string prop directly
  const componentHtml = `<${tagName} ${attributes}>${innerHTML}</${tagName}>`;

  // 3. Use Stencil's renderToString to generate the hydrated HTML
  const result = await renderStencilToString(componentHtml, {
    fullDocument: false,
  });

  // 4. Render the final, hydrated HTML from Stencil
  if (result.html) {
    return <span dangerouslySetInnerHTML={{ __html: result.html }} />;
  }
  
  // Fallback if rendering fails
  return <div>-- CANNOT RENDER {tagName} --</div>;
}

export default WebComponentRenderer;