import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { createStore } from "redux";
import "bootstrap/dist/css/bootstrap.min.css";

import Counter from "./Counter";


const initialState = {
  count: 0,
};


function reducer(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return {
        count: state.count + 1,
      };

    case "DECREMENT":
      return {
        count: state.count - 1,
      };

    case "RESET":
      return {
        count: 0,
      };

    default:
      return state;
  }
}


const store = createStore(reducer);

const App = () => (
  <Provider store={store}>
    <div className="container mt-5 text-center">
      <Counter />
    </div>
  </Provider>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
