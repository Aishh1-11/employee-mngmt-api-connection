from django.db import models

# Create your models here.
class EmployeeDb(models.Model):
    Name = models.CharField(max_length=120,blank=True,null=True)
    Age = models.IntegerField(blank=True,null=True)
    Email = models.EmailField(blank=True,null=True)
    Mobile = models.IntegerField(blank=True,null=True)
    Company = models.CharField(max_length=120,blank=True,null=True)
    Salary = models.IntegerField(blank=True,null=True)
    Location = models.CharField(max_length=120,blank=True,null=True)
    Designation = models.CharField(max_length=120,blank=True,null=True)

    def __str__(self):

        return self.Name
