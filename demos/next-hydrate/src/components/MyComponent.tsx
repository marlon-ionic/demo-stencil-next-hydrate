import { JSX } from "react";
import { renderToString } from '@sencillo/core/hydrate';

interface MyComponentProps {
    first: string;
    last: string;
    middle?: string;
}

const MyComponent = async ({first, last, middle}: MyComponentProps): Promise<JSX.Element> => {
    const componentHtml = `<my-component first="${first}" middle="${middle}" last="${last}"></my-component>`;
    
    // Use Stencil's renderToString to generate the hydrated HTML
  const result = await renderToString(componentHtml, {
    fullDocument: false
    // Options can be passed here if needed
  });

  // The result contains the HTML with shadow DOM, styles, etc.
  // We use dangerouslySetInnerHTML to inject this pre-rendered HTML.
  return <div dangerouslySetInnerHTML={{ __html: result.html || '' }} />;
}

export default MyComponent;