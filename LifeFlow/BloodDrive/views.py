from datetime import date, datetime, timedelta
import random
from django.db.models import Q
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import JSONParser
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from BloodDrive.models import (
    User, BloodCenter, Coupon, Appointment,
    DonationDrive, DriveSignup, Story, EmergencyAlert, DonorPin, ContactMessage,
)
from BloodDrive.serializers import (
    UserSerializer, BloodCenterSerializer, AppointmentSerializer,
    CouponSerializer, UserProfileUpdateSerializer,
    DonationDriveSerializer, StorySerializer, EmergencyAlertSerializer,
    DonorPinSerializer, ContactMessageSerializer,
)
import http.client
from base64 import b64encode


MILESTONE_BADGES = {
    1: "first_drop",
    5: "hero_five",
    10: "lifesaver_ten",
    25: "champion_twentyfive",
}


def compute_user_stats(user):
    data = UserSerializer(user).data
    return data


class GetCurrentUser(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, format=None):
        return Response(compute_user_stats(request.user))

    def post(self, request, format=None):
        return Response(status=status.HTTP_400_BAD_REQUEST)


class GetUserByPk(APIView):
    permission_classes = [AllowAny]

    def get(self, request, pk):
        try:
            user = User.objects.get(id=pk)
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=404)
        return Response(compute_user_stats(user))

    def post(self, request, format=None):
        return Response(status=status.HTTP_400_BAD_REQUEST)


class CreateUser(APIView):
    permission_classes = [AllowAny]

    def get(self, request, format=None):
        return Response(status=status.HTTP_400_BAD_REQUEST)

    def post(self, request, format=None):
        data = JSONParser().parse(request)
        serializer = UserSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            user = User.objects.get(username=data['username'])
            return Response(compute_user_stats(user), status=201)
        return Response(serializer.errors, status=400)


