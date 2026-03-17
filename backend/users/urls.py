from django.urls import path
from .views import MyTokenObtainPairView, register_view, user_profile_view, admin_user_list_view

urlpatterns = [
    path('login/', MyTokenObtainPairView.as_view(), name='login'),
    path('register/', register_view, name='register'),
    path('profile/', user_profile_view, name='profile'),
    path('admin/users/', admin_user_list_view, name='admin_users'),
]