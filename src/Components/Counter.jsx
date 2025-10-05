import React, { Component } from "react";

class Counter extends Component {
  state = {
    count: 0,
    buttonStyle: "bg-warning"
  };
  render() {
    return (
      <div>
        <span className={this.getBadgeClass()}>Count {this.formatCount()}</span>
        <button className="btn btn-secondary btn-sm rounded-pill" onClick={() => this.handleClick()}>Increment</button>
      </div>
    );
  }

  getBadgeClass() {
    return `badge ${this.state.count === 0 ? 'bg-warning' : 'bg-primary'} rounded-pill m-2`;
  }

  formatCount() {
    const { count } = this.state;
    return this.state.count === 0 ? "Zero" : count;
  }

  handleClick(){
    const clickCount = this.state.count;
    this.setState({ count: clickCount + 1 });
  }
}

export default Counter;
