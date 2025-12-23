from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

class UserChurnData(BaseModel):
    user_id: str
    plan_type: str
    churn_date: str
    time_on_platform_days: int
    feature_X_usage_score: int
    feature_Y_usage_score: int
    feature_Z_usage_score: int
    last_support_contact_reason: str

class Correlation(BaseModel):
    id: int
    factor: str
    correlation: float
    description: str
    affectedUsers: int
    percentageOfChurn: int

class SurveyQuestion(BaseModel):
    id: int
    question: str
    type: str
    scale: Optional[int] = None

class Recommendation(BaseModel):
    name: str
    effort: str
    confidenceScore: float
    projectedChurnReduction: float
    timeline: str
    description: str
    keyActions: List[str]

class KPIData(BaseModel):
    currentChurnRate: float
    projectedChurnReduction: float
    affectedUsers: int
    potentialMRRSaved: float
    confidenceScore: float

class AnalysisRequest(BaseModel):
    data_source: str
    user_data: List[UserChurnData]

class AnalysisResponse(BaseModel):
    analysis_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    kpis: KPIData
    correlations: List[Correlation]
    survey_questions: List[SurveyQuestion]
    recommendation: Recommendation
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Analysis(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_data: List[UserChurnData]
    kpis: KPIData
    correlations: List[Correlation]
    survey_questions: List[SurveyQuestion]
    recommendation: Recommendation
    created_at: datetime = Field(default_factory=datetime.utcnow)