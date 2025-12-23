# SaaS Churn Detective - Backend Implementation Contracts

## API Endpoints

### 1. Data Analysis Endpoints

#### POST /api/analysis/generate
**Purpose**: Generate AI-powered churn analysis
**Request Body**:
```json
{
  "data_source": "mock" | "csv",
  "user_data": [
    {
      "user_id": "string",
      "plan_type": "string",
      "churn_date": "string",
      "time_on_platform_days": number,
      "feature_X_usage_score": number,
      "feature_Y_usage_score": number,
      "feature_Z_usage_score": number,
      "last_support_contact_reason": "string"
    }
  ]
}
```
**Response**:
```json
{
  "analysis_id": "string",
  "kpis": {
    "currentChurnRate": number,
    "projectedChurnReduction": number,
    "affectedUsers": number,
    "potentialMRRSaved": number,
    "confidenceScore": number
  },
  "correlations": [...],
  "survey_questions": [...],
  "recommendation": {...}
}
```

#### POST /api/upload/csv
**Purpose**: Upload and parse CSV file
**Request**: Multipart form data with CSV file
**Response**: Parsed user data array

#### GET /api/analysis/:analysis_id
**Purpose**: Retrieve saved analysis
**Response**: Full analysis object

### 2. Survey Endpoints

#### POST /api/survey/generate
**Purpose**: Generate AI-powered survey based on correlation
**Request Body**:
```json
{
  "correlation_factor": "string",
  "correlation_description": "string"
}
```
**Response**: Array of survey questions

#### POST /api/survey/export
**Purpose**: Export survey questions
**Request Body**: Survey questions array
**Response**: File download

## Mock Data to Replace

### Frontend Files to Update:
1. **src/pages/Dashboard.jsx**:
   - Replace `mockUserData` import with API call to `/api/analysis/generate`
   - Replace `mockCorrelations` with API response
   - Replace `mockSurveyQuestions` with API response
   - Replace `mockRecommendation` with API response
   - Replace `mockKPIs` with API response
   - Update `handleGenerateAnalysis()` to make real API call
   - Update CSV upload to call `/api/upload/csv`

2. **src/mock.js**:
   - Keep file for demo mode, but add API integration option

## Backend Implementation Plan

### 1. Claude Sonnet Integration
- Use Emergent LLM key for Claude Sonnet API access
- Create AI service module for:
  - Correlation analysis
  - Survey question generation
  - Recommendation generation

### 2. Database Models (MongoDB)
```python
class Analysis(BaseModel):
    id: str
    user_data: List[UserChurnData]
    kpis: KPIData
    correlations: List[Correlation]
    survey_questions: List[SurveyQuestion]
    recommendation: Recommendation
    created_at: datetime

class UserChurnData(BaseModel):
    user_id: str
    plan_type: str
    churn_date: str
    time_on_platform_days: int
    feature_X_usage_score: int
    feature_Y_usage_score: int
    feature_Z_usage_score: int
    last_support_contact_reason: str
```

### 3. AI Analysis Logic
- Analyze user data patterns
- Calculate correlations using statistical analysis
- Use Claude Sonnet to:
  - Generate insights from correlations
  - Create targeted survey questions
  - Build actionable recommendations with effort estimates

### 4. CSV Processing
- Parse uploaded CSV files
- Validate data format
- Convert to UserChurnData format

## Frontend-Backend Integration Steps

1. Create axios service for API calls
2. Add loading states during analysis
3. Error handling for failed API calls
4. Store analysis results in component state
5. Update all mock data references to use API data
6. Add file upload handler with progress indicator
