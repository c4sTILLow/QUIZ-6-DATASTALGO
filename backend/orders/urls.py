from django.urls import path
from .views import (create_order_view, user_order_history_view, paypal_create_order_view, paypal_capture_order_view)

urlpatterns = [
    path('create/', create_order_view, name='create_order'),
    path('history/', user_order_history_view, name='order_history'),
    path('paypal/create-order/', paypal_create_order_view, name='paypal_create_order'),
    path('paypal/capture-order/', paypal_capture_order_view, name='paypal_capture_order'),
]