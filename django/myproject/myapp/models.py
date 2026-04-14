from django.db import models

class Knowledge(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=100)
    amount_type = models.CharField(max_length=50)
    amount = models.IntegerField(null=True, blank=True)
    
    def __str__(self):
        return self.title

class Users(models.Model):    
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128)
    role = models.CharField(max_length=50)   
    

    def __str__(self):
        return self.name

