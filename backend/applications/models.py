from django.db import models
from users.models import CustomUser

class SellerApplication(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('declined', 'Declined'),
    ]
    
    user = models.OneToOneField(CustomUser, on_delete=models.CASCADE, related_name='seller_application')
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='Pending')
    decline_reason = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'seller_application'
    
    def __str__(self):
        return f"{self.user.email} - {self.status}"