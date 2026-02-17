from rest_framework import serializers


class PumpMetricSerializer(serializers.Serializer):

    pump_id = serializers.CharField(required=True)
    timestamp = serializers.DateTimeField(required=True)

    def to_internal_value(self, data):
        validated_data = super().to_internal_value(data)

        validated_data["payload"] = data

        return validated_data

    def validate_timestamp(self, value):
        if value.tzinfo is None:
            raise serializers.ValidationError(
                "Timestamp must include timezone (ISO 8601 with Z or offset)."
            )
        return value
