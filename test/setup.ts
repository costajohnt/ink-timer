globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// Suppress the known "not wrapped in act()" warnings from ink-testing-library.
// These are triggered by Ink's internal renderer processing React state updates
// asynchronously, which is outside our control. All user-facing state updates
// in tests are properly wrapped in act() via the advanceTimers helper.
const originalError = console.error;
console.error = (...arguments_: unknown[]) => {
  const message = typeof arguments_[0] === 'string' ? arguments_[0] : '';
  if (message.includes('not wrapped in act')) {
    return;
  }

  originalError.apply(console, arguments_);
};
