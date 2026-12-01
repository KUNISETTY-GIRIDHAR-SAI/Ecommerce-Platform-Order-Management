from django.urls import path
from .views import CartView, CartItemDetailView, CheckoutView, OrderListView, OrderStatusUpdateView

urlpatterns = [
    path('cart/', CartView.as_view(), name='cart-detail'),
    path('cart/items/<int:item_id>/', CartItemDetailView.as_view(), name='cart-item-detail'),
    path('checkout/', CheckoutView.as_view(), name='order-checkout'),
    path('', OrderListView.as_view(), name='order-list'),
    path('<int:order_id>/status/', OrderStatusUpdateView.as_view(), name='order-status-update'),
]
