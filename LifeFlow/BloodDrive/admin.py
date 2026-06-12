from django.contrib import admin
from .models import (
    User, Coupon, BloodCenter, Appointment, DonationDrive,
    Story, EmergencyAlert, DonorPin, ContactMessage,
)

admin.site.register(User)
admin.site.register(Coupon)
admin.site.register(BloodCenter)
admin.site.register(Appointment)
admin.site.register(DonationDrive)
admin.site.register(Story)
admin.site.register(EmergencyAlert)
admin.site.register(DonorPin)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'topic', 'created_at', 'resolved')
    list_filter = ('topic', 'resolved', 'created_at')
    search_fields = ('name', 'email', 'message')
