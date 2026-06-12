from django.db import models
from django.contrib.auth.models import AbstractUser
import uuid


class Coupon(models.Model):
    COUPONS_OPS = (
        ("JAVA", "Java House KES 500 voucher"),
        ("NAIVAS", "Naivas KES 300 shopping voucher"),
        ("CARREFOUR", "Carrefour Kenya KES 400 voucher"),
        ("ARTCAFE", "Artcaffe KES 600 meal voucher"),
    )
    coupon_val = models.CharField(max_length=100, choices=COUPONS_OPS)


class User(AbstractUser):
    BLOOD_TYPES = (
        ("O+", "O+"), ("O-", "O-"), ("A+", "A+"), ("A-", "A-"),
        ("B+", "B+"), ("B-", "B-"), ("AB+", "AB+"), ("AB-", "AB-"),
    )
    LANGUAGE_CHOICES = (
        ("en", "English"), ("sw", "Kiswahili"), ("es", "Español"), ("hi", "हिन्दी"), ("fr", "Français"),
    )

    username = models.CharField(max_length=20, unique=True)
    password = models.CharField(max_length=40)
    email = models.EmailField(max_length=254)
    times_donated = models.IntegerField(default=0)
    time_since_last = models.DateField(null=True, blank=True)
    experience = models.IntegerField(default=0)
    badges = models.CharField(blank=True, max_length=500)
    blood_type = models.CharField(max_length=3, choices=BLOOD_TYPES, blank=True, default="O+")
    phone_number = models.CharField(max_length=20, blank=True, default="")
    gender = models.CharField(max_length=20, blank=True, default="")
    donor_id = models.CharField(max_length=20, unique=True, blank=True, null=True)
    emergency_contact = models.CharField(max_length=100, blank=True, default="")
    preferred_language = models.CharField(max_length=5, choices=LANGUAGE_CHOICES, default="en")
    notifications_enabled = models.BooleanField(default=True)

    REQUIRED_FIELDS = ['password', 'email']

    def save(self, *args, **kwargs):
        if not self.donor_id:
            self.donor_id = f"BD-{uuid.uuid4().hex[:8].upper()}"
        super().save(*args, **kwargs)


class BloodCenter(models.Model):
    name = models.CharField(max_length=50, unique=True)
    email = models.EmailField(max_length=254)
    address = models.CharField(max_length=250)
    phone = models.CharField(max_length=20, blank=True, default="")
    hours = models.CharField(max_length=100, blank=True, default="Mon-Fri 8AM-6PM")
    latitude = models.FloatField(default=-1.2864)
    longitude = models.FloatField(default=36.8172)
    stock_o_positive = models.IntegerField(default=50)
    stock_o_negative = models.IntegerField(default=20)
    stock_a_positive = models.IntegerField(default=40)
    stock_a_negative = models.IntegerField(default=15)
    stock_b_positive = models.IntegerField(default=30)
    stock_b_negative = models.IntegerField(default=10)
    stock_ab_positive = models.IntegerField(default=15)
    stock_ab_negative = models.IntegerField(default=8)
    wait_time_minutes = models.IntegerField(default=30)


class Appointment(models.Model):
    DONATION_TYPE = (
        ("BLD", "Blood"),
        ("PLS", "Plasma")
    )
    STATUS_CHOICES = (
        ("scheduled", "Scheduled"),
        ("completed", "Completed"),
        ("cancelled", "Cancelled"),
    )

    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    center = models.ForeignKey(BloodCenter, on_delete=models.CASCADE)
    booked = models.BooleanField()
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    donation_type = models.CharField(max_length=10, choices=DONATION_TYPE)
    reward = models.IntegerField()
    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default="scheduled")
    hemoglobin = models.FloatField(null=True, blank=True)
    blood_pressure_systolic = models.IntegerField(null=True, blank=True)
    blood_pressure_diastolic = models.IntegerField(null=True, blank=True)
    liters_donated = models.FloatField(default=0.5)


class DonationDrive(models.Model):
    organization = models.CharField(max_length=100)
    title = models.CharField(max_length=150)
    description = models.TextField(blank=True)
    goal = models.IntegerField(default=50)
    current_signups = models.IntegerField(default=0)
    start_date = models.DateField()
    end_date = models.DateField()
    location = models.CharField(max_length=200)
    blood_types_needed = models.CharField(max_length=50, default="All types")
    active = models.BooleanField(default=True)


class DriveSignup(models.Model):
    drive = models.ForeignKey(DonationDrive, on_delete=models.CASCADE, related_name="signups")
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    signed_up_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('drive', 'user')


class Story(models.Model):
    ROLE_CHOICES = (("donor", "Donor"), ("recipient", "Recipient"))
    author_name = models.CharField(max_length=100)
    role = models.CharField(max_length=10, choices=ROLE_CHOICES)
    title = models.CharField(max_length=200)
    content = models.TextField()
    blood_type = models.CharField(max_length=3, blank=True, default="")
    approved = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)


class EmergencyAlert(models.Model):
    URGENCY_CHOICES = (("critical", "Critical"), ("high", "High"), ("moderate", "Moderate"))
    hospital_name = models.CharField(max_length=150)
    blood_type = models.CharField(max_length=3)
    units_needed = models.IntegerField(default=1)
    location = models.CharField(max_length=200)
    latitude = models.FloatField(default=-1.2864)
    longitude = models.FloatField(default=36.8172)
    urgency = models.CharField(max_length=10, choices=URGENCY_CHOICES, default="critical")
    active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)


class DonorPin(models.Model):
    """Anonymous donor availability pins for emergency map."""
    blood_type = models.CharField(max_length=3)
    latitude = models.FloatField()
    longitude = models.FloatField()
    available = models.BooleanField(default=True)
    last_updated = models.DateTimeField(auto_now=True)


class Website_info(models.Model):
    pass


class ContactMessage(models.Model):
    TOPIC_CHOICES = (
        ('general', 'General inquiry'),
        ('donation', 'Donation questions'),
        ('drive', 'Host a donation drive'),
        ('technical', 'Technical support'),
        ('partnership', 'Partnership & hospitals'),
    )
    name = models.CharField(max_length=120)
    email = models.EmailField()
    topic = models.CharField(max_length=20, choices=TOPIC_CHOICES)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    resolved = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} — {self.topic}"
