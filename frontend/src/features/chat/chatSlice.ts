import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
}

interface ChatState {
    messages: Message[];
    isLoading: boolean;
    error: string | null;
}

const initialState: ChatState = {
    messages: [{
        id: 'welcome',
        role: 'assistant',
        content: 'Log interaction details here (e.g., "Met Dr. Smith, discussed Product X efficacy, positive sentiment, shared brochure") or ask for help.',
        timestamp: new Date().toISOString(),
    }],
    isLoading: false,
    error: null,
};

const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        addMessage: (state, action: PayloadAction<Message>) => {
            state.messages.push(action.payload);
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
    },
});

export const { addMessage, setLoading, setError } = chatSlice.actions;
export default chatSlice.reducer;
