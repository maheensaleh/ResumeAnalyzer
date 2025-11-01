from rest_framework.decorators import api_view
from rest_framework.response import Response
from analyzer.llm_analyzer import get_job_match_structured_report

@api_view(['GET'])
def welcome(request):
    return Response({"message": "Welcome to your resume analyzer API!"})


# post request with resume file upload as pdf, also job description as text blob

@api_view(['POST'])
def analyze_resume(request):
    resume_file = request.FILES.get('resume')
    job_description = request.data.get('job_description')

    if not resume_file or not job_description:
        return Response({"error": "Resume file and job description are required."}, status=400)

    # Here you would add your resume analysis logic
    # For demonstration, we'll just return a dummy response

    resume_text = resume_file.read().decode('utf-8', errors='ignore')
    job_description_text = job_description

    job_match_report = get_job_match_structured_report(resume_text, job_description_text)

    return Response(job_match_report)