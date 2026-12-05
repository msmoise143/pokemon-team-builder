import { useCallback, useState } from 'react';

// State for one page's FeedbackSnackbar.
//   const [feedback, showFeedback] = useFeedback();
//   showFeedback('Charizard added to your team (3/6)');
//   <FeedbackSnackbar {...feedback} />
export function useFeedback() {
  // `id` changes with every message, so a second message replaces the first one and
  // gets its own 3 seconds, even when the text is the same.
  const [state, setState] = useState({ open: false, message: '', id: 0 });

  const showFeedback = useCallback((message) => {
    setState((previous) => ({ open: true, message, id: previous.id + 1 }));
  }, []);

  // Only `open` changes on close: the text stays while the snackbar slides away.
  const onClose = useCallback(() => {
    setState((previous) => ({ ...previous, open: false }));
  }, []);

  return [{ ...state, onClose }, showFeedback];
}
