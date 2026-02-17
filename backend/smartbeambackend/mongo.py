from pymongo import MongoClient

client = MongoClient("mongodb://admin:admin123@mongo_data:27017/")

db = client["pump_database"]
collection = db["pump_metrics"]
