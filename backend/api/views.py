"""
Views for the Farmtech API.
"""
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Count
from .models import Farmer, LandParcel, Crop, Scheme, SchemeApplication
from .serializers import (
    FarmerSerializer,
    LandParcelSerializer,
    CropSerializer,
    SchemeSerializer,
    SchemeApplicationSerializer
)


class FarmerViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing Farmer records.
    Provides CRUD operations and statistics.
    """
    queryset = Farmer.objects.all()
    serializer_class = FarmerSerializer

    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """Get farmer statistics."""
        total_farmers = Farmer.objects.count()
        return Response({
            'total_farmers': total_farmers,
        })


class LandParcelViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing LandParcel records.
    """
    queryset = LandParcel.objects.all()
    serializer_class = LandParcelSerializer


class CropViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing Crop records.
    """
    queryset = Crop.objects.all()
    serializer_class = CropSerializer


class SchemeViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing Scheme records.
    """
    queryset = Scheme.objects.all()
    serializer_class = SchemeSerializer

    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """Get scheme statistics."""
        total_schemes = Scheme.objects.count()
        return Response({
            'total_schemes': total_schemes,
        })


class SchemeApplicationViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing SchemeApplication records.
    """
    queryset = SchemeApplication.objects.all()
    serializer_class = SchemeApplicationSerializer

    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """Get application statistics by status."""
        stats = SchemeApplication.objects.values('status').annotate(count=Count('status'))
        pending = sum(s['count'] for s in stats if s['status'] == 'Pending')
        approved = sum(s['count'] for s in stats if s['status'] == 'Approved')
        rejected = sum(s['count'] for s in stats if s['status'] == 'Rejected')
        
        return Response({
            'pending': pending,
            'approved': approved,
            'rejected': rejected,
            'total': pending + approved + rejected,
        })
