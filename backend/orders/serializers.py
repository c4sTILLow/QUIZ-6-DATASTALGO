from rest_framework import serializers
from .models import Order
from services.serializers import ServiceSerializer
from users.serializers import UserSerializer

class OrderSerializer(serializers.ModelSerializer):
    buyer = UserSerializer(read_only=True)
    service = ServiceSerializer(read_only=True)
    service_id = serializers.IntegerField(write_only=True, required=False)
    
    class Meta:
        model = Order
        fields = ['id', 'buyer', 'service', 'service_id', 'paypal_transaction_id', 'price_paid', 'date_purchased']
        read_only_fields = ['id', 'buyer', 'date_purchased']