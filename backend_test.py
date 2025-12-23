#!/usr/bin/env python3
"""
Backend Testing Suite for SaaS Churn Detective
Tests all backend API endpoints and functionality
"""

import requests
import json
import sys
from datetime import datetime
import uuid

# Get backend URL from frontend .env file
BACKEND_URL = "https://trial-retention.preview.emergentagent.com/api"

def print_test_header(test_name):
    """Print formatted test header"""
    print(f"\n{'='*60}")
    print(f"TEST: {test_name}")
    print(f"{'='*60}")

def print_result(success, message):
    """Print test result"""
    status = "✅ PASS" if success else "❌ FAIL"
    print(f"{status}: {message}")

def test_health_check():
    """Test GET /api/ endpoint"""
    print_test_header("API Health Check")
    
    try:
        response = requests.get(f"{BACKEND_URL}/", timeout=10)
        
        print(f"Request: GET {BACKEND_URL}/")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if "message" in data and data["message"] == "Hello World":
                print_result(True, "Health check endpoint working correctly")
                return True
            else:
                print_result(False, f"Unexpected response format: {data}")
                return False
        else:
            print_result(False, f"Health check failed with status {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_result(False, f"Request failed: {str(e)}")
        return False
    except Exception as e:
        print_result(False, f"Unexpected error: {str(e)}")
        return False

def test_analysis_generation_valid():
    """Test POST /api/analysis/generate with valid data"""
    print_test_header("Analysis Generation - Valid Data")
    
    # Sample request data as specified in the review request
    test_data = {
        "data_source": "mock",
        "user_data": [
            {
                "user_id": "U001",
                "plan_type": "Trial",
                "churn_date": "2025-01-15",
                "time_on_platform_days": 7,
                "feature_X_usage_score": 2,
                "feature_Y_usage_score": 1,
                "feature_Z_usage_score": 0,
                "last_support_contact_reason": "Feature confusion"
            },
            {
                "user_id": "U002", 
                "plan_type": "Trial",
                "churn_date": "2025-01-14",
                "time_on_platform_days": 3,
                "feature_X_usage_score": 1,
                "feature_Y_usage_score": 0,
                "feature_Z_usage_score": 1,
                "last_support_contact_reason": "Pricing concerns"
            },
            {
                "user_id": "U003",
                "plan_type": "Trial", 
                "churn_date": "2025-01-13",
                "time_on_platform_days": 14,
                "feature_X_usage_score": 4,
                "feature_Y_usage_score": 3,
                "feature_Z_usage_score": 2,
                "last_support_contact_reason": "Missing features"
            }
        ]
    }
    
    try:
        print(f"Request: POST {BACKEND_URL}/analysis/generate")
        print(f"Payload: {json.dumps(test_data, indent=2)}")
        
        response = requests.post(
            f"{BACKEND_URL}/analysis/generate",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response Headers: {dict(response.headers)}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {json.dumps(data, indent=2)}")
            
            # Validate response structure
            required_fields = ["analysis_id", "kpis", "correlations", "survey_questions", "recommendation", "created_at"]
            missing_fields = [field for field in required_fields if field not in data]
            
            if missing_fields:
                print_result(False, f"Missing required fields: {missing_fields}")
                return False
            
            # Validate analysis_id is present and valid UUID format
            try:
                uuid.UUID(data["analysis_id"])
                print_result(True, f"Valid analysis_id: {data['analysis_id']}")
            except ValueError:
                print_result(False, f"Invalid analysis_id format: {data['analysis_id']}")
                return False
            
            # Validate KPIs object
            kpis = data["kpis"]
            kpi_fields = ["currentChurnRate", "projectedChurnReduction", "affectedUsers", "potentialMRRSaved", "confidenceScore"]
            missing_kpi_fields = [field for field in kpi_fields if field not in kpis]
            
            if missing_kpi_fields:
                print_result(False, f"Missing KPI fields: {missing_kpi_fields}")
                return False
            
            print_result(True, "KPIs object contains all required fields")
            
            # Validate correlations array
            correlations = data["correlations"]
            if not isinstance(correlations, list) or len(correlations) != 3:
                print_result(False, f"Correlations should be array of 3 items, got: {len(correlations) if isinstance(correlations, list) else 'not array'}")
                return False
            
            print_result(True, "Correlations array contains 3 items")
            
            # Validate survey_questions array
            survey_questions = data["survey_questions"]
            if not isinstance(survey_questions, list) or len(survey_questions) != 3:
                print_result(False, f"Survey questions should be array of 3 items, got: {len(survey_questions) if isinstance(survey_questions, list) else 'not array'}")
                return False
            
            print_result(True, "Survey questions array contains 3 items")
            
            # Validate recommendation object
            recommendation = data["recommendation"]
            rec_fields = ["name", "effort", "confidenceScore", "projectedChurnReduction", "timeline", "description", "keyActions"]
            missing_rec_fields = [field for field in rec_fields if field not in recommendation]
            
            if missing_rec_fields:
                print_result(False, f"Missing recommendation fields: {missing_rec_fields}")
                return False
            
            print_result(True, "Recommendation object contains all required fields")
            
            # Validate data types
            if not isinstance(kpis["currentChurnRate"], (int, float)):
                print_result(False, f"currentChurnRate should be number, got: {type(kpis['currentChurnRate'])}")
                return False
            
            if not isinstance(recommendation["keyActions"], list):
                print_result(False, f"keyActions should be array, got: {type(recommendation['keyActions'])}")
                return False
            
            print_result(True, "All data types are correct")
            print_result(True, "Analysis generation with valid data successful")
            return True
            
        else:
            print(f"Response: {response.text}")
            print_result(False, f"Analysis generation failed with status {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_result(False, f"Request failed: {str(e)}")
        return False
    except Exception as e:
        print_result(False, f"Unexpected error: {str(e)}")
        return False

def test_analysis_generation_invalid_data():
    """Test POST /api/analysis/generate with invalid data"""
    print_test_header("Analysis Generation - Invalid Data")
    
    # Test with missing required fields
    invalid_data = {
        "data_source": "mock",
        "user_data": [
            {
                "user_id": "U001",
                # Missing required fields
                "plan_type": "Trial"
            }
        ]
    }
    
    try:
        print(f"Request: POST {BACKEND_URL}/analysis/generate")
        print(f"Payload (invalid): {json.dumps(invalid_data, indent=2)}")
        
        response = requests.post(
            f"{BACKEND_URL}/analysis/generate",
            json=invalid_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 422:  # Validation error
            print_result(True, "Correctly rejected invalid data with 422 status")
            return True
        elif response.status_code >= 400:
            print_result(True, f"Correctly rejected invalid data with {response.status_code} status")
            return True
        else:
            print_result(False, f"Should have rejected invalid data, got status {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_result(False, f"Request failed: {str(e)}")
        return False
    except Exception as e:
        print_result(False, f"Unexpected error: {str(e)}")
        return False

def test_analysis_generation_empty_data():
    """Test POST /api/analysis/generate with empty user_data array"""
    print_test_header("Analysis Generation - Empty User Data")
    
    empty_data = {
        "data_source": "mock",
        "user_data": []
    }
    
    try:
        print(f"Request: POST {BACKEND_URL}/analysis/generate")
        print(f"Payload (empty): {json.dumps(empty_data, indent=2)}")
        
        response = requests.post(
            f"{BACKEND_URL}/analysis/generate",
            json=empty_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code >= 400:
            print_result(True, f"Correctly rejected empty data with {response.status_code} status")
            return True
        else:
            print_result(False, f"Should have rejected empty data, got status {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_result(False, f"Request failed: {str(e)}")
        return False
    except Exception as e:
        print_result(False, f"Unexpected error: {str(e)}")
        return False

def test_ai_service_integration():
    """Test that AI service is being called correctly"""
    print_test_header("AI Service Integration")
    
    # Use a single user for faster testing
    test_data = {
        "data_source": "mock",
        "user_data": [
            {
                "user_id": "AI_TEST_001",
                "plan_type": "Trial",
                "churn_date": "2025-01-15",
                "time_on_platform_days": 5,
                "feature_X_usage_score": 1,
                "feature_Y_usage_score": 2,
                "feature_Z_usage_score": 0,
                "last_support_contact_reason": "Technical issues"
            }
        ]
    }
    
    try:
        print(f"Request: POST {BACKEND_URL}/analysis/generate")
        print("Testing AI service integration...")
        
        response = requests.post(
            f"{BACKEND_URL}/analysis/generate",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            
            # Check if we got meaningful analysis (not just empty/default values)
            correlations = data.get("correlations", [])
            recommendation = data.get("recommendation", {})
            
            if correlations and len(correlations) > 0:
                print_result(True, f"AI service generated {len(correlations)} correlations")
            else:
                print_result(False, "AI service did not generate correlations")
                return False
            
            if recommendation and recommendation.get("name"):
                print_result(True, f"AI service generated recommendation: {recommendation['name']}")
            else:
                print_result(False, "AI service did not generate recommendation")
                return False
            
            print_result(True, "AI service integration working correctly")
            return True
            
        else:
            print(f"Response: {response.text}")
            print_result(False, f"AI service test failed with status {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_result(False, f"Request failed: {str(e)}")
        return False
    except Exception as e:
        print_result(False, f"Unexpected error: {str(e)}")
        return False

def run_all_tests():
    """Run all backend tests"""
    print(f"Starting Backend Tests for SaaS Churn Detective")
    print(f"Backend URL: {BACKEND_URL}")
    print(f"Test Time: {datetime.now().isoformat()}")
    
    tests = [
        ("Health Check", test_health_check),
        ("Analysis Generation - Valid Data", test_analysis_generation_valid),
        ("Analysis Generation - Invalid Data", test_analysis_generation_invalid_data),
        ("Analysis Generation - Empty Data", test_analysis_generation_empty_data),
        ("AI Service Integration", test_ai_service_integration)
    ]
    
    results = []
    
    for test_name, test_func in tests:
        try:
            result = test_func()
            results.append((test_name, result))
        except Exception as e:
            print_result(False, f"Test {test_name} crashed: {str(e)}")
            results.append((test_name, False))
    
    # Print summary
    print(f"\n{'='*60}")
    print("TEST SUMMARY")
    print(f"{'='*60}")
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status}: {test_name}")
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All backend tests PASSED!")
        return True
    else:
        print(f"⚠️  {total - passed} backend tests FAILED!")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)