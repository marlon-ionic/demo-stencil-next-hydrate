import { p as proxyCustomElement, H, h, a as Host } from './p-sS1NM1-z.js';
import { format } from './index.js';

const myComponentCss = ":host{border-radius:0.375rem;background-color:var(--my-theme-color, #153078);font-family:sans-serif;color:var(--my-theme-color-contrast, #fff);overflow:hidden;display:flex;flex:0 0 auto;flex-flow:column nowrap;gap:0.25rem;padding:0.25rem 0}.salutation,.footer{display:flex;justify-content:center;align-items:center;min-height:1.25rem;padding:0 0.5rem}.name-container{align-items:center;background-color:var(--my-theme-color-contrast, #fff);color:var(--my-theme-color, #153078);display:flex;flex-flow:row nowrap;flex:1 0 auto;font-family:cursive;font-size:1.5rem;font-weight:200;gap:0.25rem;justify-content:center;padding:.5rem 2rem}";

const MyComponent$1 = /*@__PURE__*/ proxyCustomElement(class MyComponent extends H {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
    }
    /**
     * The first name
     */
    first;
    /**
     * The middle name
     */
    middle;
    /**
     * The last name
     */
    last;
    getText() {
        return format(this.first, this.middle, this.last);
    }
    render() {
        return h(Host, { key: 'd96b7fef52947ebefb2bce4c7da3c25b87fcea27' }, h("span", { key: 'dc074098b633081f6fc00e989f6df6a57997b949', class: "salutation" }, "Hello, World! I'm"), h("span", { key: 'b5b9fe0eeff9a963690c1615720d07fe96e7c88b', class: "name-container" }, this.getText()), h("span", { key: '2482a48a4763508516e4685b9da7045a5ca695e2', class: "footer" }, "visit me on stenciljs.com"));
    }
    static get style() { return myComponentCss; }
}, [257, "my-component", {
        "first": [1],
        "middle": [1],
        "last": [1]
    }]);
function defineCustomElement$1() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["my-component"];
    components.forEach(tagName => { switch (tagName) {
        case "my-component":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, MyComponent$1);
            }
            break;
    } });
}
defineCustomElement$1();

const MyComponent = MyComponent$1;
const defineCustomElement = defineCustomElement$1;

export { MyComponent, defineCustomElement };
//# sourceMappingURL=my-component.js.map

//# sourceMappingURL=my-component.js.map