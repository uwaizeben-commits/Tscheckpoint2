import React from 'react';
import React, { Component } from 'react';

/**
 * A simple functional component that displays a greeting message.
 * This is a "stateless" or "presentational" component as it doesn't manage its own state.
 *
 * @param {object} props - The props object.
 * @param {string} props.name - The name to be displayed in the greeting.
 * @returns {React.ReactElement} A div element containing the greeting text.
 */
// We use object destructuring in the function signature to directly access the 'name' prop.
const Greeting = ({ name }) => {
  // The component returns a JSX element.
  // JSX looks like HTML but is actually JavaScript that gets compiled.
  return <div>Hello, {name}!</div>;
};

// 'export default' makes this component available for import in other files.
export default Greeting;


CODE 2

/**
 * A stateful class component that displays a count and a button to increment it.
 * This demonstrates basic state management and event handling in a React class component.
 */
class Counter extends Component {
export class Counter extends Component {
  // 'state' is a special property in class components that holds data private to the component.
  // The component will re-render whenever the state is updated.
  state = {
    count: 0 // Initialize the 'count' state property to 0.
  };

  // An arrow function is used for the method to ensure 'this' is correctly bound
  // to the component instance when it's passed as a callback (like in onClick).
  increment = () => {
    // We use this.setState() to update the component's state.
    // React batches state updates for performance.
    // We pass a new object to update the state, ensuring immutability.
    // We use the previous state to calculate the new state to avoid race conditions.
    this.setState(prevState => ({
      count: prevState.count + 1
    }));
  };

  // The render() method is required for class components and returns the JSX to be rendered.
  render() {
    return (
      <div>
        {/* Display the current value of 'count' from the component's state. */}
        <p>Count: {this.state.count}</p>
        {/*
          The onClick event handler is set to our 'increment' method.
          When the button is clicked, the increment method will be called.
        */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// 'export default' makes this component available for import in other files.
export default Counter;
