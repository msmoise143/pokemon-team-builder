import { Component } from 'react';
import ErrorState from '../feedback/ErrorState.jsx';

// Catches an error thrown while showing a page, so only the page area shows an error and the
// header still works. Without it, React removes the whole app and the screen goes blank.
// The usual cause: the page's JavaScript file couldn't be downloaded (App.jsx loads each page
// on demand), e.g. while offline. Retry reloads the app, because React.lazy remembers a failed
// download. Opening another page (a new `pathname`) clears the error.
// An "error boundary" is the one thing React still only offers as a class component.
export default class PageErrorBoundary extends Component {
  state = { error: null, pathname: this.props.pathname };

  // Called when something inside throws while rendering: remember the error.
  static getDerivedStateFromError(error) {
    return { error };
  }

  // A different page was opened: forget the error and try showing it.
  static getDerivedStateFromProps(props, state) {
    return props.pathname === state.pathname ? null : { error: null, pathname: props.pathname };
  }

  render() {
    if (this.state.error) {
      return (
        <ErrorState
          title="Something went wrong"
          titleComponent="h1" // it's all the page area shows
          message="This page couldn't be shown. Check your connection, then try again."
          onRetry={() => window.location.reload()}
        />
      );
    }
    return this.props.children;
  }
}
