import { createMachine, assign } from 'xstate';

export const themeMachine = createMachine({
  id: 'theme',
  initial: 'light',
  context: {
    theme: 'light'
  },
  states: {
    light: {
      on: {
        TOGGLE: 'dark',
        SET_TERMINAL: 'terminal'
      }
    },
    dark: {
      on: {
        TOGGLE: 'light',
        SET_TERMINAL: 'terminal'
      }
    },
    terminal: {
      on: {
        TOGGLE: 'light',
        SET_LIGHT: 'light',
        SET_DARK: 'dark'
      }
    }
  }
});
