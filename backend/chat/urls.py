from django.urls import path
from .views import chatbot_ask_view, chat_message_view

urlpatterns = [
    path('ask/', chatbot_ask_view, name='chatbot_ask'),
    path('message/', chat_message_view, name='chat_message'),
]