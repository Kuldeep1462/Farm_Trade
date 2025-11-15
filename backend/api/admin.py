"""
Admin configuration for the Farmtech application.
"""
from django.contrib import admin
from .models import Farmer, LandParcel, Crop, Scheme, SchemeApplication


@admin.register(Farmer)
class FarmerAdmin(admin.ModelAdmin):
    list_display = ['farmer_id', 'first_name', 'last_name', 'phone_number', 'date_joined']
    search_fields = ['first_name', 'last_name', 'phone_number']
    list_filter = ['date_joined']


@admin.register(LandParcel)
class LandParcelAdmin(admin.ModelAdmin):
    list_display = ['parcel_id', 'farmer', 'area_in_hectares', 'soil_type']
    search_fields = ['parcel_id', 'farmer__first_name', 'farmer__last_name']
    list_filter = ['soil_type']


@admin.register(Crop)
class CropAdmin(admin.ModelAdmin):
    list_display = ['crop_name', 'land_parcel', 'sowing_date', 'harvest_date', 'yield_in_tonnes']
    search_fields = ['crop_name', 'land_parcel__parcel_id']
    list_filter = ['crop_name', 'sowing_date']


@admin.register(Scheme)
class SchemeAdmin(admin.ModelAdmin):
    list_display = ['scheme_name', 'launch_date']
    search_fields = ['scheme_name', 'description']
    list_filter = ['launch_date']


@admin.register(SchemeApplication)
class SchemeApplicationAdmin(admin.ModelAdmin):
    list_display = ['farmer', 'scheme', 'application_date', 'status']
    search_fields = ['farmer__first_name', 'farmer__last_name', 'scheme__scheme_name']
    list_filter = ['status', 'application_date']
