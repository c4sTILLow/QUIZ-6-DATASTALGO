from rest_framework import serializers
from .models import SubscriptionTier, UserSubscription
from users.serializers import UserSerializer

class SubscriptionTierSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubscriptionTier
        fields = ['id', 'name', 'price', 'max_usage']

class UserSubscriptionSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    tier = SubscriptionTierSerializer(read_only=True)
    tier_id = serializers.IntegerField(write_only=True, required=False)
    
    class Meta:
        model = UserSubscription
        fields = ['id', 'user', 'tier', 'tier_id', 'usage_left', 'is_active', 'subscribed_at', 'paypal_subscription_id']
        read_only_fields = ['id', 'user', 'usage_left', 'subscribed_at']