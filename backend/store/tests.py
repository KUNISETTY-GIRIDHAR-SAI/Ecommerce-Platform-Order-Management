from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APIClient
from rest_framework import status
from store.models import Category, Product
from orders.models import Order


class EcommerceAPITestSuite(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.cat = Category.objects.create(name='Electronics', slug='electronics', description='Tech items')
        self.product = Product.objects.create(
            category=self.cat,
            sku='SKU-TEST-01',
            name='Wireless Mouse',
            description='Ergonomic mouse',
            price='45.00',
            stock_quantity=10,
        )

    def test_register_login_profile_cart_and_checkout_flow(self):
        # 1. Register customer and get token
        reg_res = self.client.post('/api/auth/register/', {
            'username': 'buyer1',
            'email': 'buyer1@example.com',
            'password': 'StrongPassword123',
            'shipping_address': '101 Main St, Chennai',
            'city': 'Chennai',
        }, format='json')
        self.assertEqual(reg_res.status_code, status.HTTP_201_CREATED)
        token = reg_res.data['token']
        self.client.credentials(HTTP_AUTHORIZATION=f'Token {token}')

        # 2. Browse and search products
        prod_res = self.client.get('/api/store/products/?search=Mouse')
        self.assertEqual(prod_res.status_code, status.HTTP_200_OK)
        self.assertEqual(len(prod_res.data), 1)

        # 3. Update profile
        prof_res = self.client.put('/api/auth/profile/', {'phone': '9876543210'}, format='json')
        self.assertEqual(prof_res.status_code, status.HTTP_200_OK)
        self.assertEqual(prof_res.data['phone'], '9876543210')

        # 4. Add item to cart
        cart_res = self.client.post('/api/orders/cart/', {
            'product_id': self.product.id,
            'quantity': 2,
        }, format='json')
        self.assertEqual(cart_res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(cart_res.data['total_items'], 2)
        self.assertEqual(float(cart_res.data['total_amount']), 90.00)

        # 5. Checkout & verify stock deduction + order creation
        checkout_res = self.client.post('/api/orders/checkout/', {}, format='json')
        self.assertEqual(checkout_res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(checkout_res.data['status'], 'CONFIRMED')
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock_quantity, 8)

        # 6. Order tracking & status update
        order_id = checkout_res.data['id']
        track_res = self.client.patch(f'/api/orders/{order_id}/status/', {'status': 'SHIPPED'}, format='json')
        self.assertEqual(track_res.status_code, status.HTTP_200_OK)
        self.assertEqual(track_res.data['status'], 'SHIPPED')
        self.assertEqual(Order.objects.count(), 1)
