LifeLink – Authority-Verified Emergency Medical Access System
1. Overview

LifeLink is a consent-based emergency medical information access system designed to help authorized emergency responders retrieve critical, life-saving medical data during accidents or medical emergencies.

The system follows a privacy-first and ethical design, ensuring that only essential medical information is accessible only during emergencies and only to verified authorities.

This repository contains a fully working Round-1 prototype developed for the Incepto National-Level Hackathon under the Student Innovation (Open Problem Statement) category.

2. Problem Statement

In emergency situations such as road accidents or sudden medical incidents, victims are often unconscious or unable to communicate. This results in:

-Delayed access to critical medical information
-Uncertainty regarding blood group, allergies, or existing conditions
-Delayed communication with guardians or emergency contacts
-Increased risk during the “golden hour” of treatment

Existing solutions such as phone-based emergency information or physical ID cards are passive, unreliable, and lack authority verification, privacy safeguards, and access control.

3. Proposed Solution

LifeLink provides a secure, authority-verified platform that enables emergency responders to access only emergency-critical medical information of a registered individual.

Key Design Principles

-Consent-based public registration
-Authority-only emergency access
-Minimal and purpose-limited data exposure
-Time-limited emergency access sessions
-Clear separation between public and authority roles

4. System Architecture

Core Modules

Public Registration Portal:

-Voluntary registration by citizens
-Collection of emergency medical details
-Generation of a unique User ID (QR code as fallback)
-No authentication required for registration

Secure Backend:

-REST API architecture
-In-memory data storage (prototype)
-Medical data mapped to User ID
-Separation between public and authority endpoints
-Simulated access logging for audit purposes

Authority Emergency App:

-Dedicated interface for emergency responders
-Role-based authentication (hardcoded for prototype)
-Restricted access to emergency data

Emergency Identification (Simulated):

-Primary method: User ID entry (simulates fingerprint / face recognition)
-Fallback method: QR code scan
-Fast identity resolution within prototype scope

Privacy-First Medical Display:

-Displays only emergency-critical information
-Blood group
-Medical conditions or allergies
-Emergency contact
-Previous treatment notes (if available)
-Full personal details remain hidden

Emergency Alerts (Simulated):

-Emergency alert triggered upon data access
-Mock location display
-Guardian notification shown via system message

Post-Treatment Updates:

-User can update treatment history after recovery
-Updated records retained for future emergencies

5. System Flow

Registration Phase

-Citizen registers medical information voluntarily
-System generates a unique User ID
-Data stored in backend

Emergency Phase

-Authority logs into emergency portal
-User ID entered (simulated biometric verification)
-Authority credentials validated
-Emergency-only medical data retrieved
-Guardian alert triggered (simulated)
-Data visible for a limited session duration

Post-Treatment Phase

-User updates treatment details
-Information available for future emergency access

6. Technology Stack

Frontend:

-HTML
-CSS
-JavaScript

Backend:

-Node.js
-Express.js

Data Storage
In-memory / JSON-based storage (prototype)

7. Setup and Installation
Prerequisites

Node.js (v14 or higher)

npm

Installation Steps

Install dependencies:
npm install


Start the server:
npm start


Access the application:

Public Registration: http://localhost:3000/register.html
Authority Portal: http://localhost:3000/authority.html
Medical Update: http://localhost:3000/update.html

8. Privacy and Ethical Design

LifeLink is designed with strong ethical safeguards:

-Voluntary, consent-based registration
-Authority-only access to emergency data
-Emergency-critical information exposure only
-Time-limited emergency access with automatic session lock
-No storage of real biometric data
-No integration with real government databases

9. Prototype Scope and Limitations

This repository represents a Round-1 hackathon prototype.

Implemented:

-End-to-end working system
-Authority-restricted emergency access
-Simulated biometric identification
-Time-limited medical data visibility
-Post-treatment record updates

Limitations:

-Biometric verification is simulated using User ID
-In-memory storage (data resets on server restart)
-Hardcoded authority credentials
-Emergency alerts and location tracking are simulated
-No encryption implemented (documented for production scope)

These limitations are intentional to ensure legal, ethical, and hackathon-safe implementation.

10. Future Enhancements

-Integration with certified biometric devices
-Encrypted persistent data storage
-Secure authentication and authorization mechanisms
-Real-time emergency notifications
-Hospital and emergency response dashboards
-Compliance-ready audit logging

11. Hackathon Information

Hackathon: Incepto – National-Level Hackathon

Category: Student Innovation (Open Problem Statement)

Phase: Round-1 Online Qualifier

12. Conclusion

LifeLink demonstrates a responsible and feasible approach to emergency medical information access through consent-based design, authority verification, and strict privacy controls.

The prototype prioritizes real-world applicability over over-engineering, making it a strong foundation for future deployment and scale.


Important Note

This project is a hackathon prototype developed for evaluation purposes.
All biometric and authority-based functionalities are simulated and designed for secure integration in later phases.