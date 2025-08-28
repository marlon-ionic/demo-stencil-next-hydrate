import { p as proxyCustomElement, H, h, a as Host } from './p-sS1NM1-z.js';

const myCounterCss = ":host{display:block}button{border-radius:8px;border:1px solid transparent;padding:0.6em 1.2em;font-size:1em;font-weight:500;font-family:inherit;background-color:var(--my-theme-color, #153078);color:var(--my-theme-color-contrast, #fff);cursor:pointer;transition:border-color, background-color 0.25s}button:hover{background-color:var(--my-theme-color-shadow);border-color:var(--my-theme-color-tint)}button:focus,button:focus-visible{outline:4px auto -webkit-focus-ring-color}";

const MyCounter$1 = /*@__PURE__*/ proxyCustomElement(class MyCounter extends H {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
    }
    /**
     * What the counter should start at
     */
    startCount = 0;
    /**
     * The current count
     */
    count;
    componentWillLoad() {
        this.count = this.startCount;
    }
    onStartCountChange(newValue) {
        this.count = newValue;
    }
    render() {
        return (h(Host, { key: '8a30b17e0b3360938f0f911a7f3c1af7e3b0388b' }, h("button", { key: 'e4e5e14a6a4df88d96cfe9ac0c1f727e7bd95672', onClick: () => this.count++ }, "count ", h("span", { key: '7c6868227c1a6306b093c4c976b6f74ebcbbce8b' }, this.count))));
    }
    static get watchers() { return {
        "startCount": ["onStartCountChange"]
    }; }
    static get style() { return myCounterCss; }
}, [257, "my-counter", {
        "startCount": [2, "start-count"],
        "count": [32]
    }, undefined, {
        "startCount": ["onStartCountChange"]
    }]);
function defineCustomElement$1() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["my-counter"];
    components.forEach(tagName => { switch (tagName) {
        case "my-counter":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, MyCounter$1);
            }
            break;
    } });
}
defineCustomElement$1();

const MyCounter = MyCounter$1;
const defineCustomElement = defineCustomElement$1;

export { MyCounter, defineCustomElement };
//# sourceMappingURL=my-counter.js.map

//# sourceMappingURL=my-counter.js.map