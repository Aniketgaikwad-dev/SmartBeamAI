from django.urls import path
from .views import PumpMetricView

urlpatterns = [path("readings/", PumpMetricView.as_view(), name="pump_matric")]
