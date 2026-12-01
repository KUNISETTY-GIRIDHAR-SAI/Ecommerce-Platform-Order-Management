from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from accounts.models import CustomerProfile
from store.models import Category, Product


class Command(BaseCommand):
    help = 'Seeds initial e-commerce categories, products, and demo customer account'

    def handle(self, *args, **options):
        user, created = User.objects.get_or_create(
            username='demo_customer',
            defaults={'email': 'customer@example.com', 'first_name': 'Giridhar', 'last_name': 'Sai'}
        )
        if created:
            user.set_password('DemoPass123!')
            user.save()
        CustomerProfile.objects.get_or_create(
            user=user,
            defaults={
                'phone': '+91 6301505108',
                'shipping_address': '42 Tech Park Avenue, Velammal Nagar',
                'city': 'Chennai',
                'postal_code': '600066',
            }
        )

        categories_data = [
            ('Electronics', 'electronics', 'High-performance tech gadgets and accessories'),
            ('Workspace', 'workspace', 'Ergonomic office equipment and peripherals'),
            ('Audio', 'audio', 'Studio-grade wireless headphones and speakers'),
        ]
        cats = {}
        for name, slug, desc in categories_data:
            cat, _ = Category.objects.get_or_create(slug=slug, defaults={'name': name, 'description': desc})
            cats[slug] = cat

        products_data = [
            ('SKU-ELC-101', 'Apex Mechanical Keyboard', 'Hot-swappable RGB tactile mechanical keyboard', 89.99, 45, 'workspace'),
            ('SKU-ELC-102', 'ProFlow Wireless Mouse', 'Ergonomic 4000 DPI multi-device wireless mouse', 49.99, 80, 'workspace'),
            ('SKU-ELC-103', 'UltraHub 7-in-1 USB-C Dock', '4K HDMI, 100W PD, SD card, and Gigabit Ethernet', 59.99, 60, 'electronics'),
            ('SKU-AUD-201', 'SonicPulse ANC Headphones', 'Hybrid active noise cancelling over-ear headphones', 149.99, 30, 'audio'),
            ('SKU-ELC-104', 'VisionPro 4K Webcam', 'Auto-focus dual-mic streaming & conference webcam', 79.99, 35, 'electronics'),
            ('SKU-WRK-301', 'AeroStand Aluminum Riser', 'Ventilated CNC aluminum laptop stand', 34.99, 100, 'workspace'),
        ]
        for sku, name, desc, price, stock, cat_slug in products_data:
            Product.objects.get_or_create(
                sku=sku,
                defaults={
                    'category': cats[cat_slug],
                    'name': name,
                    'description': desc,
                    'price': price,
                    'stock_quantity': stock,
                    'is_active': True,
                }
            )
        self.stdout.write(self.style.SUCCESS('Seeded e-commerce store catalog and demo customer!'))
