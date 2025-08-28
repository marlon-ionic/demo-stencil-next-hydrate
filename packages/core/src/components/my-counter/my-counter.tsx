import { Component, Prop, h, State, Host, Watch } from '@stencil/core';

@Component({
  tag: 'my-counter',
  styleUrl: 'my-counter.css',
  shadow: true,
})
export class MyCounter {
  /**
   * What the counter should start at
   */
  @Prop() startCount = 0;

  /**
   * The current count
   */
  @State() count: number;

  componentWillLoad() {
    this.count = this.startCount;
  }

  @Watch('startCount')
  onStartCountChange(newValue: number) {
    this.count = newValue;
  }

  render() {
    return (
      <Host>
        <button onClick={() => this.count++}>
          count <span>{this.count}</span>
        </button>
      </Host>
    );
  }
}
