// Mock data for SaaS Churn Detective

export const mockUserData = [
  { user_id: 'U001', plan_type: 'Trial', churn_date: '2025-01-15', time_on_platform_days: 7, feature_X_usage_score: 2, feature_Y_usage_score: 1, feature_Z_usage_score: 0, last_support_contact_reason: 'Feature confusion' },
  { user_id: 'U002', plan_type: 'Trial', churn_date: '2025-01-18', time_on_platform_days: 10, feature_X_usage_score: 3, feature_Y_usage_score: 2, feature_Z_usage_score: 1, last_support_contact_reason: 'Pricing concerns' },
  { user_id: 'U003', plan_type: 'Trial', churn_date: '2025-01-20', time_on_platform_days: 5, feature_X_usage_score: 1, feature_Y_usage_score: 0, feature_Z_usage_score: 0, last_support_contact_reason: 'Feature confusion' },
  { user_id: 'U004', plan_type: 'Trial', churn_date: '2025-01-22', time_on_platform_days: 12, feature_X_usage_score: 4, feature_Y_usage_score: 3, feature_Z_usage_score: 2, last_support_contact_reason: 'No response' },
  { user_id: 'U005', plan_type: 'Trial', churn_date: '2025-01-25', time_on_platform_days: 8, feature_X_usage_score: 2, feature_Y_usage_score: 1, feature_Z_usage_score: 0, last_support_contact_reason: 'Feature confusion' },
  { user_id: 'U006', plan_type: 'Trial', churn_date: '2025-01-28', time_on_platform_days: 6, feature_X_usage_score: 1, feature_Y_usage_score: 1, feature_Z_usage_score: 0, last_support_contact_reason: 'Integration issues' },
  { user_id: 'U007', plan_type: 'Trial', churn_date: '2025-02-01', time_on_platform_days: 14, feature_X_usage_score: 5, feature_Y_usage_score: 4, feature_Z_usage_score: 3, last_support_contact_reason: 'Pricing concerns' },
  { user_id: 'U008', plan_type: 'Trial', churn_date: '2025-02-03', time_on_platform_days: 4, feature_X_usage_score: 1, feature_Y_usage_score: 0, feature_Z_usage_score: 0, last_support_contact_reason: 'Feature confusion' },
  { user_id: 'U009', plan_type: 'Trial', churn_date: '2025-02-05', time_on_platform_days: 9, feature_X_usage_score: 3, feature_Y_usage_score: 2, feature_Z_usage_score: 1, last_support_contact_reason: 'Technical issues' },
  { user_id: 'U010', plan_type: 'Trial', churn_date: '2025-02-08', time_on_platform_days: 7, feature_X_usage_score: 2, feature_Y_usage_score: 1, feature_Z_usage_score: 0, last_support_contact_reason: 'Feature confusion' },
  { user_id: 'U011', plan_type: 'Trial', churn_date: '2025-02-10', time_on_platform_days: 11, feature_X_usage_score: 4, feature_Y_usage_score: 3, feature_Z_usage_score: 1, last_support_contact_reason: 'No response' },
  { user_id: 'U012', plan_type: 'Trial', churn_date: '2025-02-12', time_on_platform_days: 5, feature_X_usage_score: 1, feature_Y_usage_score: 1, feature_Z_usage_score: 0, last_support_contact_reason: 'Feature confusion' },
  { user_id: 'U013', plan_type: 'Trial', churn_date: '2025-02-15', time_on_platform_days: 13, feature_X_usage_score: 4, feature_Y_usage_score: 3, feature_Z_usage_score: 2, last_support_contact_reason: 'Integration issues' },
  { user_id: 'U014', plan_type: 'Trial', churn_date: '2025-02-18', time_on_platform_days: 6, feature_X_usage_score: 2, feature_Y_usage_score: 1, feature_Z_usage_score: 0, last_support_contact_reason: 'Feature confusion' },
  { user_id: 'U015', plan_type: 'Trial', churn_date: '2025-02-20', time_on_platform_days: 8, feature_X_usage_score: 3, feature_Y_usage_score: 2, feature_Z_usage_score: 1, last_support_contact_reason: 'Pricing concerns' }
];

export const mockCorrelations = [
  {
    id: 1,
    factor: 'Low Feature X Usage',
    correlation: 0.87,
    description: 'Users with Feature X usage score below 3 had 87% higher churn rate',
    affectedUsers: 10,
    percentageOfChurn: 67
  },
  {
    id: 2,
    factor: 'Feature Confusion Support Contacts',
    correlation: 0.78,
    description: 'Users contacting support about "Feature confusion" churned at 78% higher rate',
    affectedUsers: 8,
    percentageOfChurn: 53
  },
  {
    id: 3,
    factor: 'Short Time on Platform',
    correlation: 0.65,
    description: 'Users spending less than 7 days on platform had 65% higher churn probability',
    affectedUsers: 7,
    percentageOfChurn: 47
  }
];

export const mockSurveyQuestions = [
  {
    id: 1,
    question: 'What aspect of Feature X did you find most confusing during your trial?',
    type: 'text'
  },
  {
    id: 2,
    question: 'How would you rate the clarity of our Feature X onboarding materials?',
    type: 'rating',
    scale: 5
  },
  {
    id: 3,
    question: 'Would an interactive tutorial for Feature X have helped you continue your subscription?',
    type: 'boolean'
  }
];

export const mockRecommendation = {
  name: 'Enhanced Feature X Onboarding with Interactive Tutorial',
  effort: 'Medium',
  confidenceScore: 8.5,
  projectedChurnReduction: 5.2,
  timeline: '3-4 weeks',
  description: 'Create an interactive, step-by-step tutorial for Feature X that guides users through core functionality during their first 3 days on the platform.',
  keyActions: [
    'Design interactive tutorial flow with 5-7 key steps',
    'Add tooltips and contextual help throughout Feature X interface',
    'Implement progress tracking and completion rewards',
    'Create video walkthrough (2-3 minutes) as alternative learning path'
  ]
};

export const mockKPIs = {
  currentChurnRate: 42.5,
  projectedChurnReduction: 5.2,
  affectedUsers: 180,
  potentialMRRSaved: 8640,
  confidenceScore: 8.5
};