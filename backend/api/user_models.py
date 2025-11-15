"""
Custom user model to support farmer and admin roles.
"""
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """
    Extended user model with role support.
    """
    USER_TYPE_CHOICES = [
        ('farmer', 'Farmer'),
        ('admin', 'Admin'),
    ]
    
    user_type = models.CharField(max_length=10, choices=USER_TYPE_CHOICES, default='farmer')
    phone_number = models.CharField(max_length=15, blank=True, null=True)
    
    # Link to Farmer model if user is a farmer
    linked_farmer = models.OneToOneField(
        'Farmer',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='user_account'
    )

    def __str__(self):
        return f"{self.username} ({self.user_type})"

    @property
    def is_admin_user(self):
        return self.user_type == 'admin' or self.is_staff or self.is_superuser

    @property
    def is_farmer_user(self):
        return self.user_type == 'farmer'
