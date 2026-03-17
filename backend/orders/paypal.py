import requests
from decimal import Decimal
from decouple import config
import logging

logger = logging.getLogger(__name__)

class PayPalAPI:
    def __init__(self):
        self.client_id = config('PAYPAL_CLIENT_ID', default='')
        self.secret_key = config('PAYPAL_SECRET_KEY', default='')
        self.mode = config('PAYPAL_MODE', default='sandbox')
        
        if not self.client_id or not self.secret_key:
            raise ValueError('PAYPAL_CLIENT_ID and PAYPAL_SECRET_KEY must be set in .env')
        
        if self.mode == 'sandbox':
            self.base_url = 'https://api.sandbox.paypal.com'
        else:
            self.base_url = 'https://api.paypal.com'
        
        self.access_token = None
        logger.info(f'PayPalAPI initialized for {self.mode} mode')
    
    def get_access_token(self):
        auth = (self.client_id, self.secret_key)
        headers = {'Accept': 'application/json'}
        data = {'grant_type': 'client_credentials'}
        
        try:
            logger.info(f'Requesting PayPal access token from {self.base_url}')
            response = requests.post(
                f'{self.base_url}/v1/oauth2/token',
                auth=auth,
                headers=headers,
                data=data,
                timeout=10
            )
            response.raise_for_status()
            self.access_token = response.json()['access_token']
            logger.info('Successfully obtained PayPal access token')
            return self.access_token
        except requests.exceptions.RequestException as e:
            logger.error(f'PayPal token request failed: {str(e)}')
            raise Exception(f'Failed to get PayPal access token: {str(e)}')
    
    def create_order(self, service_name, amount, currency='USD'):
        if not self.access_token:
            self.get_access_token()
        
        headers = {
            'Content-Type': 'application/json',
            'Authorization': f'Bearer {self.access_token}'
        }
        
        payload = {
            'intent': 'CAPTURE',
            'purchase_units': [
                {
                    'description': service_name,
                    'amount': {
                        'currency_code': currency,
                        'value': str(amount)
                    }
                }
            ],
            'payer': {},
            'application_context': {
                'return_url': config('PAYPAL_RETURN_URL', default='http://localhost:3000/payment-success'),
                'cancel_url': config('PAYPAL_CANCEL_URL', default='http://localhost:3000/payment-cancel')
            }
        }
        
        try:
            logger.info(f'Creating PayPal order for service: {service_name}, amount: {amount}')
            response = requests.post(
                f'{self.base_url}/v2/checkout/orders',
                json=payload,
                headers=headers,
                timeout=10
            )
            response.raise_for_status()
            result = response.json()
            logger.info(f'PayPal order created successfully: {result.get("id")}')
            return result
        except requests.exceptions.RequestException as e:
            logger.error(f'PayPal order creation failed: {str(e)}')
            raise Exception(f'Failed to create PayPal order: {str(e)}')
    
    def capture_order(self, order_id):
        if not self.access_token:
            self.get_access_token()
        
        headers = {
            'Content-Type': 'application/json',
            'Authorization': f'Bearer {self.access_token}'
        }
        
        try:
            response = requests.post(
                f'{self.base_url}/v2/checkout/orders/{order_id}/capture',
                headers=headers
            )
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            raise Exception(f'Failed to capture PayPal order: {str(e)}')
    
    def create_subscription(self, plan_id):
        if not self.access_token:
            self.get_access_token()
        
        headers = {
            'Content-Type': 'application/json',
            'Authorization': f'Bearer {self.access_token}'
        }
        
        payload = {
            'plan_id': plan_id,
            'subscriber': {
                'name': {
                    'given_name': 'Customer'
                },
                'email_address': 'customer@example.com'
            },
            'application_context': {
                'return_url': config('PAYPAL_RETURN_URL', default='http://localhost:3000/subscription-success'),
                'cancel_url': config('PAYPAL_CANCEL_URL', default='http://localhost:3000/subscription-cancel')
            }
        }
        
        try:
            response = requests.post(
                f'{self.base_url}/v1/billing/subscriptions',
                json=payload,
                headers=headers
            )
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            raise Exception(f'Failed to create PayPal subscription: {str(e)}')