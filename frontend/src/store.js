import { configureStore, createSlice } from '@reduxjs/toolkit';

const crmSlice = createSlice({
  name: 'crm',
  initialState: {
    messages: [{ sender: 'ai', text: 'Hello! Log interaction details here (e.g., "Met Dr. Smith, discussed Product X efficacy...") or ask for help.' }]
  },
  reducers: {
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    }
  }
});

export const { addMessage } = crmSlice.actions;

export const store = configureStore({
  reducer: {
    crm: crmSlice.reducer
  }
});