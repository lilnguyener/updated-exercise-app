import React from 'react';
import RepetitionExercise from './components/RepetitionExercise';
import DurationExercise from './components/DurationExercise';
import RunningExercise from './components/RunningExercise';
import './App.css';

const exercises = [
  { name: 'Push Ups', type: 'repetition' },
  { name: 'Running', type: 'running' },
  { name: 'Planks', type: 'duration' },
  { name: 'Swimming', type: 'duration' },
];

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedExercise: null
    };
  }

  selectExercise(exercise) {
    this.setState({ selectedExercise: exercise });
  }

  goBack() {
    this.setState({ selectedExercise: null });
  }

  render() {
    const { selectedExercise } = this.state;

    if (selectedExercise !== null) {
      let exerciseComponent;

      if (selectedExercise.type === 'repetition') {
        exerciseComponent = <RepetitionExercise name={selectedExercise.name} />;
      } else if (selectedExercise.type === 'running') {
        exerciseComponent = <RunningExercise name={selectedExercise.name} />;
      } else {
        exerciseComponent = <DurationExercise name={selectedExercise.name} />;
      }

      return (
        <div className="app">
          <button className="back-btn" onClick={() => this.goBack()}>
            ← Back
          </button>
          {exerciseComponent}
        </div>
      );
    }

    return (
      <div className="app">
        <h1 className="app-title">Welcome to FitLife!</h1>
        <p className="app-subtitle">Select an exercise:</p>
        <div className="menu">
          {exercises.map((exercise) => (
            <button
              key={exercise.name}
              className="menu-btn"
              onClick={() => this.selectExercise(exercise)}
            >
              {exercise.name}
            </button>
          ))}
        </div>
      </div>
    );
  }
}

export default App;