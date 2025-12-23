from fastapi import APIRouter, HTTPException, UploadFile, File
from typing import List
import csv
import io
from models import AnalysisRequest, AnalysisResponse, UserChurnData, Analysis
from ai_service import AIAnalysisService
import logging

router = APIRouter(prefix="/analysis", tags=["analysis"])
logger = logging.getLogger(__name__)

ai_service = AIAnalysisService()

# In-memory storage for analyses (replace with MongoDB in production)
analyses_store = {}

@router.post("/generate", response_model=AnalysisResponse)
async def generate_analysis(request: AnalysisRequest):
    """Generate AI-powered churn analysis"""
    try:
        logger.info(f"Generating analysis for {len(request.user_data)} users")
        
        # Generate analysis using AI service
        analysis_result = await ai_service.analyze_churn_data(request.user_data)
        
        # Create response
        response = AnalysisResponse(
            kpis=analysis_result['kpis'],
            correlations=analysis_result['correlations'],
            survey_questions=analysis_result['survey_questions'],
            recommendation=analysis_result['recommendation']
        )
        
        # Store analysis for later retrieval
        analysis = Analysis(
            user_data=request.user_data,
            kpis=response.kpis,
            correlations=response.correlations,
            survey_questions=response.survey_questions,
            recommendation=response.recommendation
        )
        analyses_store[response.analysis_id] = analysis.dict()
        
        logger.info(f"Analysis generated successfully: {response.analysis_id}")
        return response
        
    except Exception as e:
        logger.error(f"Error generating analysis: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to generate analysis: {str(e)}")

@router.get("/{analysis_id}", response_model=Analysis)
async def get_analysis(analysis_id: str):
    """Retrieve a saved analysis"""
    if analysis_id not in analyses_store:
        raise HTTPException(status_code=404, detail="Analysis not found")
    
    return analyses_store[analysis_id]

@router.post("/upload-csv")
async def upload_csv(file: UploadFile = File(...)):
    """Upload and parse CSV file"""
    try:
        # Read CSV file
        contents = await file.read()
        csv_data = contents.decode('utf-8')
        
        # Parse CSV
        csv_reader = csv.DictReader(io.StringIO(csv_data))
        user_data = []
        
        for row in csv_reader:
            user = UserChurnData(
                user_id=row.get('user_id', ''),
                plan_type=row.get('plan_type', 'Trial'),
                churn_date=row.get('churn_date', ''),
                time_on_platform_days=int(row.get('time_on_platform_days', 0)),
                feature_X_usage_score=int(row.get('feature_X_usage_score', 0)),
                feature_Y_usage_score=int(row.get('feature_Y_usage_score', 0)),
                feature_Z_usage_score=int(row.get('feature_Z_usage_score', 0)),
                last_support_contact_reason=row.get('last_support_contact_reason', '')
            )
            user_data.append(user)
        
        logger.info(f"CSV parsed successfully: {len(user_data)} users")
        return {"user_data": user_data, "count": len(user_data)}
        
    except Exception as e:
        logger.error(f"Error parsing CSV: {e}")
        raise HTTPException(status_code=400, detail=f"Failed to parse CSV: {str(e)}")