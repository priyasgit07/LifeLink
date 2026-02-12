const express = require('express');
const cors = require('cors');
const QRCode = require('qrcode');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory database (simulated)
const citizens = new Map();
const accessLogs = [];
let userIdCounter = 1000;

// Hardcoded authority credentials (role-based access)
const authorities = {
  'authority1': { password: 'emergency123', name: 'Emergency Responder 1' },
  'authority2': { password: 'emergency456', name: 'Emergency Responder 2' }
};

// MODULE 1: Public Registration
app.post('/api/register', async (req, res) => {
  const { fullName, age, bloodGroup, medicalConditions, emergencyContact } = req.body;
  
  // Generate unique User ID
  const userId = `LL${userIdCounter++}`;
  
  // Generate QR code (backup identification)
  const qrCodeData = await QRCode.toDataURL(userId);
  
  // Store citizen data (consent-based storage)
  citizens.set(userId, {
    userId,
    fullName,
    age,
    bloodGroup,
    medicalConditions,
    emergencyContact,
    qrCode: qrCodeData,
    registeredAt: new Date().toISOString(),
    treatments: [] // For post-treatment updates
  });
  
  res.json({
    success: true,
    userId,
    qrCode: qrCodeData,
    message: 'Registration successful. Keep your User ID and QR code safe.'
  });
});

// MODULE 3: Authority Login
app.post('/api/authority/login', (req, res) => {
  const { username, password } = req.body;
  
  // Role-based authorization check
  if (authorities[username] && authorities[username].password === password) {
    res.json({
      success: true,
      authorityName: authorities[username].name,
      token: `AUTH_${username}_${Date.now()}` // Simulated token
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// MODULE 4 & 5: Emergency Medical Info Access (Authority Only)
app.post('/api/emergency/access', (req, res) => {
  const { userId, authorityToken } = req.body;
  
  // Verify authority token (simulated authorization)
  if (!authorityToken || !authorityToken.startsWith('AUTH_')) {
    return res.status(403).json({ success: false, message: 'Unauthorized access' });
  }
  
  // Simulate biometric verification by User ID lookup
  const citizen = citizens.get(userId);
  
  if (!citizen) {
    return res.status(404).json({ success: false, message: 'Citizen not found' });
  }
  
  // MODULE 6: Log emergency access (privacy & audit trail)
  const accessLog = {
    userId,
    accessedBy: authorityToken,
    timestamp: new Date().toISOString(),
    location: 'Mock Location: 12.9716°N, 77.5946°E' // Simulated location
  };
  accessLogs.push(accessLog);
  
  // Privacy-first: Return ONLY emergency-critical data
  res.json({
    success: true,
    emergencyData: {
      bloodGroup: citizen.bloodGroup,
      medicalConditions: citizen.medicalConditions,
      emergencyContact: citizen.emergencyContact,
      treatments: citizen.treatments
    },
    alertSent: true,
    location: accessLog.location,
    message: 'Emergency alert sent to guardian'
  });
});

// MODULE 7: Post-Treatment Medical Update
app.post('/api/update-treatment', (req, res) => {
  const { userId, treatment, newConditions } = req.body;
  
  const citizen = citizens.get(userId);
  
  if (!citizen) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  
  // Update medical records
  citizen.treatments.push({
    treatment,
    newConditions,
    updatedAt: new Date().toISOString()
  });
  
  if (newConditions) {
    citizen.medicalConditions = `${citizen.medicalConditions}; ${newConditions}`;
  }
  
  res.json({
    success: true,
    message: 'Medical records updated successfully'
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'running',
    registeredCitizens: citizens.size,
    accessLogs: accessLogs.length
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`LifeLink server running on http://localhost:${PORT}`);
  console.log('Public Portal: http://localhost:3000/register.html');
  console.log('Authority App: http://localhost:3000/authority.html');
});
