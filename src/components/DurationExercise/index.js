import React from 'react';
import './DurationExercise.css';

class DurationExercise extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      seconds: 0,
      running: false
    };
    this.interval = null;
  }

  start() {
    if (!this.state.running) {
      this.setState({ running: true });
      this.interval = setInterval(() => {
        this.setState({ seconds: this.state.seconds + 1 });
      }, 1000);
    }
  }

  reset() {
    clearInterval(this.interval);
    this.interval = null;
    this.setState({ seconds: 0, running: false });
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  pad(num) {
    return String(num).padStart(2, '0');
  }

  formatTime() {
    const mins = Math.floor(this.state.seconds / 60);
    const secs = this.state.seconds % 60;
    return `${this.pad(mins)}:${this.pad(secs)}`;
  }

  render() {
    return (
      <div className="exercise-container dur-container">
        <h2 className="exercise-name">{this.props.name}</h2>
        <div className="counter-display timer-display">{this.formatTime()}</div>
        <p className="counter-label">elapsed</p>
        <div className="button-group">
          <button
            className="btn btn-start"
            onClick={() => this.start()}
            disabled={this.state.running}
          >
            {this.state.running ? 'Running...' : 'Start'}
          </button>
          <button className="btn btn-reset" onClick={() => this.reset()}>
            Reset
          </button>
        </div>
      </div>
    );
  }
}

export default DurationExercise;