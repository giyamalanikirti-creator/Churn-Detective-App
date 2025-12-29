import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Button } from '../components/ui/button';
import { TrendingUp, Target, Clock, DollarSign, Users, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

const RecommendationCard = ({ recommendation, kpis }) => {
  const [implemented, setImplemented] = useState(false);

  // Calculate ROI metrics
  const calculateROI = () => {
    const implementationCost = {
      'Low': 5000,
      'Medium': 15000,
      'High': 35000
    }[recommendation.effort] || 15000;

    const annualSavings = kpis.potentialMRRSaved * 12;
    const roi = ((annualSavings - implementationCost) / implementationCost * 100).toFixed(0);
    const paybackMonths = (implementationCost / kpis.potentialMRRSaved).toFixed(1);

    return { implementationCost, annualSavings, roi, paybackMonths };
  };

  const roiData = calculateROI();

  // Impact score calculation (0-100)
  const impactScore = Math.round(
    (recommendation.confidenceScore / 10) * 40 +
    (recommendation.projectedChurnReduction / 50) * 40 +
    (recommendation.effort === 'Low' ? 20 : recommendation.effort === 'Medium' ? 12 : 5)
  );

  return (
    <div className="space-y-6">
      {/* Main Recommendation Card */}
      <Card className="border-2 shadow-lg bg-gradient-to-br from-teal-50 to-blue-50">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-2xl mb-2">{recommendation.name}</CardTitle>
              <CardDescription className="text-base">{recommendation.description}</CardDescription>
            </div>
            <div className="ml-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{impactScore}</div>
                  <div className="text-xs text-teal-100">Impact</div>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg border-2">
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <AlertCircle className="w-4 h-4" />
                Effort Level
              </div>
              <Badge variant={recommendation.effort === 'Low' ? 'default' : recommendation.effort === 'Medium' ? 'secondary' : 'destructive'} className="text-base">
                {recommendation.effort}
              </Badge>
            </div>
            <div className="bg-white p-4 rounded-lg border-2">
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <Target className="w-4 h-4" />
                Confidence
              </div>
              <div className="text-2xl font-bold text-teal-600">{recommendation.confidenceScore}/10</div>
            </div>
            <div className="bg-white p-4 rounded-lg border-2">
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <TrendingUp className="w-4 h-4" />
                Churn Reduction
              </div>
              <div className="text-2xl font-bold text-green-600">{recommendation.projectedChurnReduction}%</div>
            </div>
            <div className="bg-white p-4 rounded-lg border-2">
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                <Clock className="w-4 h-4" />
                Timeline
              </div>
              <div className="text-lg font-semibold text-slate-900">{recommendation.timeline}</div>
            </div>
          </div>

          {/* ROI Analysis Section */}
          <Card className="border-2 bg-white">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                ROI Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className="text-sm text-slate-500 mb-1">Implementation Cost</div>
                  <div className="text-xl font-bold text-slate-900">${roiData.implementationCost.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Annual Savings</div>
                  <div className="text-xl font-bold text-green-600">${roiData.annualSavings.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Return on Investment</div>
                  <div className="text-xl font-bold text-teal-600">{roiData.roi}%</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Payback Period</div>
                  <div className="text-xl font-bold text-blue-600">{roiData.paybackMonths} mo</div>
                </div>
              </div>
              <div className="mt-4">
                <div className="text-sm text-slate-600 mb-2">ROI Progress</div>
                <Progress value={Math.min(parseInt(roiData.roi), 100)} className="h-3" />
              </div>
            </CardContent>
          </Card>

          {/* Impact Breakdown */}
          <Card className="border-2 bg-white">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Expected Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Users Affected</span>
                    <span className="font-semibold">{kpis.affectedUsers} users/year</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Churn Rate Improvement</span>
                    <span className="font-semibold">{kpis.currentChurnRate}% → {(kpis.currentChurnRate - kpis.projectedChurnReduction).toFixed(1)}%</span>
                  </div>
                  <Progress value={kpis.projectedChurnReduction / kpis.currentChurnRate * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Revenue Retention</span>
                    <span className="font-semibold">+${(kpis.potentialMRRSaved * 12).toLocaleString()}/year</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Plan */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-teal-600" />
              Implementation Roadmap
            </h4>
            <div className="space-y-3">
              {recommendation.keyActions.map((action, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border hover:border-teal-500 transition-colors duration-200">
                  <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-slate-700 font-medium">{action}</div>
                    <div className="text-sm text-slate-500 mt-1">
                      Week {index + 1}-{index + 2}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 mt-1" />
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              size="lg" 
              className="flex-1 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700"
              onClick={() => setImplemented(!implemented)}
            >
              {implemented ? (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Marked as Implemented
                </>
              ) : (
                'Start Implementation'
              )}
            </Button>
            <Button size="lg" variant="outline" className="border-2">
              Export Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RecommendationCard;