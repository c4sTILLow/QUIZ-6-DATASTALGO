from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Order
from services.models import Service
from .serializers import OrderSerializer
from .paypal import PayPalAPI
import logging

logger = logging.getLogger(__name__)
paypal = PayPalAPI()

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_order_view(request):
    
    service_id = request.data.get('service_id')
    paypal_transaction_id = request.data.get('paypal_transaction_id')
    price_paid = request.data.get('price_paid')
    
    if not all([service_id, paypal_transaction_id, price_paid]):
        return Response({'error': 'Missing required fields'}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        service = Service.objects.get(pk=service_id)
    except Service.DoesNotExist:
        return Response({'error': 'Service not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if Order.objects.filter(paypal_transaction_id=paypal_transaction_id).exists():
        return Response({'error': 'This transaction has already been processed'}, status=status.HTTP_400_BAD_REQUEST)
    
    order = Order.objects.create(
        buyer=request.user,
        service=service,
        paypal_transaction_id=paypal_transaction_id,
        price_paid=price_paid
    )
    
    serializer = OrderSerializer(order)
    return Response(serializer.data, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def paypal_create_order_view(request):

    service_id = request.data.get('service_id')
    
    if not service_id:
        logger.warning('PayPal order creation attempted without service_id')
        return Response({'error': 'service_id is required'}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        service = Service.objects.get(pk=service_id)
        logger.info(f'Creating PayPal order for service: {service.service_name}')
    except Service.DoesNotExist:
        logger.error(f'Service not found: {service_id}')
        return Response({'error': 'Service not found'}, status=status.HTTP_404_NOT_FOUND)
    
    try:
        paypal_order = paypal.create_order(
            service_name=service.service_name,
            amount=float(service.price)
        )
        logger.info(f'PayPal order created: {paypal_order.get("id")}')
        return Response(paypal_order, status=status.HTTP_201_CREATED)
    except Exception as e:
        logger.error(f'PayPal order creation error: {str(e)}')
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def paypal_capture_order_view(request):
    order_id = request.data.get('order_id')
    service_id = request.data.get('service_id')
    
    if not order_id or not service_id:
        return Response({'error': 'Missing order_id or service_id'}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        service = Service.objects.get(pk=service_id)
        paypal_result = paypal.capture_order(order_id)
        
        if paypal_result.get('status') == 'COMPLETED':
            # Create order in database
            transaction_id = paypal_result['id']
            order = Order.objects.create(
                buyer=request.user,
                service=service,
                paypal_transaction_id=transaction_id,
                price_paid=service.price
            )
            serializer = OrderSerializer(order)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        else:
            return Response(
                {'error': 'Payment not completed'},
                status=status.HTTP_400_BAD_REQUEST
            )
    except Service.DoesNotExist:
        return Response({'error': 'Service not found'}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_order_history_view(request):
    orders = Order.objects.filter(buyer=request.user)
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)