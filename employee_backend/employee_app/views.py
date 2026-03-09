from django.shortcuts import render
from rest_framework import viewsets
from employee_app.models import *
from employee_app.serializers import EmployeeSerializer
# Create your views here.

class EmployeeViewSet(viewsets.ModelViewSet):
    serializer_class = EmployeeSerializer
    queryset = EmployeeDb.objects.all()
    model = EmployeeDb

