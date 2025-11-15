"""
Models for the Farmtech application.
"""
import uuid
from django.db import models


class Farmer(models.Model):
    """
    Represents a farmer in the system.
    """
    farmer_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    phone_number = models.CharField(max_length=15, unique=True)
    address = models.TextField()
    date_joined = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-date_joined']

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.phone_number})"


class LandParcel(models.Model):
    """
    Represents a land parcel owned by a farmer.
    """
    farmer = models.ForeignKey(Farmer, on_delete=models.CASCADE, related_name='land_parcels')
    parcel_id = models.CharField(max_length=50, unique=True)
    location_gis = models.CharField(max_length=200, help_text="GPS coordinates (lat,long)")
    area_in_hectares = models.DecimalField(max_digits=10, decimal_places=2)
    soil_type = models.CharField(max_length=100, blank=True, null=True)

    class Meta:
        ordering = ['parcel_id']

    def __str__(self):
        return f"{self.parcel_id} - {self.area_in_hectares} ha"


class Crop(models.Model):
    """
    Represents a crop grown on a land parcel.
    """
    land_parcel = models.ForeignKey(LandParcel, on_delete=models.CASCADE, related_name='crops')
    crop_name = models.CharField(max_length=100)
    sowing_date = models.DateField()
    harvest_date = models.DateField(null=True, blank=True)
    yield_in_tonnes = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)

    class Meta:
        ordering = ['-sowing_date']

    def __str__(self):
        return f"{self.crop_name} on {self.land_parcel.parcel_id}"


class Scheme(models.Model):
    """
    Represents an agricultural scheme or program.
    """
    scheme_name = models.CharField(max_length=200)
    description = models.TextField()
    eligibility_criteria = models.TextField()
    launch_date = models.DateField()
    last_date = models.DateField(null=True, blank=True, help_text="Last date to apply for the scheme")

    class Meta:
        ordering = ['-launch_date']

    def __str__(self):
        return self.scheme_name


class SchemeApplication(models.Model):
    """
    Tracks scheme applications by farmers.
    """
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected'),
    ]

    farmer = models.ForeignKey(Farmer, on_delete=models.CASCADE, related_name='applications')
    scheme = models.ForeignKey(Scheme, on_delete=models.CASCADE, related_name='applications')
    application_date = models.DateField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    notes = models.TextField(blank=True, null=True)

    class Meta:
        ordering = ['-application_date']
        unique_together = ['farmer', 'scheme']

    def __str__(self):
        return f"{self.farmer.first_name} {self.farmer.last_name} - {self.scheme.scheme_name} ({self.status})"
