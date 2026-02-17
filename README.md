# Django + MongoDB Pump Metrics API

## Overview

This project demonstrates:

-   Django REST API
-   MongoDB storage (schema-less JSON payload)
-   ISO 8601 timestamp validation
-   JWT Authentication
-   Async webhook trigger when status = "CRITICAL"
-   Axios POST request with Bearer token

------------------------------------------------------------------------

## 1. Requirements

Install dependencies:

```
pip install django djangorestframework pymongo djangorestframework-simplejwt requests
```

------------------------------------------------------------------------

## 2. MongoDB Setup (Docker Example)


Connection string:

    mongodb://admin:admin123@localhost:27017/

------------------------------------------------------------------------

## 3. Django Settings

settings.py

``` python
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ),
}

USE_TZ = True
TIME_ZONE = "UTC"
```

------------------------------------------------------------------------

## 8. Example Request

``` json
{
  "pump_id": "PUMP_007",
  "timestamp": "2026-02-17T12:30:00Z",
  "pressure": 300,
  "status": "CRITICAL"
}
```


------------------------------------------------------------------------

## 10. Production Recommendations

-   Use Celery for scalable async processing
-   Use MongoDB Time-Series collection for IoT
-   Add indexes on device_timestamp
-   Use Redis for queue management
-   Implement retry mechanism for webhook failures

------------------------------------------------------------------------

## Architecture Flow

1.  Pump sends JSON
2.  Django validates ISO timestamp
3.  Data stored in MongoDB
4.  If status = CRITICAL → webhook triggered asynchronously
5.  API returns immediately

------------------------------------------------------------------------

## Ready for Production IoT Ingestion 
