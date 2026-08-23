# AI Customer Support Assistant

An AI-powered customer support backend for an e-commerce system.

The project combines a local RAG-based knowledge system, order-status
handling, AI orchestration and a FastAPI backend to answer customer
support questions.

## Features

- Customer support question answering
- RAG-based knowledge retrieval
- Return policy information
- Refund policy information
- Warranty information
- Shipping information
- Payment FAQ
- Order status checking
- Unknown/non-support question handling
- FastAPI REST API
- Swagger API documentation
- Gemini-based AI support/orchestration

## Knowledge Base

The current knowledge base contains:

- Return Policy
- Refund Policy
- Warranty
- Shipping Policy
- Payment FAQ

The RAG system uses semantic similarity to retrieve the most relevant
knowledge from the stored documents.

## Order Status

The system can check order status using an order ID.

Example:

`1234`

Current sample data includes:

- Order 1234 — Shipped — Indore
- Order 5678 — Delivered — Satna

## RAG System

The RAG pipeline uses:

1. Stored customer-support documents
2. Sentence embeddings
3. Semantic similarity search
4. Local answers
5. Confidence-based filtering

The saved RAG data is stored in:

`rag_data.pkl`

## AI Orchestration

The orchestrator handles customer questions by:

1. Detecting an order number when present
2. Checking order status
3. Searching the local RAG knowledge base
4. Returning a knowledge-base answer when confidence is sufficient
5. Handling unsupported questions appropriately
6. Using the AI model where required by the implemented flow

## API

The backend is built using FastAPI.

### Start the API

```bash
uvicorn app:app --host 0.0.0.0 --port 8000
