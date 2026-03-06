import React from 'react';
import './RepetitionExercise.css';

class RepetitionExercise extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  }

  increment() {
    this.setState({ count: this.state.count + 1 });
  }

  reset() {
    this.setState({ count: 0 });
  }

  render() {
    return (
      <div className="exercise-container rep-container">
        <h2 className="exercise-name">{this.props.name}</h2>
        <div className="counter-display">{this.state.count}</div>
        <p className="counter-label">reps</p>
        <div className="button-group">
          <button className="btn btn-primary" onClick={() => this.increment()}>
            + Rep
          </button>
          <button className="btn btn-reset" onClick={() => this.reset()}>
            Reset
          </button>
        </div>
      </div>
    );
  }
}

export default RepetitionExercise;