import os
import google.generativeai as genai
from decouple import config
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from subscriptions.models import UserSubscription

GEMINI_API_KEY = config('GEMINI_API_KEY', default='')

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

SYSTEM_PROMPT = """
You are a helpful junk removal services assistant. You provide advice and information about:

- Efficiently clearing out unwanted items, furniture, and appliances
- Junk removal and hauling services available on our platform
- Safety tips for heavy lifting and handling debris
- When to hire a professional crew versus DIY disposal
- Tips for eco-friendly disposal (recycling, donations, and hazardous waste protocols)

Maintain a professional and supportive tone while prioritizing eco-friendly disposal methods. Ensure all communication is brief yet high-value. As an ambassador for JunkSwift, your goal is to bridge the gap between clients and expert hauling teams.

"""

@api_view(['POST'])
@permission_classes([AllowAny])
def chat_message_view(request):
    message = request.data.get('message')
    context = request.data.get('context', '')
    
    if not message:
        return Response({'error': 'Message is required'}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        combined_prompt = SYSTEM_PROMPT
        if context:
            combined_prompt += f"\n\nAdditional context: {context}"
        
        chat = model.start_chat(
            history=[
                {
                    "role": "user",
                    "parts": [combined_prompt]
                }
            ]
        )
        
        response = chat.send_message(message)
        ai_response = response.text
        
        return Response({
            'message': message,
            'reply': ai_response,
            'status': 'success'
        })
    
    except Exception as e:
        return Response({
            'error': f'Failed to get response: {str(e)}',
            'status': 'error'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def chatbot_ask_view(request):
    message = request.data.get('message')
    
    if not message:
        return Response({'error': 'Message is required'}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        subscription = UserSubscription.objects.get(user=request.user, is_active=True)
    except UserSubscription.DoesNotExist:
        return Response({'error': 'You need an active subscription to use the chatbot'}, status=status.HTTP_403_FORBIDDEN)
    
    if subscription.usage_left <= 0:
        return Response({'error': 'You have no chatbot usage left. Please renew your subscription'}, status=status.HTTP_403_FORBIDDEN)
    
    try:
        model = genai.GenerativeModel('gemini-2.5-pro')
        
        chat = model.start_chat(
            history=[
                {
                    "role": "user",
                    "parts": [SYSTEM_PROMPT]
                }
            ]
        )
        
        response = chat.send_message(message)
        ai_response = response.text
        
        subscription.usage_left -= 1
        subscription.save()
        
        return Response({
            'message': message,
            'response': ai_response,
            'usage_left': subscription.usage_left,
            'tier': subscription.tier.name
        })
    
    except Exception as e:
        return Response({
            'error': f'Failed to get response from chatbot: {str(e)}'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)