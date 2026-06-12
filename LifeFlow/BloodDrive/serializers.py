from datetime import timedelta
from rest_framework import serializers
from dj_rest_auth.registration.serializers import RegisterSerializer
from .models import (
    Appointment, BloodCenter, User, Website_info, Coupon,
    DonationDrive, DriveSignup, Story, EmergencyAlert, DonorPin, ContactMessage,
)


class UserSerializer(serializers.ModelSerializer):
    donationCount = serializers.IntegerField(source='times_donated', read_only=True)
    badges_list = serializers.SerializerMethodField()
    nextEligibleDate = serializers.SerializerMethodField()
    litersContributed = serializers.SerializerMethodField()
    livesSaved = serializers.SerializerMethodField()
    joinDate = serializers.DateTimeField(source='date_joined', read_only=True)

    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'password', 'times_donated', 'donationCount',
            'time_since_last', 'nextEligibleDate', 'experience', 'badges',
            'badges_list', 'blood_type', 'phone_number', 'gender', 'donor_id',
            'emergency_contact', 'preferred_language', 'notifications_enabled',
            'litersContributed', 'livesSaved', 'joinDate',
        ]
        extra_kwargs = {'password': {'write_only': True}}

    def get_badges_list(self, obj):
        if not obj.badges:
            return []
        return [b.strip() for b in obj.badges.split(',') if b.strip()]

    def get_nextEligibleDate(self, obj):
        if not obj.time_since_last:
            return None
        eligible = obj.time_since_last + timedelta(days=90)
        return eligible.isoformat()

    def get_litersContributed(self, obj):
        return round(obj.times_donated * 0.5, 1)

    def get_livesSaved(self, obj):
        return obj.times_donated * 3

    def create(self, validated_data):
        password = validated_data.pop('password', None)
        user = User(**validated_data)
        if password:
            user.set_password(password)
        user.save()
        return user


class UserProfileUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'blood_type', 'phone_number', 'gender', 'emergency_contact',
            'preferred_language', 'notifications_enabled',
        ]


class CustomRegisterSerializer(RegisterSerializer):
    blood_type = serializers.CharField(required=False, default="O+")
    phone_number = serializers.CharField(required=False, default="")

    def save(self, request):
        user = super().save(request)
        user.blood_type = self.validated_data.get('blood_type', 'O+')
        user.phone_number = self.validated_data.get('phone_number', '')
        user.save()
        return user


class BloodCenterSerializer(serializers.ModelSerializer):
    stock_levels = serializers.SerializerMethodField()

    class Meta:
        model = BloodCenter
        fields = [
            'id', 'name', 'email', 'address', 'phone', 'hours',
            'latitude', 'longitude', 'wait_time_minutes', 'stock_levels',
        ]

    def get_stock_levels(self, obj):
        return {
            'O+': obj.stock_o_positive, 'O-': obj.stock_o_negative,
            'A+': obj.stock_a_positive, 'A-': obj.stock_a_negative,
            'B+': obj.stock_b_positive, 'B-': obj.stock_b_negative,
            'AB+': obj.stock_ab_positive, 'AB-': obj.stock_ab_negative,
        }


class AppointmentSerializer(serializers.ModelSerializer):
    center_name = serializers.CharField(source='center.name', read_only=True)
    center_address = serializers.CharField(source='center.address', read_only=True)
    date = serializers.DateTimeField(source='start_time', read_only=True)
    bloodType = serializers.CharField(source='user.blood_type', read_only=True)

    class Meta:
        model = Appointment
        fields = [
            'id', 'user', 'center', 'center_name', 'center_address',
            'booked', 'start_time', 'end_time', 'date', 'donation_type',
            'reward', 'status', 'hemoglobin', 'blood_pressure_systolic',
            'blood_pressure_diastolic', 'liters_donated', 'bloodType',
        ]


class CouponSerializer(serializers.ModelSerializer):
    label = serializers.SerializerMethodField()

    class Meta:
        model = Coupon
        fields = ['coupon_val', 'label']

    def get_label(self, obj):
        return obj.get_coupon_val_display()


class DonationDriveSerializer(serializers.ModelSerializer):
    progress_percent = serializers.SerializerMethodField()

    class Meta:
        model = DonationDrive
        fields = [
            'id', 'organization', 'title', 'description', 'goal',
            'current_signups', 'progress_percent', 'start_date', 'end_date',
            'location', 'blood_types_needed', 'active',
        ]

    def get_progress_percent(self, obj):
        if obj.goal <= 0:
            return 0
        return min(100, round((obj.current_signups / obj.goal) * 100))


class StorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Story
        fields = [
            'id', 'author_name', 'role', 'title', 'content',
            'blood_type', 'approved', 'created_at',
        ]


class EmergencyAlertSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmergencyAlert
        fields = [
            'id', 'hospital_name', 'blood_type', 'units_needed',
            'location', 'latitude', 'longitude', 'urgency', 'active', 'created_at',
        ]


class DonorPinSerializer(serializers.ModelSerializer):
    class Meta:
        model = DonorPin
        fields = ['id', 'blood_type', 'latitude', 'longitude', 'available', 'last_updated']


class WebsiteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Website_info
        fields = []


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'topic', 'message', 'created_at']
        read_only_fields = ['id', 'created_at']
