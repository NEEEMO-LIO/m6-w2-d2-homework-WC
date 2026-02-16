import React from "react";
import { connect } from "react-redux";

class Counter extends React.Component {
  increment = () => {
    this.props.dispatch({ type: "INCREMENT" });
  };

  decrement = () => {
    this.props.dispatch({ type: "DECREMENT" });
  };

  reset = () => {
    this.props.dispatch({ type: "RESET" });
  };

  render() {
    return (
      <div className="card shadow p-4">
        <h2 className="mb-4">Counter</h2>

        <div className="d-flex justify-content-center align-items-center gap-3">
          <button
            className="btn btn-danger"
            onClick={this.decrement}
          >
            -
          </button>

          <h3>{this.props.count}</h3>

          <button
            className="btn btn-success"
            onClick={this.increment}
          >
            +
          </button>

          <button
            className="btn btn-secondary"
            onClick={this.reset}
          >
            reset
          </button>
        </div>
      </div>
    );
  }
}

// mapStateToProps
function mapStateToProps(state) {
  return {
    count: state.count,
  };
}

// connect
export default connect(mapStateToProps)(Counter);
