"""
Authentication views for login and user management.
"""
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from .models import User


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """
    Handle login for both farmers and admins.
    """
    username = request.data.get('username')
    password = request.data.get('password')
    user_type = request.data.get('user_type', 'farmer')  # 'farmer' or 'admin'

    if not username or not password:
        return Response(
            {'error': 'Please provide both username and password'},
            status=status.HTTP_400_BAD_REQUEST
        )

    user = authenticate(username=username, password=password)

    if not user:
        return Response(
            {'error': 'Invalid credentials'},
            status=status.HTTP_401_UNAUTHORIZED
        )

    # Check if user type matches
    if user_type == 'admin' and not user.is_admin_user:
        return Response(
            {'error': 'You do not have admin privileges'},
            status=status.HTTP_403_FORBIDDEN
        )

    # Get or create token
    token, _ = Token.objects.get_or_create(user=user)

    return Response({
        'token': token.key,
        'user_id': user.id,
        'username': user.username,
        'user_type': user.user_type,
        'is_admin': user.is_admin_user,
        'is_farmer': user.is_farmer_user,
        'farmer_id': user.farmer_profile.farmer_id if hasattr(user, 'farmer_profile') and user.farmer_profile else None,
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def register_farmer(request):
    """
    Register a new farmer user.
    """
    username = request.data.get('username')
    password = request.data.get('password')
    email = request.data.get('email')
    first_name = request.data.get('first_name')
    last_name = request.data.get('last_name')
    phone_number = request.data.get('phone_number')

    if not all([username, password, first_name, last_name, phone_number]):
        return Response(
            {'error': 'All fields are required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Check if username already exists
    if User.objects.filter(username=username).exists():
        return Response(
            {'error': 'Username already exists'},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Create user
    user = User.objects.create_user(
        username=username,
        password=password,
        email=email,
        first_name=first_name,
        last_name=last_name,
        user_type='farmer',
        phone_number=phone_number
    )

    # Create token
    token = Token.objects.create(user=user)

    return Response({
        'token': token.key,
        'user_id': user.id,
        'username': user.username,
        'user_type': user.user_type,
        'message': 'Farmer account created successfully'
    }, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_view(request):
    """
    Logout user by deleting their token.
    """
    try:
        request.user.auth_token.delete()
        return Response({'message': 'Successfully logged out'})
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user(request):
    """
    Get current logged-in user details.
    """
    user = request.user
    return Response({
        'user_id': user.id,
        'username': user.username,
        'email': user.email,
        'first_name': user.first_name,
        'last_name': user.last_name,
        'user_type': user.user_type,
        'is_admin': user.is_admin_user,
        'is_farmer': user.is_farmer_user,
        'phone_number': user.phone_number,
        'farmer_id': user.farmer_profile.farmer_id if hasattr(user, 'farmer_profile') and user.farmer_profile else None,
    })
