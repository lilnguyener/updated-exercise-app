import React from 'react';
import './RunningExercise.css';

class RunningExercise extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      laps: [],
      running: false,
      elapsedMs: 0,
      lastLapMs: 0
    };
    this.interval = null;
    this.startTime = null;
  }

  start() {
    this.startTime = Date.now();
    this.setState({ running: true, laps: [], elapsedMs: 0, lastLapMs: 0 });
    this.interval = setInterval(() => {
      this.setState({ elapsedMs: Date.now() - this.startTime });
    }, 10);
  }

  recordLap() {
    const { elapsedMs, lastLapMs, laps } = this.state;
    const lapSplit = elapsedMs - lastLapMs;
    this.setState({
      laps: [...laps, { total: elapsedMs, split: lapSplit }],
      lastLapMs: elapsedMs
    });
  }

  stop() {
    clearInterval(this.interval);
    this.interval = null;
    this.setState({ running: false });
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  formatTime(ms) {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  }

  render() {
    const { laps, running, elapsedMs } = this.state;

    return (
      <div className="exercise-container run-container">
        <h2 className="exercise-name">{this.props.name}</h2>

        <div className="counter-display timer-display">
          {this.formatTime(elapsedMs)}
        </div>
        <p className="counter-label">elapsed</p>

        <div className="button-group">
          {!running ? (
            <button className="btn btn-start" onClick={() => this.start()}>
              Start Run
            </button>
          ) : (
            <>
              <button className="btn btn-primary" onClick={() => this.recordLap()}>
                Record Lap
              </button>
              <button className="btn btn-reset" onClick={() => this.stop()}>
                Stop
              </button>
            </>
          )}
        </div>

        {laps.length > 0 && (
          <div className="laps-list">
            <h3 className="counter-label" style={{ marginTop: '32px' }}>Laps</h3>
            <ul>
              {laps.map((lap, index) => (
                <li key={index} className="lap-item">
                  <span>Lap {index + 1}</span>
                  <span className="lap-split">{this.formatTime(lap.split)}</span>
                  <span className="lap-total">{this.formatTime(lap.total)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }
}

export default RunningExercise;