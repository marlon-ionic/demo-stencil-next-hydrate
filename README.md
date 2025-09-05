# demo-stencil-next-hydrate

This demo app shows a simple example of using the Stencil Hydrate module with Stencil Web Components without using any other dependencies.

Demo showing how to:
- Build a Stencil component library
- Consume it from a Next.js app via the [Hydrate output target](https://stenciljs.com/docs/hydrate-app)
- Perform server side rendering (hydrate)

## Project Layout

`demos/next`: Next 15-based project that consumes the Stencil React wrapper (as a control)
`demos/next-hydrate`: Next 15-based project that consumes the Stencil web componets directly

`packages/core`: Stencil project
`packages/react`: React Component library (consumed by the `demos/next` project)

## Project Setup

```bash
pnpm install
```

```bash
pnpm start:next:hydrate
```

## Next Dynamic load Demo

```bash
pnpm start:next
```

To use this demo run the above command. The demo page shows the two custom components `my-component` and `my-counter`. To view the examples:
- http://localhost:3000/my-component
- http://localhost:3000/my-counter



## Notes

- This implementation relies on usage of the [`dangerouslySetInnerHTML`](https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html) attribute to set the HTML rendered from the Stencil Hydrate [`renderToString`](https://stenciljs.com/docs/hydrate-app#rendertostring) method. This requires that a container element, like a `div` or `span` be applied.
- The custom `my-element` component's properties are explicity defined, but there are better ways to handle this.