from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from datetime import datetime
from .serializers import PumpMetricSerializer
from django.conf import settings
from smartbeambackend.mongo import collection
from smartbeambackend.webhook import send_webhook_async
from django.utils import timezone


class PumpMetricView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = PumpMetricSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(serializer.errors, status=400)

        validated = serializer.validated_data

        document = {
            "pump_id": validated["pump_id"],
            "device_timestamp": validated["timestamp"],
            "server_received_at": timezone.now(),
            "payload": validated["payload"],
        }
        collection.insert_one(document)
        if request.data.get("status") == "CRITICAL":
            send_webhook_async(request.data)

        return Response({"message": "Stored successfully"}, status=201)
