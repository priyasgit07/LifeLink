# LifeLink System Flow Diagram

## 📊 Complete System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        LIFELINK SYSTEM                          │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────┐         ┌──────────────────────┐
│   PUBLIC PORTAL      │         │   AUTHORITY PORTAL   │
│  (No Auth Required)  │         │  (Login Required)    │
└──────────────────────┘         └──────────────────────┘
         │                                  │
         │                                  │
         ▼                                  ▼
┌──────────────────────┐         ┌──────────────────────┐
│  CITIZEN             │         │  AUTHORITY           │
│  REGISTRATION        │         │  LOGIN               │
│                      │         │                      │
│  • Name              │         │  • Username          │
│  • Age               │         │  • Password          │
│  • Blood Group       │         │  • Role Verify       │
│  • Conditions        │         └──────────────────────┘
│  • Emergency Contact │                  │
└──────────────────────┘                  │
         │                                 │
         │                                 ▼
         ▼                        ┌──────────────────────┐
┌──────────────────────┐         │  EMERGENCY ACCESS    │
│  GENERATE            │         │                      │
│  • User ID (LL1000)  │         │  Input:              │
│  • QR Code           │◄────────│  • User ID (manual)  │
└──────────────────────┘         │  • QR Scan (backup)  │
         │                        └──────────────────────┘
         │                                 │
         ▼                                 │
┌──────────────────────┐                  │
│  BACKEND DATABASE    │◄─────────────────┘
│  (In-Memory)         │
│                      │
│  User ID → Medical   │
│  Data Mapping        │
└──────────────────────┘
         │
         │
         ▼
┌──────────────────────────────────────────┐
│  PRIVACY-FILTERED DATA RETRIEVAL         │
│                                          │
│  ✓ Blood Group                           │
│  ✓ Medical Conditions                    │
│  ✓ Emergency Contact                     │
│  ✓ Previous Treatments                   │
│  ✗ Full Name (Hidden)                    │
│  ✗ Address (Hidden)                      │
└──────────────────────────────────────────┘
         │
         │
         ▼
┌──────────────────────────────────────────┐
│  EMERGENCY RESPONSE                      │
│                                          │
│  1. Display Medical Info                 │
│  2. Send Alert to Guardian (Simulated)   │
│  3. Log Access (Audit Trail)             │
│  4. Show Location (Mock GPS)             │
└──────────────────────────────────────────┘
         │
         │
         ▼
┌──────────────────────────────────────────┐
│  POST-TREATMENT UPDATE                   │
│                                          │
│  Citizen Updates:                        │
│  • Treatment received                    │
│  • New conditions                        │
│  • Updated for future emergencies        │
└──────────────────────────────────────────┘
```

---

## 🔄 Data Flow Sequence

### Scenario 1: Citizen Registration
```
Citizen → Registration Form → Backend API → Generate User ID
                                          → Generate QR Code
                                          → Store in Database
                                          → Return ID + QR to Citizen
```

### Scenario 2: Emergency Access
```
Authority → Login → Verify Credentials → Access Emergency Page
                                       → Enter User ID (or Scan QR)
                                       → Backend Verifies Authority
                                       → Retrieve Medical Data
                                       → Filter Sensitive Info
                                       → Log Access
                                       → Trigger Alert
                                       → Display to Authority
```

### Scenario 3: Medical Update
```
Citizen → Update Form → Enter User ID → Backend Validates
                                     → Update Medical Records
                                     → Store Treatment History
                                     → Confirm Update
```

---

## 🔐 Security Layers

```
┌─────────────────────────────────────────┐
│  Layer 1: Role-Based Access Control    │
│  • Public: Registration only            │
│  • Authority: Emergency access only     │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│  Layer 2: Authentication                │
│  • Authority login required             │
│  • Token-based session                  │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│  Layer 3: Data Filtering                │
│  • Only emergency-critical data shown   │
│  • Personal details hidden              │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│  Layer 4: Audit Logging                 │
│  • All access logged                    │
│  • Timestamp + Authority ID             │
└─────────────────────────────────────────┘
```

---

## 🎯 Module Interaction Map

```
┌──────────────┐
│   MODULE 1   │  Public Registration Portal
│  Registration│──┐
└──────────────┘  │
                  │
┌──────────────┐  │    ┌──────────────┐
│   MODULE 2   │  │    │   MODULE 3   │  Authority App
│    Backend   │◄─┼────│  Auth Login  │
│   Database   │  │    └──────────────┘
└──────────────┘  │            │
       ▲          │            │
       │          │    ┌──────────────┐
       │          └───►│   MODULE 4   │  Emergency ID
       │               │ Identification│
       │               └──────────────┘
       │                       │
       │               ┌──────────────┐
       │               │   MODULE 5   │  Medical Display
       │               │ Privacy-First│
       │               └──────────────┘
       │                       │
       │               ┌──────────────┐
       │               │   MODULE 6   │  Alert System
       │               │ Emergency    │
       │               └──────────────┘
       │
┌──────────────┐
│   MODULE 7   │  Post-Treatment Update
│ Medical Update│
└──────────────┘
```

---

## 🚀 Technology Stack

```
┌─────────────────────────────────────────┐
│           FRONTEND LAYER                │
│  • HTML5 + CSS3                         │
│  • Vanilla JavaScript                   │
│  • Responsive Design                    │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│           BACKEND LAYER                 │
│  • Node.js + Express                    │
│  • REST API                             │
│  • CORS enabled                         │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│           DATA LAYER                    │
│  • In-Memory Map (Prototype)            │
│  • Future: PostgreSQL/MongoDB           │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│           UTILITY LAYER                 │
│  • QR Code Generation (qrcode npm)      │
│  • Future: Biometric APIs               │
└─────────────────────────────────────────┘
```

---

## 📱 User Interface Flow

```
HOME PAGE (index.html)
    │
    ├─► CITIZEN PATH
    │   │
    │   ├─► Register (register.html)
    │   │   └─► Get User ID + QR Code
    │   │
    │   └─► Update Records (update.html)
    │       └─► Add Treatment History
    │
    └─► AUTHORITY PATH
        │
        └─► Login (authority.html)
            └─► Emergency Access
                └─► View Medical Data
```

---

## 🔮 Future Enhancement Architecture

```
ROUND 2 ADDITIONS:

┌─────────────────────────────────────────┐
│  BIOMETRIC LAYER                        │
│  • Fingerprint Scanner Integration      │
│  • Face Recognition (AWS Rekognition)   │
│  • Iris Scanning                        │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│  REAL-TIME COMMUNICATION                │
│  • SMS Alerts (Twilio)                  │
│  • Email Notifications                  │
│  • Push Notifications                   │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│  GOVERNMENT INTEGRATION                 │
│  • Aadhaar Verification                 │
│  • National Health ID                   │
│  • Hospital Database Sync               │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│  BLOCKCHAIN AUDIT                       │
│  • Immutable Access Logs                │
│  • Smart Contract Consent               │
└─────────────────────────────────────────┘
```

---

**This diagram represents the complete LifeLink system architecture for Round-1 prototype.**
