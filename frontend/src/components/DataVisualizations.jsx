import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingDown, TrendingUp, Calendar } from 'lucide-react';

const DataVisualizations = ({ kpis, correlations }) => {
  // Generate trend data
  const churnTrendData = [
    { month: 'Jan', current: 45, projected: 45 },
    { month: 'Feb', current: 43.5, projected: 43.5 },
    { month: 'Mar', current: 42.5, projected: 42.5 },
    { month: 'Apr', current: 42.5, projected: 39.8 },
    { month: 'May', current: 42.5, projected: 37.3 },
    { month: 'Jun', current: 42.5, projected: 35.0 },
  ];

  // Feature adoption data
  const featureAdoptionData = [
    { feature: 'Feature X', lowUsage: 67, mediumUsage: 23, highUsage: 10 },
    { feature: 'Feature Y', lowUsage: 45, mediumUsage: 35, highUsage: 20 },
    { feature: 'Feature Z', lowUsage: 80, mediumUsage: 15, highUsage: 5 },
  ];

  // Correlation strength data for pie chart
  const correlationPieData = correlations.map(c => ({
    name: c.factor,
    value: c.affectedUsers,
    percentage: c.percentageOfChurn
  }));

  const COLORS = ['#14b8a6', '#3b82f6', '#8b5cf6'];

  return (
    <div className="space-y-6">
      {/* Churn Trend Projection */}
      <Card className="border-2 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-teal-600" />
            Churn Rate Projection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={churnTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="current" stroke="#ef4444" strokeWidth={2} name="Current Trend" />
              <Line type="monotone" dataKey="projected" stroke="#14b8a6" strokeWidth={2} strokeDasharray="5 5" name="After Implementation" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-slate-600">Current trajectory: {kpis.currentChurnRate}%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
              <span className="text-sm text-slate-600">Projected: {(kpis.currentChurnRate - kpis.projectedChurnReduction).toFixed(1)}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Feature Adoption Analysis */}
        <Card className="border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Feature Usage Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={featureAdoptionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="feature" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="lowUsage" stackId="a" fill="#ef4444" name="Low Usage" />
                <Bar dataKey="mediumUsage" stackId="a" fill="#f59e0b" name="Medium Usage" />
                <Bar dataKey="highUsage" stackId="a" fill="#14b8a6" name="High Usage" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Churn Factor Distribution */}
        <Card className="border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Churn Factor Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={correlationPieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {correlationPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {correlations.map((corr, index) => (
                <div key={corr.id} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                    <span className="text-slate-600">{corr.factor}</span>
                  </div>
                  <Badge variant="secondary">{corr.percentageOfChurn}%</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Impact Forecast */}
      <Card className="border-2 shadow-lg bg-gradient-to-br from-teal-50 to-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-teal-600" />
            6-Month Impact Forecast
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-6 gap-3">
            {['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'].map((month, index) => {
              const savings = Math.round(kpis.potentialMRRSaved * (1 + index * 0.15));
              const churnReduction = (kpis.projectedChurnReduction * (1 + index * 0.1) / 6).toFixed(1);
              return (
                <div key={month} className="bg-white p-4 rounded-lg border-2 hover:border-teal-500 transition-colors duration-200">
                  <div className="text-xs text-slate-500 mb-2">{month}</div>
                  <div className="flex items-center gap-1 text-green-600 mb-1">
                    <TrendingUp className="w-3 h-3" />
                    <span className="text-sm font-semibold">${savings}</span>
                  </div>
                  <div className="text-xs text-slate-600">-{churnReduction}% churn</div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DataVisualizations;