class UpdateUserProfile(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request):
        serializer = UserProfileUpdateSerializer(
            request.user, data=JSONParser().parse(request), partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(compute_user_stats(request.user))
        return Response(serializer.errors, status=400)


class UpdateUserAfterDonation(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        data = JSONParser().parse(request)
        try:
            model = User.objects.get(username=pk)
        except User.DoesNotExist:
            return Response(status=status.HTTP_400_BAD_REQUEST)

        if "times_donated" in data:
            data["times_donated"] = model.times_donated + 1
            badge_key = MILESTONE_BADGES.get(data["times_donated"])
            if badge_key and badge_key not in (model.badges or ""):
                data["badges"] = (model.badges + "," + badge_key) if model.badges else badge_key
        if "experience" in data:
            data["experience"] = model.experience + data["experience"]
        if "time_since_last" in data:
            raw = data["time_since_last"]
            if raw[-1] == 'Z':
                raw = raw[0:len(raw) - 1]
            if raw.find("T") != -1:
                raw = raw[0:raw.find("T")]
            data["time_since_last"] = date.fromisoformat(raw)
        if "badges" in data and "times_donated" not in data:
            data["badges"] = model.badges + "," + data["badges"] if model.badges else data["badges"]

        serializer = UserSerializer(model, data=data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(compute_user_stats(model))
        return Response(serializer.errors, status=400)


class CreateBloodCenter(APIView):
    permission_classes = [AllowAny]

    def get(self, request, format=None):
        return Response(status=status.HTTP_400_BAD_REQUEST)

    def post(self, request, format=None):
        data = JSONParser().parse(request)
        serializer = BloodCenterSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class ListBloodCenters(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        query = request.GET.get('q', '').strip()
        centers = BloodCenter.objects.all()
        if query:
            centers = centers.filter(
                Q(name__icontains=query) | Q(address__icontains=query)
            )
        serializer = BloodCenterSerializer(centers, many=True)
        return Response(serializer.data)


class CreateAppointment(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        return Response(status=status.HTTP_400_BAD_REQUEST)

    def post(self, request, pk):
        data = JSONParser().parse(request)
        try:
            center = BloodCenter.objects.get(name=pk)
        except BloodCenter.DoesNotExist:
            return Response({'error': 'Center not found'}, status=400)

        data["user"] = request.user.pk
        data["center"] = center.pk
        data["start_time"] = datetime.fromisoformat(data["start_time"])
        data["end_time"] = datetime.fromisoformat(data["end_time"])
        data["reward"] = random.randrange(30, 50, 1)
        serializer = AppointmentSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class DeleteAppointment(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        Appointment.objects.filter(id=pk, user=request.user).delete()
        return Response(status=status.HTTP_200_OK)


class GetAppointmentsByUser(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, format=None):
        appointments = Appointment.objects.filter(user=request.user.pk).order_by('-start_time')
        serializer = AppointmentSerializer(appointments, many=True)
        return Response(serializer.data)


class GetDonationHistory(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        completed = Appointment.objects.filter(
            user=request.user, status='completed'
        ).order_by('-start_time')
        scheduled = Appointment.objects.filter(
            user=request.user, status='scheduled'
        ).order_by('start_time')
        user_data = compute_user_stats(request.user)
        return Response({
            'history': AppointmentSerializer(completed, many=True).data,
            'upcoming': AppointmentSerializer(scheduled, many=True).data,
            'stats': {
                'totalDonations': user_data['donationCount'],
                'litersContributed': user_data['litersContributed'],
                'livesSaved': user_data['livesSaved'],
                'nextEligibleDate': user_data['nextEligibleDate'],
                'reminderEnabled': request.user.notifications_enabled,
            },
        })


class GetHealthInsights(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        donations = Appointment.objects.filter(
            user=request.user, status='completed'
        ).exclude(hemoglobin__isnull=True).order_by('start_time')
        readings = []
        for d in donations:
            readings.append({
                'date': d.start_time.date().isoformat(),
                'hemoglobin': d.hemoglobin,
                'systolic': d.blood_pressure_systolic,
                'diastolic': d.blood_pressure_diastolic,
            })
        if not readings:
            readings = [
                {'date': (date.today() - timedelta(days=90)).isoformat(), 'hemoglobin': 13.8, 'systolic': 118, 'diastolic': 76},
                {'date': (date.today() - timedelta(days=60)).isoformat(), 'hemoglobin': 14.1, 'systolic': 120, 'diastolic': 78},
                {'date': (date.today() - timedelta(days=30)).isoformat(), 'hemoglobin': 13.5, 'systolic': 116, 'diastolic': 74},
            ]
        latest = readings[-1] if readings else {}
        return Response({
            'readings': readings,
            'summary': {
                'latestHemoglobin': latest.get('hemoglobin'),
                'latestBloodPressure': f"{latest.get('systolic', '--')}/{latest.get('diastolic', '--')}",
                'totalSessions': len(readings),
            },
        })


class GetAppointmentsByCenter(APIView):
    permission_classes = [AllowAny]

    def get(self, request, pk):
        try:
            center = BloodCenter.objects.get(name=pk)
        except BloodCenter.DoesNotExist:
            return Response({'error': 'Center not found'}, status=400)
        serializer = AppointmentSerializer(
            Appointment.objects.filter(center=center), many=True
        )
        return Response(serializer.data)


class GetLeaderboard(APIView):
    permission_classes = [AllowAny]

    def get(self, request, format=None):
        users = User.objects.order_by("-experience")[:100]
        data = []
        for u in users:
            data.append({
                'username': u.username,
                'experience': u.experience,
                'times_donated': u.times_donated,
                'badges': u.badges,
            })
        return Response(data)


class CreateCoupon(APIView):
    permission_classes = [AllowAny]

    def post(self, request, format=None):
        data = JSONParser().parse(request)
        serializer = CouponSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class GetCoupons(APIView):
    permission_classes = [AllowAny]

    def get(self, request, format=None):
        serializer = CouponSerializer(Coupon.objects.all(), many=True)
        return Response(serializer.data)


class ListDonationDrives(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        drives = DonationDrive.objects.filter(active=True).order_by('-start_date')
        return Response(DonationDriveSerializer(drives, many=True).data)


class SignupDonationDrive(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        try:
            drive = DonationDrive.objects.get(pk=pk, active=True)
        except DonationDrive.DoesNotExist:
            return Response({'error': 'Drive not found'}, status=404)
        _, created = DriveSignup.objects.get_or_create(drive=drive, user=request.user)
        if created:
            drive.current_signups += 1
            drive.save()
        return Response(DonationDriveSerializer(drive).data)


class ListStories(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        stories = Story.objects.filter(approved=True).order_by('-created_at')
        return Response(StorySerializer(stories, many=True).data)

    def post(self, request):
        data = JSONParser().parse(request)
        if request.user.is_authenticated:
            data.setdefault('author_name', request.user.username)
        serializer = StorySerializer(data=data)
        if serializer.is_valid():
            story = serializer.save(approved=False)
            return Response(StorySerializer(story).data, status=201)
        return Response(serializer.errors, status=400)


class ListEmergencyAlerts(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        alerts = EmergencyAlert.objects.filter(active=True).order_by('-created_at')
        blood_type = request.GET.get('blood_type')
        if blood_type:
            alerts = alerts.filter(blood_type=blood_type)
        return Response(EmergencyAlertSerializer(alerts, many=True).data)


class ListDonorPins(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        pins = DonorPin.objects.filter(available=True)
        blood_type = request.GET.get('blood_type')
        if blood_type:
            pins = pins.filter(blood_type=blood_type)
        return Response(DonorPinSerializer(pins, many=True).data)


class GetImpactStats(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        total_donations = sum(u.times_donated for u in User.objects.all())
        total_donors = User.objects.filter(times_donated__gt=0).count()
        if request.user.is_authenticated:
            user = compute_user_stats(request.user)
            return Response({
                'platform': {
                    'totalDonations': total_donations,
                    'totalDonors': total_donors,
                    'livesSaved': total_donations * 3,
                },
                'personal': {
                    'donationCount': user['donationCount'],
                    'litersContributed': user['litersContributed'],
                    'livesSaved': user['livesSaved'],
                    'nextEligibleDate': user['nextEligibleDate'],
                    'badges_list': user['badges_list'],
                },
            })
        return Response({
            'platform': {
                'totalDonations': total_donations,
                'totalDonors': total_donors,
                'livesSaved': total_donations * 3,
            },
            'personal': None,
        })


class GetReminders(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        next_date = None
        days_until = None
        if user.time_since_last:
            next_date = user.time_since_last + timedelta(days=90)
            days_until = (next_date - date.today()).days
        return Response({
            'enabled': user.notifications_enabled,
            'nextEligibleDate': next_date.isoformat() if next_date else None,
            'daysUntilEligible': days_until,
            'isEligibleNow': days_until is not None and days_until <= 0,
            'message': (
                f"You are eligible to donate again on {next_date.strftime('%B %d, %Y')}."
                if next_date and days_until and days_until > 0
                else "You are eligible to donate now!" if not user.time_since_last or (days_until is not None and days_until <= 0)
                else "Schedule your first donation to start your journey."
            ),
        })


class SubmitContactMessage(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ContactMessageSerializer(data=JSONParser().parse(request))
        if serializer.is_valid():
            message = serializer.save()
            return Response(ContactMessageSerializer(message).data, status=201)
        return Response(serializer.errors, status=400)


class NcrApi(APIView):
    permission_classes = [AllowAny]

    def get(self, request, format=None):
        return Response(status=400)

    def post(self, request, format=None):
        conn = http.client.HTTPSConnection("gateway-staging.ncrcloud.com")
        userAndPass = b64encode(b"04aaf6cf-a10a-4524-ac23-f580b885c85b:password1234@").decode("ascii")
        headers = {
            'Authorization': 'Basic %s' % userAndPass,
            'accept': 'application/json',
            'content-type': 'application/json',
            'nep-organization': 'test-drive-d158b678ebb44d7091df3'
        }
        conn.request("POST", "/cdm/consumers", "{}", headers)
        res = conn.getresponse()
        data = res.read()
        return Response(data.decode("utf-8"), status=200)
