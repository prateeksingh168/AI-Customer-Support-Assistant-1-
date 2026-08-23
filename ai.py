import os
import json
import re
from tkinter import NONE
from urllib import response

from dotenv import load_dotenv
from google import genai

from rag import semantic_search, local_answers, orders


load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=GEMINI_API_KEY)


SYSTEM_PROMPT = """
You are an AI Customer Support Assistant for an e-commerce business.

Your job is to understand customer queries and provide helpful,
professional and accurate support.

You can handle:
1. Product information
2. Order status
3. Complaints
4. General support
5. Human support escalation

Never invent order details, product details, refund status,
or company policies.
"""


INTENT_PROMPT = """
You are an AI intent classifier for an e-commerce customer support system.

Classify the customer's message into exactly ONE of these intents:

PRODUCT_INFO
ORDER_STATUS
COMPLAINT
GENERAL_SUPPORT
HUMAN_ESCALATION

Also extract these entities if present:
- order_id
- product_name
- complaint_type

Return ONLY valid JSON in this format:

{
  "intent": "ORDER_STATUS",
    "order_id": "1234",
      "product_name": null,
        "complaint_type": null
        }

        Do not add any explanation.
        """


def ask_ai(message):
    prompt = SYSTEM_PROMPT + "\n\nCustomer: " + message

    response = client.models.generate_content(
                        model="gemini-3.6-flash",
                                contents=prompt
                                    )

    return response.text

def classify_intent(message):
    prompt = INTENT_PROMPT + "\n\nCustomer: " + message

    response = client.models.generate_content(
                    model="gemini-3.6-flash",
                            contents=prompt
                                )
    
    text = response.text.strip()

    text = text.replace("```json", "")
    text = text.replace("```", "")
    text = text.strip()

    return json.loads(text)

def get_order_status(order_id):
    order = orders.get(str(order_id))

    if not order:
        return f"Sorry, I could not find order {order_id}."

    if "expected_delivery" in order:
        return (
              f"Order {order_id} is currently {order['status']}. "
              f"Current location: {order.get('location', 'Unknown')}. "
              f"Expected delivery: {order['expected_delivery']}."
                 )

    return (
       f"Order {order_id} is currently {order['status']}. "
       f"Expected delivery: {order.get('delivery_date', 'Unknown')}."
                 )

products = {
        "iPhone 15": {
           "price": "₹60,000",
           "category": "Smartphone",
           "warranty": "1 Year"
                },
        "Samsung Galaxy S24": {
          "price": "₹70,000",
          "category": "Smartphone",
          "warranty": "1 Year"
                      }
      }

def get_product_info(product_name):
    product = products.get(product_name)

    if not product:
        return {
             "success": False,
            "message": "Product information not found."
               }

    return {
           "success": True,
          "product_name": product_name,   **product
           }

def create_complaint(complaint_type):
    return {
       "success": True,
      "ticket_id": "TICKET-1001",
       "complaint_type": complaint_type,
        "message": "Complaint registered successfully."
            }

def local_rag_answer(message):
    results = semantic_search(message, top_k=1)

    if not results:
       return None

    best_result = results[0]

    if best_result["score"] < 0.25:
        return None

    document = best_result["document"]

    if document in local_answers:
        return local_answers[document]

    return NONE


def ai_orchestrator(message):

    local_answer = local_rag_answer(message)

    if local_answer:
        return {
          "type": "knowledge",
               "answer": local_answer
      }
    result = classify_intent(message)

    intent = result.get("intent")

    if intent == "ORDER_STATUS":
        order_id = result.get("order_id")

        if not order_id:
           return {
              "type": "order",
             "answer": "Please provide your order ID."
                                                                    
       }
        return {
         "type": "order",
          "answer": get_order_status(order_id)
           }

    if intent == "PRODUCT_INFO":

        product_name = result.get("product_name")

        if not product_name:
            return {
                "type": "product",
                 "answer": "Please provide the product name."
                    }

        return {
           "type": "product",
           "answer": get_product_info(product_name)
                 }


    if intent == "COMPLAINT":

        complaint_type = (
            result.get("complaint_type")
                      or "General Complaint"
                  )

        return {
          "type": "complaint",
         "answer": create_complaint(complaint_type)
           }

    if intent == "HUMAN_ESCALATION":

        return {
            "type": "escalation",
              "answer": "I'll connect you with human support."
              }

    return {
      "type": "general",
     "answer": ask_ai(message)
          }

def improved_ai_orchestrator(question):

    match = re.search(r"\b\d{4,}\b", question)

    if match:

       order_id = match.group()

       return {
          "type": "order",
         "answer": get_order_status(order_id)
             }

    return ai_orchestrator(question)