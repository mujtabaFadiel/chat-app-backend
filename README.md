Real-Time Chat Backend (NestJS)

Overview

This project is a real-time chat backend built with NestJS. It supports private messaging between users using WebSocket (Socket.IO), JWT-based authentication, and PostgreSQL for persistent storage.

---

Tech Stack

- NestJS
- WebSocket (Socket.IO)
- PostgreSQL
- TypeORM
- JWT Authentication

---

Features

- JWT-based user authentication
- Real-time messaging using WebSocket
- Persistent message storage in PostgreSQL
- Private 1-to-1 chat using rooms
- Retrieve chat history via REST API

---

WebSocket Events

Join Room

Used to join a private room between two users.

event: joinRoom
data: otherUserId

---

Send Message

Send a message to another user.

event: sendMessage
data:
{
  "receiverId": number,
  "message": string
}

---

Receive Message

Triggered when a new message is received.

event: receiveMessage

---

Authentication

JWT token is required when establishing a WebSocket connection.

Example:

const socket = io("http://localhost:3000", {
  auth: {
    token: "YOUR_JWT_TOKEN"
  }
});

---

Database Schema (Message)

id: number
senderId: number
receiverId: number
content: string
createdAt: Date

---

REST API

Get Chat History

GET /messages/:userId

Returns all messages exchanged between the current user and the specified user.

---

Running the Project

npm install
npm run start:dev
