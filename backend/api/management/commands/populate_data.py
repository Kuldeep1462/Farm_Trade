from django.core.management.base import BaseCommand
from api.models import Farmer, LandParcel, Crop, Scheme, SchemeApplication
from datetime import datetime, timedelta
import random

class Command(BaseCommand):
    help = 'Populate database with sample agricultural data'

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.SUCCESS('Starting to populate database...'))

        # Clear existing data
        self.stdout.write('Clearing existing data...')
        SchemeApplication.objects.all().delete()
        Crop.objects.all().delete()
        LandParcel.objects.all().delete()
        Scheme.objects.all().delete()
        Farmer.objects.all().delete()

        # Create Schemes
        self.stdout.write('Creating schemes...')
        schemes_data = [
            {
                'scheme_name': 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
                'description': 'Financial assistance of Rs. 6000 per year to all farmer families having cultivable land, paid in three equal installments. Benefits: Rs. 6000 per year in three installments of Rs. 2000 each.',
                'eligibility_criteria': 'All landholding farmers. Excludes institutional landholders and those in high-income categories.',
                'launch_date': datetime(2024, 1, 1).date(),
                'last_date': datetime(2025, 12, 31).date(),
            },
            {
                'scheme_name': 'Soil Health Card Scheme',
                'description': 'Provides farmers with soil health cards that carry crop-wise recommendations for nutrients and fertilizers. Benefits: Free soil testing and personalized fertilizer recommendations to improve soil health and reduce input costs.',
                'eligibility_criteria': 'All farmers with agricultural land',
                'launch_date': datetime(2024, 1, 1).date(),
                'last_date': datetime(2025, 11, 30).date(),
            },
            {
                'scheme_name': 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
                'description': 'Crop insurance scheme providing financial support to farmers in case of crop failure due to natural calamities. Benefits: Insurance coverage for crop loss, premium subsidized up to 90% by government.',
                'eligibility_criteria': 'All farmers including sharecroppers and tenant farmers',
                'launch_date': datetime(2024, 1, 1).date(),
                'last_date': datetime(2025, 10, 31).date(),
            },
            {
                'scheme_name': 'Kisan Credit Card (KCC)',
                'description': 'Provides farmers with timely credit support for cultivation and post-harvest expenses at concessional interest rates. Benefits: Credit facility up to Rs. 3 lakhs at 4% interest rate, additional 3% interest subvention on timely repayment.',
                'eligibility_criteria': 'All farmers - owner cultivators, tenant farmers, oral lessees, and sharecroppers',
                'launch_date': datetime(2024, 1, 1).date(),
                'last_date': datetime(2026, 3, 31).date(),
            },
            {
                'scheme_name': 'National Mission for Sustainable Agriculture (NMSA)',
                'description': 'Promotes sustainable agriculture through climate-smart practices and improved water use efficiency. Benefits: Subsidies for drip irrigation, organic farming inputs, and training in sustainable practices.',
                'eligibility_criteria': 'Small and marginal farmers with less than 5 acres of land',
                'launch_date': datetime(2024, 6, 1).date(),
                'last_date': datetime(2025, 12, 31).date(),
            },
            {
                'scheme_name': 'Paramparagat Krishi Vikas Yojana (PKVY)',
                'description': 'Promotes organic farming and certification through cluster-based approaches. Benefits: Rs. 50,000 per hectare over 3 years for organic inputs, certification support.',
                'eligibility_criteria': 'Farmers willing to adopt organic farming practices',
                'launch_date': datetime(2024, 1, 1).date(),
                'last_date': datetime(2025, 9, 30).date(),
            },
            {
                'scheme_name': 'Rashtriya Krishi Vikas Yojana (RKVY)',
                'description': 'Provides financial assistance for agriculture and allied sector development with focus on infrastructure. Benefits: Funding for agricultural infrastructure, mechanization, and value addition projects.',
                'eligibility_criteria': 'State governments and farmer organizations',
                'launch_date': datetime(2024, 1, 1).date(),
                'last_date': datetime(2026, 6, 30).date(),
            },
            {
                'scheme_name': 'National Agriculture Market (e-NAM)',
                'description': 'Pan-India electronic trading portal for agricultural commodities for better price discovery. Benefits: Access to nationwide market, transparent pricing, online payment.',
                'eligibility_criteria': 'All farmers with agricultural produce',
                'launch_date': datetime(2024, 1, 1).date(),
                'last_date': datetime(2026, 12, 31).date(),
            },
        ]

        schemes = []
        for scheme_data in schemes_data:
            scheme = Scheme.objects.create(**scheme_data)
            schemes.append(scheme)
            self.stdout.write(f'  Created scheme: {scheme.scheme_name}')

        # Create Farmers
        self.stdout.write('Creating farmers...')
        farmers_data = [
            {'first_name': 'Ramesh', 'last_name': 'Kumar', 'phone_number': '9876543210', 'address': 'Rampur Village, Meerut, Uttar Pradesh'},
            {'first_name': 'Suresh', 'last_name': 'Patil', 'phone_number': '9876543211', 'address': 'Satara Village, Satara, Maharashtra'},
            {'first_name': 'Lakshmi', 'last_name': 'Devi', 'phone_number': '9876543212', 'address': 'Guntur Village, Guntur, Andhra Pradesh'},
            {'first_name': 'Manjunath', 'last_name': 'Gowda', 'phone_number': '9876543213', 'address': 'Mysuru Village, Mysuru, Karnataka'},
            {'first_name': 'Rajesh', 'last_name': 'Singh', 'phone_number': '9876543214', 'address': 'Begusarai Village, Begusarai, Bihar'},
            {'first_name': 'Priya', 'last_name': 'Sharma', 'phone_number': '9876543215', 'address': 'Jaipur Rural, Jaipur, Rajasthan'},
            {'first_name': 'Balwinder', 'last_name': 'Kaur', 'phone_number': '9876543216', 'address': 'Ludhiana Village, Ludhiana, Punjab'},
            {'first_name': 'Arjun', 'last_name': 'Reddy', 'phone_number': '9876543217', 'address': 'Warangal Village, Warangal, Telangana'},
            {'first_name': 'Meena', 'last_name': 'Kumari', 'phone_number': '9876543218', 'address': 'Sikar Village, Sikar, Rajasthan'},
            {'first_name': 'Vishnu', 'last_name': 'Prasad', 'phone_number': '9876543219', 'address': 'Thrissur Village, Thrissur, Kerala'},
            {'first_name': 'Ganesh', 'last_name': 'Pawar', 'phone_number': '9876543220', 'address': 'Ahmednagar Village, Ahmednagar, Maharashtra'},
            {'first_name': 'Sunita', 'last_name': 'Rani', 'phone_number': '9876543221', 'address': 'Rohtak Village, Rohtak, Haryana'},
        ]

        farmers = []
        for farmer_data in farmers_data:
            farmer = Farmer.objects.create(**farmer_data)
            farmers.append(farmer)
            self.stdout.write(f'  Created farmer: {farmer.first_name} {farmer.last_name}')

        # Create Land Parcels and Crops
        self.stdout.write('Creating land parcels and crops...')
        
        crop_types = ['Wheat', 'Rice', 'Maize', 'Sugarcane', 'Cotton', 'Soybean', 'Pulses', 'Vegetables', 'Millets', 'Mustard', 'Groundnut', 'Potato']

        land_parcels = []
        for farmer in farmers:
            # Each farmer has 1-3 land parcels
            num_parcels = random.randint(1, 3)
            for i in range(num_parcels):
                area = round(random.uniform(0.5, 5.0), 2)  # 0.5 to 5 hectares
                soil_types = ['Loamy', 'Clay', 'Sandy', 'Red', 'Black', 'Alluvial']
                
                # Generate GPS coordinates (sample for different states in India)
                lat = round(random.uniform(8.0, 35.0), 6)
                lon = round(random.uniform(68.0, 97.0), 6)
                
                land_parcel = LandParcel.objects.create(
                    farmer=farmer,
                    parcel_id=f'{farmer.last_name[:3].upper()}-{random.randint(1000, 9999)}',
                    location_gis=f'{lat},{lon}',
                    area_in_hectares=area,
                    soil_type=random.choice(soil_types),
                )
                land_parcels.append(land_parcel)
                
                # Each land parcel has 1-2 crops
                num_crops = random.randint(1, 2)
                for j in range(num_crops):
                    crop_name = random.choice(crop_types)
                    sowing_date = datetime.now().date() - timedelta(days=random.randint(30, 180))
                    harvest_date = sowing_date + timedelta(days=random.randint(90, 150))
                    
                    crop = Crop.objects.create(
                        land_parcel=land_parcel,
                        crop_name=crop_name,
                        sowing_date=sowing_date,
                        harvest_date=harvest_date,
                        yield_in_tonnes=round(random.uniform(0.5, 5.0), 2) if random.random() > 0.3 else None,
                    )
                    self.stdout.write(f'  Created crop: {crop.crop_name} for {farmer.first_name} {farmer.last_name}')

        # Create Scheme Applications
        self.stdout.write('Creating scheme applications...')
        statuses = ['Pending', 'Approved', 'Rejected']
        
        application_count = 0
        for farmer in farmers:
            # Each farmer applies for 2-4 schemes
            num_applications = random.randint(2, 4)
            selected_schemes = random.sample(schemes, num_applications)
            
            for scheme in selected_schemes:
                status = random.choice(statuses)
                notes = ''
                
                if status == 'Approved':
                    notes = 'Application approved after verification of documents and eligibility criteria.'
                elif status == 'Rejected':
                    notes = random.choice([
                        'Incomplete documentation submitted.',
                        'Land area does not meet eligibility criteria.',
                        'Duplicate application detected.',
                        'Missing required certificates.',
                    ])
                
                application = SchemeApplication.objects.create(
                    farmer=farmer,
                    scheme=scheme,
                    status=status,
                    notes=notes,
                )
                application_count += 1

        self.stdout.write(self.style.SUCCESS(f'\n✅ Database populated successfully!'))
        self.stdout.write(self.style.SUCCESS(f'   - {len(schemes)} Schemes'))
        self.stdout.write(self.style.SUCCESS(f'   - {len(farmers)} Farmers'))
        self.stdout.write(self.style.SUCCESS(f'   - {len(land_parcels)} Land Parcels'))
        self.stdout.write(self.style.SUCCESS(f'   - {Crop.objects.count()} Crops'))
        self.stdout.write(self.style.SUCCESS(f'   - {application_count} Scheme Applications'))
