"""
Serializers for the Farmtech API.
"""
from rest_framework import serializers
from .models import Farmer, LandParcel, Crop, Scheme, SchemeApplication


class CropSerializer(serializers.ModelSerializer):
    """
    Serializer for Crop model.
    """
    class Meta:
        model = Crop
        fields = ['id', 'land_parcel', 'crop_name', 'sowing_date', 'harvest_date', 'yield_in_tonnes']


class LandParcelSerializer(serializers.ModelSerializer):
    """
    Serializer for LandParcel model with nested crops.
    """
    crops = CropSerializer(many=True, read_only=True)

    class Meta:
        model = LandParcel
        fields = ['id', 'farmer', 'parcel_id', 'location_gis', 'area_in_hectares', 'soil_type', 'crops']


class FarmerSerializer(serializers.ModelSerializer):
    """
    Serializer for Farmer model with nested land parcels.
    """
    land_parcels = LandParcelSerializer(many=True, read_only=True)

    class Meta:
        model = Farmer
        fields = ['farmer_id', 'first_name', 'last_name', 'phone_number', 'address', 'date_joined', 'land_parcels']
        read_only_fields = ['farmer_id', 'date_joined']


class SchemeSerializer(serializers.ModelSerializer):
    """
    Serializer for Scheme model.
    """
    class Meta:
        model = Scheme
        fields = ['id', 'scheme_name', 'description', 'eligibility_criteria', 'launch_date', 'last_date']


class SchemeApplicationSerializer(serializers.ModelSerializer):
    """
    Serializer for SchemeApplication model.
    """
    farmer_name = serializers.SerializerMethodField()
    scheme_name = serializers.SerializerMethodField()

    class Meta:
        model = SchemeApplication
        fields = ['id', 'farmer', 'farmer_name', 'scheme', 'scheme_name', 'application_date', 'status', 'notes']
        read_only_fields = ['application_date']

    def get_farmer_name(self, obj):
        return f"{obj.farmer.first_name} {obj.farmer.last_name}"

    def get_scheme_name(self, obj):
        return obj.scheme.scheme_name
