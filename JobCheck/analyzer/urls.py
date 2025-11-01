from django.urls import path
from . import views

urlpatterns = [
    path('', views.welcome, name='welcome'),
    path('upload_data', views.analyze_resume, name='analyze_resume'),
]