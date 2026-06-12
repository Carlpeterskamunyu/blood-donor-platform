from datetime import date, timedelta
from django.core.management.base import BaseCommand
from BloodDrive.models import (
    BloodCenter, DonationDrive, Story, EmergencyAlert, DonorPin, Coupon,
)

# Nairobi-area coordinates (lat, lng)
NAIROBI_CBD = (-1.2864, 36.8172)


class Command(BaseCommand):
    help = 'Seed demo data for LifeFlow Kenya (Nairobi)'

    def handle(self, *args, **options):
        self.stdout.write('Seeding Kenya demo data...')

        # Remove legacy US demo centres not used in Kenya deployment
        BloodCenter.objects.exclude(
            name__in=[
                'Kenya Red Cross Society',
                'KNBTS Kenyatta Hospital',
                'Nairobi Hospital Blood Centre',
                'Aga Khan Blood Bank',
            ]
        ).delete()

        centers = [
            {
                'name': 'Kenya Red Cross Society',
                'email': 'info@kenyaredcross.org',
                'address': 'South C, Mombasa Road, Nairobi, Kenya',
                'phone': '+254 709 376 000',
                'hours': 'Mon-Sat 8AM-6PM EAT',
                'latitude': -1.3186,
                'longitude': 36.8356,
                'stock_o_positive': 14,
                'stock_o_negative': 4,
                'stock_a_positive': 20,
                'stock_a_negative': 6,
                'wait_time_minutes': 20,
            },
            {
                'name': 'KNBTS Kenyatta Hospital',
                'email': 'knbtscustomercare@knbts.go.ke',
                'address': 'Hospital Road, Kenyatta National Hospital, Nairobi',
                'phone': '+254 20 272 6300',
                'hours': 'Mon-Fri 8AM-5PM EAT',
                'latitude': -1.3015,
                'longitude': 36.8065,
                'stock_o_positive': 10,
                'stock_o_negative': 3,
                'stock_a_positive': 8,
                'stock_a_negative': 2,
                'wait_time_minutes': 40,
            },
            {
                'name': 'Nairobi Hospital Blood Centre',
                'email': 'bloodbank@nairobihospital.org',
                'address': 'Argwings Kodhek Road, Nairobi, Kenya',
                'phone': '+254 20 284 5000',
                'hours': 'Mon-Sat 7AM-6PM EAT',
                'latitude': -1.2921,
                'longitude': 36.7870,
                'stock_o_positive': 22,
                'stock_o_negative': 8,
                'stock_a_positive': 18,
                'stock_a_negative': 7,
                'wait_time_minutes': 25,
            },
            {
                'name': 'Aga Khan Blood Bank',
                'email': 'bloodbank@aku.edu',
                'address': 'Third Parklands Avenue, Nairobi, Kenya',
                'phone': '+254 20 366 2000',
                'hours': 'Mon-Fri 8AM-4PM EAT',
                'latitude': -1.2618,
                'longitude': 36.8206,
                'stock_o_positive': 30,
                'stock_o_negative': 12,
                'stock_a_positive': 24,
                'stock_a_negative': 10,
                'wait_time_minutes': 15,
            },
        ]
        for c in centers:
            BloodCenter.objects.update_or_create(name=c['name'], defaults=c)

        drives = [
            {
                'organization': 'University of Nairobi',
                'title': 'UoN Lifeline Blood Drive 2026',
                'description': 'Join fellow students on campus to support KNBTS and Kenya Red Cross blood stocks.',
                'goal': 200,
                'current_signups': 138,
                'start_date': date.today(),
                'end_date': date.today() + timedelta(days=14),
                'location': 'Main Campus, University Way, Nairobi',
                'blood_types_needed': 'All types',
            },
            {
                'organization': 'Kenya Red Cross — Nairobi Branch',
                'title': 'Nairobi Community Lifeline Drive',
                'description': 'Help restock blood ahead of the long holiday season across Nairobi hospitals.',
                'goal': 120,
                'current_signups': 74,
                'start_date': date.today() - timedelta(days=3),
                'end_date': date.today() + timedelta(days=21),
                'location': 'Kenya Red Cross HQ, South C, Mombasa Road',
                'blood_types_needed': 'O-, A+',
            },
            {
                'organization': 'Strathmore University',
                'title': 'Strathmore Saves Lives Drive',
                'description': 'Critical shortage alert — every donation supports patients at KNH and partner hospitals.',
                'goal': 150,
                'current_signups': 91,
                'start_date': date.today() + timedelta(days=7),
                'end_date': date.today() + timedelta(days=30),
                'location': 'Strathmore University, Madaraka, Nairobi',
                'blood_types_needed': 'O+, AB-',
            },
        ]
        for d in drives:
            DonationDrive.objects.update_or_create(
                organization=d['organization'], title=d['title'], defaults=d
            )

        stories = [
            {
                'author_name': 'Wanjiku Kamau',
                'role': 'donor',
                'title': '12 Donations and Counting',
                'content': 'I started donating at Kenya Red Cross in Nairobi and never stopped. Each visit takes less than an hour, but the impact lasts a lifetime for patients across Kenya.',
                'blood_type': 'O+',
            },
            {
                'author_name': 'James Mwangi',
                'role': 'recipient',
                'title': 'A Stranger Saved My Daughter',
                'content': 'When my daughter needed emergency surgery at Kenyatta National Hospital, donated blood was there within hours. I will never take donors for granted.',
                'blood_type': 'A-',
            },
            {
                'author_name': 'Amina Hassan',
                'role': 'donor',
                'title': 'Donating After My Tattoo',
                'content': 'I waited six months after my tattoo as KNBTS recommends, then donated without any issues at Nairobi Hospital Blood Centre.',
                'blood_type': 'B+',
            },
            {
                'author_name': 'Kevin Ochieng',
                'role': 'recipient',
                'title': 'Sickle Cell and Community',
                'content': 'Regular transfusions keep me healthy. Community blood drives in Nairobi literally keep me alive month after month.',
                'blood_type': 'O-',
            },
        ]
        Story.objects.all().delete()
        for s in stories:
            Story.objects.create(**s)

        alerts = [
            {
                'hospital_name': 'Kenyatta National Hospital',
                'blood_type': 'O-',
                'units_needed': 8,
                'location': 'Upper Hill, Nairobi, Kenya',
                'latitude': -1.3015,
                'longitude': 36.8065,
                'urgency': 'critical',
            },
            {
                'hospital_name': "Gertrude's Children's Hospital",
                'blood_type': 'A+',
                'units_needed': 5,
                'location': 'Muthaiga, Nairobi, Kenya',
                'latitude': -1.2520,
                'longitude': 36.8560,
                'urgency': 'high',
            },
            {
                'hospital_name': 'M.P. Shah Hospital',
                'blood_type': 'AB-',
                'units_needed': 3,
                'location': 'Shivaji Road, Nairobi, Kenya',
                'latitude': -1.2625,
                'longitude': 36.8020,
                'urgency': 'critical',
            },
        ]
        EmergencyAlert.objects.all().delete()
        for a in alerts:
            EmergencyAlert.objects.create(**a)

        DonorPin.objects.all().delete()
        pin_data = [
            ('O+', -1.2864, 36.8172),   # CBD
            ('O-', -1.3186, 36.8356),   # South C
            ('A+', -1.3015, 36.8065),   # KNH
            ('B+', -1.2674, 36.8010),   # Westlands
            ('AB-', -1.2921, 36.7870),  # Nairobi Hospital
            ('A-', -1.2618, 36.8206),   # Parklands
            ('O+', -1.3030, 36.8940),   # Eastleigh
            ('B-', -1.3190, 36.7680),   # Karen
        ]
        for bt, lat, lng in pin_data:
            DonorPin.objects.create(blood_type=bt, latitude=lat, longitude=lng)

        Coupon.objects.all().delete()
        for code, label in [
            ('JAVA', 'Java House KES 500 voucher'),
            ('NAIVAS', 'Naivas KES 300 shopping voucher'),
            ('CARREFOUR', 'Carrefour Kenya KES 400 voucher'),
            ('ARTCAFE', 'Artcaffe KES 600 meal voucher'),
        ]:
            Coupon.objects.create(coupon_val=code)

        self.stdout.write(self.style.SUCCESS('Kenya seed data created successfully.'))
