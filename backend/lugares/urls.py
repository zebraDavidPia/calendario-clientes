from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import LugarViewSet

router = DefaultRouter()
router.register(r'', LugarViewSet, basename='lugar')

urlpatterns = [
    path('', include(router.urls)),
]
