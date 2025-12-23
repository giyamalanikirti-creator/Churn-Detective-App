import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { TrendingDown, Upload, Database, BarChart3, FileText, Target, Send, Download, ChevronLeft, Loader2 } from 'lucide-react';
import { mockUserData, mockCorrelations, mockSurveyQuestions, mockRecommendation, mockKPIs } from '../mock';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = () => {
  const navigate = useNavigate();
  const [dataSource, setDataSource] = useState('mock');
  const [analysisGenerated, setAnalysisGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState(mockUserData);
  const [kpis, setKpis] = useState(mockKPIs);
  const [correlations, setCorrelations] = useState(mockCorrelations);
  const [surveyQuestions, setSurveyQuestions] = useState(mockSurveyQuestions);
  const [recommendation, setRecommendation] = useState(mockRecommendation);
  const [selectedCorrelation, setSelectedCorrelation] = useState(null);

  const handleGenerateAnalysis = async () => {
    setLoading(true);
    try {
      // Call the API to generate analysis
      const response = await axios.post(`${API}/analysis/generate`, {
        data_source: dataSource,
        user_data: userData
      });

      // Update state with API response
      setKpis(response.data.kpis);
      setCorrelations(response.data.correlations);
      setSurveyQuestions(response.data.survey_questions);
      setRecommendation(response.data.recommendation);
      setAnalysisGenerated(true);
      
      toast.success('AI analysis generated successfully!');
    } catch (error) {
      console.error('Error generating analysis:', error);
      toast.error('Failed to generate analysis. Using fallback data.');
      
      // Use mock data as fallback
      setKpis(mockKPIs);
      setCorrelations(mockCorrelations);
      setSurveyQuestions(mockSurveyQuestions);
      setRecommendation(mockRecommendation);
      setAnalysisGenerated(true);
    } finally {
      setLoading(false);
    }
  };

  const handleQuestionChange = (id, newQuestion) => {
    setSurveyQuestions(prevQuestions =>
      prevQuestions.map(q => q.id === id ? { ...q, question: newQuestion } : q)
    );
  };

  const handleCSVUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post(`${API}/analysis/upload-csv`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setUserData(response.data.user_data);
      toast.success(`CSV uploaded successfully! ${response.data.count} users loaded.`);
    } catch (error) {
      console.error('Error uploading CSV:', error);
      toast.error('Failed to upload CSV file.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportSurvey = () => {
    const surveyText = surveyQuestions.map((q, i) => `${i + 1}. ${q.question}`).join('\n\n');
    const blob = new Blob([surveyText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'churn-survey.txt';
    a.click();
    toast.success('Survey exported successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Churn Detective</h1>
                <p className="text-xs text-slate-500">Dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Data Source Selection */}
        <Card className="mb-8 border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-teal-600" />
              Select Data Source
            </CardTitle>
            <CardDescription>Choose to use mock data or upload your own CSV file</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button
                onClick={() => setDataSource('mock')}
                variant={dataSource === 'mock' ? 'default' : 'outline'}
                className={dataSource === 'mock' ? 'bg-gradient-to-r from-teal-500 to-blue-600' : ''}
              >
                <Database className="w-4 h-4 mr-2" />
                Use Mock Data
              </Button>
              <Button
                onClick={() => setDataSource('upload')}
                variant={dataSource === 'upload' ? 'default' : 'outline'}
                className={dataSource === 'upload' ? 'bg-gradient-to-r from-teal-500 to-blue-600' : ''}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload CSV
              </Button>
            </div>
            {dataSource === 'upload' && (
              <div className="mt-4 p-6 border-2 border-dashed border-slate-300 rounded-lg text-center">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <p className="text-sm text-slate-600 mb-2">Drag and drop your CSV file here, or click to browse</p>
                <Input type="file" accept=".csv" className="max-w-xs mx-auto" onChange={handleCSVUpload} disabled={loading} />
              </div>
            )}
            {!analysisGenerated && (
              <Button
                onClick={handleGenerateAnalysis}
                className="mt-6 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700"
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating Analysis...
                  </>
                ) : (
                  'Generate AI Analysis'
                )}
              </Button>
            )}
          </CardContent>
        </Card>

        {analysisGenerated && (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
              <Card className="border-2 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-3">
                  <CardDescription>Current Churn Rate</CardDescription>
                  <CardTitle className="text-3xl font-bold text-red-600">{mockKPIs.currentChurnRate}%</CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-2 hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br from-teal-50 to-blue-50">
                <CardHeader className="pb-3">
                  <CardDescription>Projected Reduction</CardDescription>
                  <CardTitle className="text-3xl font-bold text-teal-600">{mockKPIs.projectedChurnReduction}%</CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-2 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-3">
                  <CardDescription>Affected Users</CardDescription>
                  <CardTitle className="text-3xl font-bold text-slate-900">{mockKPIs.affectedUsers}</CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-2 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-3">
                  <CardDescription>Potential MRR Saved</CardDescription>
                  <CardTitle className="text-3xl font-bold text-green-600">${mockKPIs.potentialMRRSaved.toLocaleString()}</CardTitle>
                </CardHeader>
              </Card>
              <Card className="border-2 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-3">
                  <CardDescription>Confidence Score</CardDescription>
                  <CardTitle className="text-3xl font-bold text-blue-600">{mockKPIs.confidenceScore}/10</CardTitle>
                </CardHeader>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="data" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-white border-2">
                <TabsTrigger value="data" className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Data & Analysis
                </TabsTrigger>
                <TabsTrigger value="correlations" className="flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Top Correlations
                </TabsTrigger>
                <TabsTrigger value="survey" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Survey Generator
                </TabsTrigger>
                <TabsTrigger value="recommendation" className="flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Recommendation
                </TabsTrigger>
              </TabsList>

              {/* Data & Analysis Tab */}
              <TabsContent value="data" className="space-y-6">
                <Card className="border-2 shadow-lg">
                  <CardHeader>
                    <CardTitle>User Churn Data</CardTitle>
                    <CardDescription>Detailed view of users who churned after trial period</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>User ID</TableHead>
                            <TableHead>Plan Type</TableHead>
                            <TableHead>Churn Date</TableHead>
                            <TableHead>Days on Platform</TableHead>
                            <TableHead>Feature X Score</TableHead>
                            <TableHead>Feature Y Score</TableHead>
                            <TableHead>Feature Z Score</TableHead>
                            <TableHead>Support Contact</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {mockUserData.map((user) => (
                            <TableRow key={user.user_id}>
                              <TableCell className="font-medium">{user.user_id}</TableCell>
                              <TableCell>
                                <Badge variant="outline">{user.plan_type}</Badge>
                              </TableCell>
                              <TableCell>{user.churn_date}</TableCell>
                              <TableCell>{user.time_on_platform_days}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <span>{user.feature_X_usage_score}</span>
                                  <Progress value={user.feature_X_usage_score * 20} className="w-16" />
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <span>{user.feature_Y_usage_score}</span>
                                  <Progress value={user.feature_Y_usage_score * 20} className="w-16" />
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <span>{user.feature_Z_usage_score}</span>
                                  <Progress value={user.feature_Z_usage_score * 20} className="w-16" />
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge variant={user.last_support_contact_reason === 'Feature confusion' ? 'destructive' : 'secondary'}>
                                  {user.last_support_contact_reason}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Top Correlations Tab */}
              <TabsContent value="correlations" className="space-y-6">
                {mockCorrelations.map((correlation, index) => (
                  <Card key={correlation.id} className="border-2 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-blue-100 rounded-lg flex items-center justify-center text-lg font-bold text-teal-600">
                              #{index + 1}
                            </div>
                            <CardTitle className="text-xl">{correlation.factor}</CardTitle>
                          </div>
                          <CardDescription className="text-base">{correlation.description}</CardDescription>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-teal-600">{(correlation.correlation * 100).toFixed(0)}%</div>
                          <div className="text-sm text-slate-500">Correlation</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <div className="text-sm text-slate-500 mb-1">Affected Users</div>
                          <div className="text-2xl font-semibold text-slate-900">{correlation.affectedUsers} users</div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-500 mb-1">% of Total Churn</div>
                          <div className="text-2xl font-semibold text-slate-900">{correlation.percentageOfChurn}%</div>
                        </div>
                      </div>
                      <Progress value={correlation.correlation * 100} className="mt-4 h-2" />
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              {/* Survey Generator Tab */}
              <TabsContent value="survey" className="space-y-6">
                <Card className="border-2 shadow-lg">
                  <CardHeader>
                    <CardTitle>AI-Generated Survey</CardTitle>
                    <CardDescription>Validate your hypotheses with these targeted questions. Edit as needed.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {surveyQuestions.map((question, index) => (
                      <div key={question.id} className="space-y-2">
                        <Label htmlFor={`question-${question.id}`}>Question {index + 1}</Label>
                        <Textarea
                          id={`question-${question.id}`}
                          value={question.question}
                          onChange={(e) => handleQuestionChange(question.id, e.target.value)}
                          rows={2}
                          className="resize-none"
                        />
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{question.type === 'text' ? 'Open Text' : question.type === 'rating' ? 'Rating Scale' : 'Yes/No'}</Badge>
                          {question.type === 'rating' && <span className="text-sm text-slate-500">1-{question.scale} scale</span>}
                        </div>
                      </div>
                    ))}
                    <div className="flex gap-3 pt-4">
                      <Button className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700">
                        <Send className="w-4 h-4 mr-2" />
                        Send Survey
                      </Button>
                      <Button variant="outline" onClick={handleExportSurvey}>
                        <Download className="w-4 h-4 mr-2" />
                        Export Survey
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Recommendation Tab */}
              <TabsContent value="recommendation" className="space-y-6">
                <Card className="border-2 shadow-lg bg-gradient-to-br from-teal-50 to-blue-50">
                  <CardHeader>
                    <CardTitle className="text-2xl">Top Recommendation</CardTitle>
                    <CardDescription>The single most impactful action to reduce churn</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-4">{mockRecommendation.name}</h3>
                      <p className="text-slate-700 leading-relaxed">{mockRecommendation.description}</p>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                      <div className="bg-white p-4 rounded-lg border-2">
                        <div className="text-sm text-slate-500 mb-1">Effort Level</div>
                        <Badge variant={mockRecommendation.effort === 'Low' ? 'default' : mockRecommendation.effort === 'Medium' ? 'secondary' : 'destructive'} className="text-base">
                          {mockRecommendation.effort}
                        </Badge>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-2">
                        <div className="text-sm text-slate-500 mb-1">Confidence Score</div>
                        <div className="text-2xl font-bold text-teal-600">{mockRecommendation.confidenceScore}/10</div>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-2">
                        <div className="text-sm text-slate-500 mb-1">Churn Reduction</div>
                        <div className="text-2xl font-bold text-green-600">{mockRecommendation.projectedChurnReduction}%</div>
                      </div>
                      <div className="bg-white p-4 rounded-lg border-2">
                        <div className="text-sm text-slate-500 mb-1">Timeline</div>
                        <div className="text-lg font-semibold text-slate-900">{mockRecommendation.timeline}</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-900 mb-3">Key Action Items</h4>
                      <ul className="space-y-2">
                        {mockRecommendation.keyActions.map((action, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">
                              {index + 1}
                            </div>
                            <span className="text-slate-700">{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button size="lg" className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700">
                      Implement This Recommendation
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;