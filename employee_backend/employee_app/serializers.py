from rest_framework import serializers
from employee_app.models import *

class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        fields = '__all__'
        read_only_fields = ['id',]
        model = EmployeeDb