const express = require('express');
const router = express.Router();

let backupStatus = {
  lastSync: '2026-07-19T09:30:00Z',
  provider: 'gdrive',
  isConnected: true,
  syncHistory: [
    { timestamp: '2026-07-19T09:30:00Z', status: 'Success', itemsCount: 154, sizeKB: 4280 },
    { timestamp: '2026-07-18T18:00:00Z', status: 'Success', itemsCount: 148, sizeKB: 4120 },
    { timestamp: '2026-07-17T14:15:00Z', status: 'Success', itemsCount: 132, sizeKB: 3950 }
  ]
};

router.get('/status', (req, res) => {
  res.json({ success: true, backupStatus });
});

router.post('/sync', (req, res) => {
  const { provider } = req.body;
  backupStatus = {
    lastSync: new Date().toISOString(),
    provider: provider || backupStatus.provider,
    isConnected: true,
    syncHistory: [
      { timestamp: new Date().toISOString(), status: 'Success', itemsCount: 160, sizeKB: 4410 },
      ...backupStatus.syncHistory
    ]
  };
  res.json({ success: true, backupStatus, message: `Successfully synchronized to ${backupStatus.provider.toUpperCase()}` });
});

router.post('/disconnect', (req, res) => {
  backupStatus.isConnected = false;
  res.json({ success: true, backupStatus });
});

module.exports = router;
