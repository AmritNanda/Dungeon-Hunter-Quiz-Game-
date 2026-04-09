import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorStr: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorStr: error.toString() };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: "red", padding: "20px", background: "#fff", zIndex: 99999, position: "fixed", inset: 0, overflow: "auto" }}>
          <h1>React Render Crash Detected</h1>
          <pre>{this.state.errorStr}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}
