from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import SellerApplication
from users.models import CustomUser
from .serializers import SellerApplicationSerializer
import uuid

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_application_view(request):
    user = request.user
    
    if SellerApplication.objects.filter(user=user).exists():
        return Response({'error': 'You have already applied'}, status=status.HTTP_400_BAD_REQUEST)
    
    application = SellerApplication.objects.create(user=user, status='Pending')
    serializer = SellerApplicationSerializer(application)
    return Response(serializer.data, status=status.HTTP_201_CREATED)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_applications_view(request):
    if request.user.role != 'Admin':
        return Response({'error': 'Only admin can access this'}, status=status.HTTP_403_FORBIDDEN)
    
    applications = SellerApplication.objects.all()
    serializer = SellerApplicationSerializer(applications, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def approve_application_view(request, pk):
    if request.user.role != 'Admin':
        return Response({'error': 'Only admin can access this'}, status=status.HTTP_403_FORBIDDEN)
    
    try:
        application = SellerApplication.objects.get(pk=pk)
    except SellerApplication.DoesNotExist:
        return Response({'error': 'Application not found'}, status=status.HTTP_404_NOT_FOUND)
    
    merchant_id = f"MERCHANT_{uuid.uuid4().hex[:8].upper()}"
    
    application.user.role = 'Seller'
    application.user.merchant_id = merchant_id
    application.user.save()
    
    application.status = 'Approved'
    application.save()
    
    serializer = SellerApplicationSerializer(application)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def decline_application_view(request, pk):
    if request.user.role != 'Admin':
        return Response({'error': 'Only admin can access this'}, status=status.HTTP_403_FORBIDDEN)
    
    try:
        application = SellerApplication.objects.get(pk=pk)
    except SellerApplication.DoesNotExist:
        return Response({'error': 'Application not found'}, status=status.HTTP_404_NOT_FOUND)
    
    reason = request.data.get('decline_reason', '')
    if not reason:
        return Response({'error': 'Decline reason is required'}, status=status.HTTP_400_BAD_REQUEST)
    
    application.status = 'Declined'
    application.decline_reason = reason
    application.save()
    
    serializer = SellerApplicationSerializer(application)
    return Response(serializer.data)