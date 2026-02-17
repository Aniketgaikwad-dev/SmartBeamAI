import threading
import requests

WEBHOOK_URL = "https://webhook.site/41d2ed81-29ad-4f2a-8a07-603ddc3e4a2f"


def send_webhook_async(data):
    thread = threading.Thread(target=send_webhook, args=(data,))
    thread.start()


def send_webhook(data):
    try:
        requests.post(WEBHOOK_URL, json=data, timeout=5)
    except Exception as e:
        print("Webhook failed:", e)
