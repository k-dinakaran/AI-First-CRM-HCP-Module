import React from 'react';
import { useSelector } from 'react-redux';
import { type RootState } from '../../app/store';
import { Calendar, Clock, Search, Mic, PlusCircle } from 'lucide-react';

export const InteractionForm: React.FC = () => {
    const {
        hcpName, interactionType, date, time, address, attendees,
        topics, materialsShared, samplesDistributed,
        sentiment, outcomes, followUpActions, aiSuggestedFollowUps
    } = useSelector((state: RootState) => state.interaction);

    console.log('InteractionForm Redux State:', {
        hcpName, interactionType, date, time, address, attendees,
        topics, materialsShared, samplesDistributed,
        sentiment, outcomes, followUpActions, aiSuggestedFollowUps
    });

    return (
        <div className="p-6 space-y-6">
            <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-2">Interaction Details</h2>

            {/* Row 1: HCP Name & Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-600 block">HCP Name</label>
                    <div className="relative">
                        <input
                            type="text"
                            value={hcpName}
                            readOnly
                            placeholder="Search or select HCP..."
                            className="w-full pl-3 pr-10 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-600 block">Interaction Type</label>
                    <div className="relative">
                        <input
                            type="text"
                            value={interactionType}
                            readOnly
                            className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700 outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* Row 1.5: Address */}
            <div className="space-y-1">
                <label className="text-sm font-medium text-slate-600 block">Address</label>
                <input
                    type="text"
                    value={address}
                    readOnly
                    placeholder="Location of interaction..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700 outline-none"
                />
            </div>

            {/* Row 2: Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-600 block">Date</label>
                    <div className="relative">
                        <input
                            type="text"
                            value={date}
                            readOnly
                            className="w-full pl-3 pr-10 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700 outline-none"
                        />
                        <Calendar className="absolute right-3 top-2.5 h-4 w-4 text-slate-400" />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-600 block">Time</label>
                    <div className="relative">
                        <input
                            type="text"
                            value={time}
                            readOnly
                            className="w-full pl-3 pr-10 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700 outline-none"
                        />
                        <Clock className="absolute right-3 top-2.5 h-4 w-4 text-slate-400" />
                    </div>
                </div>
            </div>

            {/* Attendees */}
            <div className="space-y-1">
                <label className="text-sm font-medium text-slate-600 block">Attendees</label>
                <input
                    type="text"
                    value={attendees}
                    readOnly
                    placeholder="Enter names or search..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700 outline-none"
                />
            </div>

            {/* Topics Discussed */}
            <div className="space-y-1">
                <label className="text-sm font-medium text-slate-600 block">Topics Discussed</label>
                <div className="relative">
                    <textarea
                        value={topics}
                        readOnly
                        rows={3}
                        placeholder="Enter key discussion points..."
                        className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700 outline-none resize-none"
                    />
                    <Mic className="absolute right-3 bottom-3 h-4 w-4 text-slate-400" />
                </div>
            </div>

            <button className="flex items-center text-sm text-blue-600 font-medium hover:text-blue-700">
                <Mic className="h-4 w-4 mr-2" /> Summarize from Voice Note (Requires Consent)
            </button>

            {/* Materials & Samples */}
            <div className="space-y-4 pt-2">
                <label className="text-sm font-medium text-slate-600 block border-b border-slate-100 pb-1">Materials Shared / Samples Distributed</label>

                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-700">Materials Shared</span>
                        <button className="flex items-center px-3 py-1 text-xs border border-slate-300 rounded hover:bg-slate-50">
                            <Search className="h-3 w-3 mr-1" /> Search/Add
                        </button>
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded text-sm text-slate-500 italic">
                        {materialsShared.length > 0 ? materialsShared.join(', ') : 'No materials added'}
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-700">Samples Distributed</span>
                        <button className="flex items-center px-3 py-1 text-xs border border-slate-300 rounded hover:bg-slate-50">
                            <PlusCircle className="h-3 w-3 mr-1" /> Add Sample
                        </button>
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded text-sm text-slate-500 italic">
                        {samplesDistributed.length > 0 ? samplesDistributed.join(', ') : 'No samples added'}
                    </div>
                </div>
            </div>

            {/* Sentiment */}
            <div className="space-y-2">
                <label className="text-sm font-medium text-slate-600 block">Observed/Inferred HCP Sentiment</label>
                <div className="flex space-x-6">
                    <label className="flex items-center space-x-2 cursor-not-allowed opacity-80">
                        <input type="radio" checked={sentiment === 'positive'} readOnly className="h-4 w-4 text-blue-600 border-slate-300" />
                        <span className="text-sm text-slate-700">Positive</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-not-allowed opacity-80">
                        <input type="radio" checked={sentiment === 'neutral'} readOnly className="h-4 w-4 text-blue-600 border-slate-300" />
                        <span className="text-sm text-slate-700">Neutral</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-not-allowed opacity-80">
                        <input type="radio" checked={sentiment === 'negative'} readOnly className="h-4 w-4 text-blue-600 border-slate-300" />
                        <span className="text-sm text-slate-700">Negative</span>
                    </label>
                </div>
            </div>

            {/* Outcomes */}
            <div className="space-y-1">
                <label className="text-sm font-medium text-slate-600 block">Outcomes</label>
                <textarea
                    value={outcomes}
                    readOnly
                    rows={2}
                    placeholder="Key outcomes or agreements..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700 outline-none resize-none"
                />
            </div>

            {/* Follow-up Actions */}
            <div className="space-y-1">
                <label className="text-sm font-medium text-slate-600 block">Follow-up Actions</label>
                <textarea
                    value={followUpActions}
                    readOnly
                    rows={2}
                    placeholder="Enter next steps or tasks..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700 outline-none resize-none"
                />
            </div>

            {/* AI Suggested Follow-ups */}
            {aiSuggestedFollowUps.length > 0 && (
                <div className="pt-2">
                    <p className="text-xs font-semibold text-slate-500 mb-1">AI suggested follow-ups:</p>
                    <ul className="text-xs text-blue-600 space-y-1">
                        {aiSuggestedFollowUps.map((action, idx) => (
                            <li key={idx}>- {action}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};
