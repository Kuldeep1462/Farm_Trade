"""
URL configuration for the API app.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    FarmerViewSet,
    LandParcelViewSet,
    CropViewSet,
    SchemeViewSet,
    SchemeApplicationViewSet
)

router = DefaultRouter()
router.register(r'farmers', FarmerViewSet, basename='farmer')
router.register(r'land-parcels', LandParcelViewSet, basename='landparcel')
router.register(r'crops', CropViewSet, basename='crop')
router.register(r'schemes', SchemeViewSet, basename='scheme')
router.register(r'scheme-applications', SchemeApplicationViewSet, basename='schemeapplication')

urlpatterns = [
    path('', include(router.urls)),
]
