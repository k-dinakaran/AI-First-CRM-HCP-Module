import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface InteractionState {
    hcpName: string;
    interactionType: string;
    date: string;
    time: string;
    address: string;
    attendees: string;
    topics: string;
    materialsShared: string[];
    samplesDistributed: string[];
    sentiment: 'positive' | 'neutral' | 'negative' | null;
    outcomes: string;
    followUpActions: string;
    aiSuggestedFollowUps: string[];
}

const initialState: InteractionState = {
    hcpName: '',
    interactionType: 'Meeting',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().substring(0, 5),
    address: '',
    attendees: '',
    topics: '',
    materialsShared: [],
    samplesDistributed: [],
    sentiment: null,
    outcomes: '',
    followUpActions: '',
    aiSuggestedFollowUps: [],
};

const interactionSlice = createSlice({
    name: 'interaction',
    initialState,
    reducers: {
        setInteractionData: (state, action: PayloadAction<Partial<InteractionState>>) => {
            // We only update fields that are present in the payload
            return { ...state, ...action.payload };
        },
        resetInteraction: () => initialState,
    },
});

export const { setInteractionData, resetInteraction } = interactionSlice.actions;
export default interactionSlice.reducer;
