import { createMachine, assign } from 'xstate';

export const commandPaletteMachine = createMachine({
  id: 'commandPalette',
  initial: 'idle',
  context: {
    query: '',
    results: []
  },
  states: {
    idle: {
      on: {
        OPEN: 'open'
      }
    },
    open: {
      on: {
        CLOSE: 'idle',
        TYPE: {
          target: 'navigating',
          actions: assign({
            query: ({ event }) => event.query
          })
        }
      }
    },
    navigating: {
      on: {
        CLOSE: 'idle',
        TYPE: {
          actions: assign({
            query: ({ event }) => event.query
          })
        },
        CLEAR: {
          target: 'open',
          actions: assign({
            query: ''
          })
        }
      }
    }
  }
});
