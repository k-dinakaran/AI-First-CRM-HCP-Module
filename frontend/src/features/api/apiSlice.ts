import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { setInteractionData } from '../interaction/interactionSlice';
import { addMessage, setLoading, setError, type Message } from '../chat/chatSlice';

// API Base URL
const API_BASE_URL = 'http://127.0.0.1:8000';

export const logInteraction = createAsyncThunk(
    'api/logInteraction',
    async (userInput: string, { dispatch }) => {
        try {
            dispatch(setLoading(true));

            // Add user message to chat immediately
            const userMessage: Message = {
                id: Date.now().toString(),
                role: 'user',
                content: userInput,
                timestamp: new Date().toISOString(),
            };
            dispatch(addMessage(userMessage));

            const response = await axios.post(`${API_BASE_URL}/interaction/log`, null, {
                params: {
                    user_input: userInput,
                    user_id: 1, // Defaulting as per instruction context
                    hcp_id: 1,  // Defaulting as per instruction context
                },
            });

            const data = response.data;

            console.log('API Response:', data);

            if (data.status === 'success' && data.interaction) {
                const aiData = data.interaction;
                console.log('Extracted AI Data:', aiData);

                // Map backend response to Redux state
                const interactionPayload = {
                    hcpName: aiData.hcp_name || '',
                    interactionType: aiData.interaction_type || 'Meeting',
                    // Ensure valid date/time or keep existing if null
                    date: aiData.interaction_date ? String(aiData.interaction_date) : new Date().toISOString().split('T')[0],
                    time: aiData.interaction_time || new Date().toTimeString().substring(0, 5),
                    address: aiData.address || '',
                    attendees: aiData.attendees || '',
                    // topics: Combine products and topics discussed
                    topics: [
                        ...(aiData.products || []),
                        ...(aiData.topics_discussed || [])
                    ].join(', '),
                    materialsShared: aiData.materials_shared || [],
                    samplesDistributed: aiData.samples_distributed || [],
                    // Map sentiment string to specific union type if valid
                    sentiment: ['positive', 'neutral', 'negative'].includes(aiData.sentiment?.toLowerCase())
                        ? aiData.sentiment.toLowerCase()
                        : null,
                    followUpActions: aiData.follow_up_reason || '',
                    // Use outcomes field if available
                    outcomes: aiData.outcomes || '',
                    aiSuggestedFollowUps: aiData.ai_suggested_follow_ups || [],
                };
                console.log('Dispatching to Redux:', interactionPayload);
                dispatch(setInteractionData(interactionPayload));

                // Add assistant confirmation message
                const assistantMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: "I've updated the interaction details based on your input.",
                    timestamp: new Date().toISOString(),
                };
                dispatch(addMessage(assistantMessage));
            } else {
                console.error('Invalid response structure:', data);
                dispatch(setError('Invalid response from server'));
            }

            dispatch(setLoading(false));
            return data;
        } catch (error: any) {
            dispatch(setError(error.message || 'Failed to log interaction'));
            dispatch(setLoading(false));

            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `Error: ${error.message || 'Something went wrong.'}`,
                timestamp: new Date().toISOString(),
            };
            dispatch(addMessage(errorMessage));

            throw error;
        }
    }
);
