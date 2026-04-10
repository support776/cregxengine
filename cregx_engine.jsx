import React, { useState, useMemo } from 'react';
import { TrendingUp, AlertCircle, Zap, Clock, DollarSign, Target } from 'lucide-react';

export default function CREGXEngine() {
  const [inputs, setInputs] = useState({
    monthlyLeads: 50,
    avgResponseTime: 4,
    followUpType: 'CRM',
    daysToClose: 14,
    ticketSize: 50000,
  });

  const handleInputChange = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0,
    }));
  };

  // Momentum Score Calculation
  const calculateMomentumScore = () => {
    const { avgResponseTime, daysToClose, followUpType } = inputs;
    const followupPenalties = { 'Manual': 15, 'CRM': 8, 'Automated': 3 };
    const penalty = followupPenalties[followUpType] || 8;
    const score = Math.max(0, 100 - (avgResponseTime * 2) - (daysToClose * 1.5) - penalty);
    return Math.round(score);
  };

  // Intent Decay Calculation
  const calculateIntentDecay = () => {
    const { avgResponseTime } = inputs;
    if (avgResponseTime <= 1) return 72;
    if (avgResponseTime <= 6) return 48;
    if (avgResponseTime <= 24) return 24;
    return 12;
  };

  // Revenue Delay Impact
  const calculateRevenueDelay = () => {
    const { monthlyLeads, ticketSize } = inputs;
    return monthlyLeads * 0.15 * ticketSize;
  };

  const momentum = calculateMomentumScore();
  const intentDecay = calculateIntentDecay();
  const revenueDelay = calculateRevenueDelay();

  // Determine momentum color
  const getMomentumColor = (score) => {
    if (score >= 75) return { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-700' };
    if (score >= 50) return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-700' };
    return { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700', badge: 'bg-rose-100 text-rose-700' };
  };

  const momentumColors = getMomentumColor(momentum);

  // Insight generation
  const generateInsights = () => {
    const insights = [];
    
    if (momentum < 50) {
      insights.push("⚠️ Leads are stalling in the pipeline - decision momentum is critically low");
    } else if (momentum < 75) {
      insights.push("📊 Leads show moderate progress but face conversion friction");
    } else {
      insights.push("✨ Pipeline is healthy with strong decision momentum");
    }

    insights.push(`⏰ Most leads lose interest within ${intentDecay} hours - act fast`);
    
    const delayInMillions = revenueDelay / 1000000;
    if (delayInMillions > 0.1) {
      insights.push(`💰 ₹${revenueDelay.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} in revenue is getting delayed by slow response times`);
    }

    if (inputs.followUpType === 'Manual') {
      insights.push("🤖 Switching to automated follow-ups could improve momentum by 25-40%");
    }

    return insights;
  };

  const insights = generateInsights();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-cyan-400 rounded-lg flex items-center justify-center shadow-lg">
            <Zap className="w-6 h-6 text-slate-900" strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">CREGX Engine</h1>
        </div>
        <p className="text-slate-400 text-lg">Diagnostic Intelligence for Sales Pipeline Excellence</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm space-y-6 sticky top-8">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-cyan-400" />
              Pipeline Inputs
            </h2>

            {/* Monthly Leads */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                Monthly Leads
              </label>
              <input
                type="number"
                value={inputs.monthlyLeads}
                onChange={(e) => handleInputChange('monthlyLeads', e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
              />
              <div className="text-xs text-slate-500">Total inbound leads per month</div>
            </div>

            {/* Response Time */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                Avg Response Time (hrs)
              </label>
              <input
                type="number"
                value={inputs.avgResponseTime}
                onChange={(e) => handleInputChange('avgResponseTime', e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
              />
              <div className="text-xs text-slate-500">Time to first response</div>
            </div>

            {/* Follow-up Type */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                Follow-up Type
              </label>
              <select
                value={inputs.followUpType}
                onChange={(e) => handleInputChange('followUpType', e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition appearance-none cursor-pointer"
              >
                <option>Manual</option>
                <option>CRM</option>
                <option>Automated</option>
              </select>
              <div className="text-xs text-slate-500">Lead nurturing method</div>
            </div>

            {/* Days to Close */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                Days to Close
              </label>
              <input
                type="number"
                value={inputs.daysToClose}
                onChange={(e) => handleInputChange('daysToClose', e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
              />
              <div className="text-xs text-slate-500">Average sales cycle length</div>
            </div>

            {/* Ticket Size */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                Avg Ticket Size (₹)
              </label>
              <input
                type="number"
                value={inputs.ticketSize}
                onChange={(e) => handleInputChange('ticketSize', e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
              />
              <div className="text-xs text-slate-500">Average deal value</div>
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Momentum Score Card */}
          <div className={`${momentumColors.bg} border ${momentumColors.border} rounded-xl p-8 backdrop-blur-sm transition-all duration-300`}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-600 mb-2">LEAD MOMENTUM SCORE</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-slate-900">{momentum}</span>
                  <span className="text-lg text-slate-600">/100</span>
                </div>
              </div>
              <div className={`${momentumColors.badge} rounded-full p-3`}>
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
            <div className="w-full bg-white/30 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  momentum >= 75 ? 'bg-emerald-500' :
                  momentum >= 50 ? 'bg-amber-500' :
                  'bg-rose-500'
                }`}
                style={{ width: `${momentum}%` }}
              />
            </div>
            <p className="text-sm text-slate-700 mt-4 font-medium">
              {momentum >= 75 ? '✨ Excellent pipeline health' :
               momentum >= 50 ? '⚙️ Moderate - room for improvement' :
               '🚨 Critical - immediate action needed'}
            </p>
          </div>

          {/* Intent Decay & Revenue Delay */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Intent Decay Card */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm hover:border-indigo-500/50 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-300">INTENT DECAY WINDOW</h3>
                <Clock className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-white">{intentDecay}</span>
                <span className="text-slate-400">hours</span>
              </div>
              <p className="text-xs text-slate-500 mt-4">
                Time until most leads lose interest in your solution
              </p>
              <div className="mt-4 bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3">
                <p className="text-sm text-indigo-300 font-medium">
                  Response within {intentDecay}h is critical
                </p>
              </div>
            </div>

            {/* Revenue Delay Card */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm hover:border-emerald-500/50 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-300">REVENUE DELAY IMPACT</h3>
                <DollarSign className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">₹</span>
                <span className="text-3xl font-bold text-white">
                  {(revenueDelay / 100000).toFixed(1)}L
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-4">
                Monthly revenue impacted by slow responses
              </p>
              <div className="mt-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
                <p className="text-sm text-emerald-300 font-medium">
                  Optimization could recover this value
                </p>
              </div>
            </div>
          </div>

          {/* Insights Section */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-cyan-400" />
              Intelligence Insights
            </h3>
            <div className="space-y-3">
              {insights.map((insight, idx) => (
                <div key={idx} className="flex gap-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/50 hover:border-slate-500 transition">
                  <div className="text-lg flex-shrink-0 pt-0.5">{insight.charAt(0)}</div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {insight.substring(1)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Recommendations */}
          <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/30 rounded-xl p-6 backdrop-blur-sm">
            <h3 className="font-semibold text-white mb-4">📈 Optimization Path</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <span className="text-2xl">⚡</span>
                <div>
                  <p className="text-white font-medium text-sm">Reduce Response Time</p>
                  <p className="text-cyan-300 text-xs mt-1">Every hour saved = +2 momentum points</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <p className="text-white font-medium text-sm">Accelerate Close Cycle</p>
                  <p className="text-cyan-300 text-xs mt-1">Every day saved = +1.5 momentum points</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">🤖</span>
                <div>
                  <p className="text-white font-medium text-sm">Automate Follow-ups</p>
                  <p className="text-cyan-300 text-xs mt-1">Reduces penalty from 15 to 3 points</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">📊</span>
                <div>
                  <p className="text-white font-medium text-sm">Monitor Intent Decay</p>
                  <p className="text-cyan-300 text-xs mt-1">Never miss the critical response window</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-700/50">
        <p className="text-slate-500 text-sm">
          CREGX Engine v1.0 • Real-time Sales Pipeline Diagnostics • Built for Revenue Intelligence
        </p>
      </div>
    </div>
  );
}
