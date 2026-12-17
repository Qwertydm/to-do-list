export function tasksReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
        },
      ];

    case 'TOGGLE':
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, completed: !item.completed }
          : item
      );

    case 'REMOVE':
      return state.filter((item) => item.id !== action.payload);

    default:
      return state;
  }
}
