from django.urls import path
from .views import ( subscription_tiers_view, user_subscription_view, admin_subscriptions_list_view, create_paypal_subscription_view, )

urlpatterns = [
    path('tiers/', subscription_tiers_view, name='tiers'),
    path('my-subscription/', user_subscription_view, name='user_subscription'),
    path('admin/list/', admin_subscriptions_list_view, name='admin_subscriptions'),
    path('paypal/create-subscription/', create_paypal_subscription_view, name='paypal_create_subscription'),
]