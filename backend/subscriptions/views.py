from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from .models import SubscriptionTier, UserSubscription
from .serializers import SubscriptionTierSerializer, UserSubscriptionSerializer
from orders.paypal import PayPalAPI
from decouple import config

paypal_api = PayPalAPI()

@api_view(['GET'])
@permission_classes([AllowAny])
def subscription_tiers_view(request):
    tiers = SubscriptionTier.objects.all()
    serializer = SubscriptionTierSerializer(tiers, many=True)
    return Response(serializer.data)

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def user_subscription_view(request):
    try:
        subscription = UserSubscription.objects.get(user=request.user)
    except UserSubscription.DoesNotExist:
        subscription = None
    
    if request.method == 'GET':
        if subscription:
            serializer = UserSubscriptionSerializer(subscription)
            return Response(serializer.data)
        return Response({'message': 'No active subscription'}, status=status.HTTP_404_NOT_FOUND)
    
    elif request.method == 'POST':
        tier_id = request.data.get('tier_id')
        paypal_subscription_id = request.data.get('paypal_subscription_id')
        
        if not tier_id or not paypal_subscription_id:
            return Response({'error': 'tier_id and paypal_subscription_id required'}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            tier = SubscriptionTier.objects.get(pk=tier_id)
        except SubscriptionTier.DoesNotExist:
            return Response({'error': 'Tier not found'}, status=status.HTTP_404_NOT_FOUND)
        
        if subscription:
            subscription.tier = tier
            subscription.usage_left = tier.max_usage
            subscription.is_active = True
            subscription.paypal_subscription_id = paypal_subscription_id
            subscription.save()
        else:
            subscription = UserSubscription.objects.create(
                user=request.user,
                tier=tier,
                usage_left=tier.max_usage,
                is_active=True,
                paypal_subscription_id=paypal_subscription_id
            )
        
        serializer = UserSubscriptionSerializer(subscription)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_paypal_subscription_view(request):
    tier_id = request.data.get('tier_id')

    if not tier_id:
        return Response({'error': 'tier_id is required'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        tier = SubscriptionTier.objects.get(pk=tier_id)
    except SubscriptionTier.DoesNotExist:
        return Response({'error': 'Tier not found'}, status=status.HTTP_404_NOT_FOUND)

    plan_id = config('PAYPAL_SUBSCRIPTION_PLAN_ID', default=None)
    if not plan_id:
        return Response({'error': 'PayPal subscription plan not configured'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    try:
        subscription = paypal_api.create_subscription(plan_id)

        approval_url = None
        for link in subscription.get('links', []):
            if link.get('rel') == 'approve':
                approval_url = link.get('href')
                break

        if not approval_url:
            return Response({'error': 'Failed to get PayPal approval URL'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        return Response(
            {
                'paypal_subscription_id': subscription.get('id'),
                'approval_url': approval_url,
                'tier': SubscriptionTierSerializer(tier).data,
            },
            status=status.HTTP_201_CREATED,
        )
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_subscriptions_list_view(request):
    if request.user.role != 'Admin':
        return Response({'error': 'Only admin can access this'}, status=status.HTTP_403_FORBIDDEN)
    
    subscriptions = UserSubscription.objects.filter(is_active=True)
    serializer = UserSubscriptionSerializer(subscriptions, many=True)
    return Response(serializer.data)