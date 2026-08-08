import type { Case } from './models';
import { standardInvestigationSteps } from './investigationScripts';

const rawCases = [
  {
    "id": "CASE-9001",
    "transactionId": "TXN-50001",
    "customerId": "CUS-1001",
    "sellerId": "SEL-201",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T20:32:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 57 days old. Seller Zenith Traders carries a 71% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 57 days old with 4 prior orders — this order (₹35600) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Traders shows a 71% fraud/return-linked rate across 558 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T20:32:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9002",
    "transactionId": "TXN-50002",
    "customerId": "CUS-1002",
    "sellerId": "SEL-202",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T10:12:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 227 days old. Seller EverGreen Gadgets carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 227 days old with 33 prior orders — this order (₹2968) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller EverGreen Gadgets shows a 95% fraud/return-linked rate across 1330 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_f567c5c2... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T10:12:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9003",
    "transactionId": "TXN-50003",
    "customerId": "CUS-1002",
    "sellerId": "SEL-202",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-01T04:49:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 227 days old. Seller EverGreen Gadgets carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 227 days old with 33 prior orders — this order (₹2968) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller EverGreen Gadgets shows a 95% fraud/return-linked rate across 1330 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_f567c5c2... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T04:49:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9004",
    "transactionId": "TXN-50004",
    "customerId": "CUS-1002",
    "sellerId": "SEL-202",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-07T06:28:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 227 days old. Seller EverGreen Gadgets carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 227 days old with 33 prior orders — this order (₹2968) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller EverGreen Gadgets shows a 95% fraud/return-linked rate across 1330 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_f567c5c2... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-07T06:28:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9005",
    "transactionId": "TXN-50005",
    "customerId": "CUS-1003",
    "sellerId": "SEL-203",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-01",
    "appealAvailable": true,
    "createdAt": "2026-08-01T16:22:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old and shares device fp_3050257d... with 2 other account(s), matching ring RING-01. Seller Sundar Exports carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 3 prior orders — this order (₹12442) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Exports shows a 95% fraud/return-linked rate across 1493 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_3050257d... is shared with 2 other customer account(s).",
        "weight": 20,
        "severity": "critical"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-01: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T16:22:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-01T16:22:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-01 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9006",
    "transactionId": "TXN-50006",
    "customerId": "CUS-1004",
    "sellerId": "SEL-204",
    "deliveryPartnerId": "DLP-304",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-05T11:46:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old. Seller Zenith Furnishings carries a 91% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 6 prior orders — this order (₹18000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Furnishings shows a 91% fraud/return-linked rate across 374 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_20ed5ce1... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T11:46:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9007",
    "transactionId": "TXN-50007",
    "customerId": "CUS-1005",
    "sellerId": "SEL-205",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-01",
    "appealAvailable": true,
    "createdAt": "2026-08-01T04:07:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 409 days old and shares device fp_3050257d... with 2 other account(s), matching ring RING-01. Seller Sundar Traders carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 409 days old with 90 prior orders — this order (₹7246) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Traders shows a 95% fraud/return-linked rate across 3271 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_3050257d... is shared with 2 other customer account(s).",
        "weight": 20,
        "severity": "critical"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-01: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T04:07:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-01T04:07:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-01 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9008",
    "transactionId": "TXN-50008",
    "customerId": "CUS-1006",
    "sellerId": "SEL-205",
    "deliveryPartnerId": "DLP-305",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-02",
    "appealAvailable": true,
    "createdAt": "2026-08-04T10:01:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 328 days old and shares device fp_464c3455... with 4 other account(s), matching ring RING-02. Seller Sundar Traders carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 328 days old with 56 prior orders — this order (₹986) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Traders shows a 95% fraud/return-linked rate across 3271 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_464c3455... is shared with 4 other customer account(s).",
        "weight": 20,
        "severity": "critical"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-02: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-04T10:01:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-04T10:01:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-02 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9009",
    "transactionId": "TXN-50009",
    "customerId": "CUS-1006",
    "sellerId": "SEL-205",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-02",
    "appealAvailable": true,
    "createdAt": "2026-08-02T04:49:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 328 days old and shares device fp_464c3455... with 4 other account(s), matching ring RING-02. Seller Sundar Traders carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 328 days old with 56 prior orders — this order (₹9948) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Traders shows a 95% fraud/return-linked rate across 3271 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_464c3455... is shared with 4 other customer account(s).",
        "weight": 20,
        "severity": "critical"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-02: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-02T04:49:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-02T04:49:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-02 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9010",
    "transactionId": "TXN-50010",
    "customerId": "CUS-1007",
    "sellerId": "SEL-206",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T11:46:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 217 days old. Seller Sundar Exports carries a 74% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 217 days old with 165 prior orders — this order (₹8000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Exports shows a 74% fraud/return-linked rate across 2519 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T11:46:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9011",
    "transactionId": "TXN-50011",
    "customerId": "CUS-1008",
    "sellerId": "SEL-207",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-03",
    "appealAvailable": true,
    "createdAt": "2026-08-01T01:42:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old and shares device fp_f795c1f6... with 1 other account(s), matching ring RING-03. Seller Zenith Co. carries a 100% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 2 prior orders — this order (₹800) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Co. shows a 100% fraud/return-linked rate across 3 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_f795c1f6... is shared with 1 other customer account(s).",
        "weight": 20,
        "severity": "high"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-03: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T01:42:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-01T01:42:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-03 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9012",
    "transactionId": "TXN-50012",
    "customerId": "CUS-1009",
    "sellerId": "SEL-208",
    "deliveryPartnerId": "DLP-306",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-03",
    "appealAvailable": true,
    "createdAt": "2026-08-07T02:16:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 19 days old and shares device fp_f795c1f6... with 1 other account(s), matching ring RING-03. Seller Zenith Gadgets carries a 98% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 19 days old with 1 prior orders — this order (₹800) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Gadgets shows a 98% fraud/return-linked rate across 435 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_f795c1f6... is shared with 1 other customer account(s).",
        "weight": 20,
        "severity": "high"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-03: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-07T02:16:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-07T02:16:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-03 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9013",
    "transactionId": "TXN-50013",
    "customerId": "CUS-1009",
    "sellerId": "SEL-208",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-03",
    "appealAvailable": true,
    "createdAt": "2026-08-04T07:28:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 19 days old and shares device fp_f795c1f6... with 1 other account(s), matching ring RING-03. Seller Zenith Gadgets carries a 98% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 19 days old with 1 prior orders — this order (₹800) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Gadgets shows a 98% fraud/return-linked rate across 435 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_f795c1f6... is shared with 1 other customer account(s).",
        "weight": 20,
        "severity": "high"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-03: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-04T07:28:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-04T07:28:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-03 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9014",
    "transactionId": "TXN-50014",
    "customerId": "CUS-1010",
    "sellerId": "SEL-209",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-03T21:15:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 314 days old. Seller Bright World carries a 97% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 314 days old with 82 prior orders — this order (₹6670) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Bright World shows a 97% fraud/return-linked rate across 5520 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_5b160806... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-03T21:15:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9015",
    "transactionId": "TXN-50015",
    "customerId": "CUS-1011",
    "sellerId": "SEL-210",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T12:02:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 90 days old. Seller Nova Hub carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 90 days old with 53 prior orders — this order (₹61920) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Nova Hub shows a 75% fraud/return-linked rate across 2092 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T12:02:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9016",
    "transactionId": "TXN-50016",
    "customerId": "CUS-1012",
    "sellerId": "SEL-205",
    "deliveryPartnerId": "DLP-305",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-04",
    "appealAvailable": true,
    "createdAt": "2026-08-05T00:24:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 14 days old and shares device fp_f360e474... with 2 other account(s), matching ring RING-04. Seller Sundar Traders carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 14 days old with 2 prior orders — this order (₹7270) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Traders shows a 95% fraud/return-linked rate across 3271 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_f360e474... is shared with 2 other customer account(s).",
        "weight": 20,
        "severity": "critical"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-04: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T00:24:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-05T00:24:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-04 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9017",
    "transactionId": "TXN-50017",
    "customerId": "CUS-1013",
    "sellerId": "SEL-211",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-04",
    "appealAvailable": true,
    "createdAt": "2026-08-02T17:21:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 62 days old and shares device fp_f360e474... with 2 other account(s), matching ring RING-04. Seller GlowTech Furnishings carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 62 days old with 1 prior orders — this order (₹7270) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller GlowTech Furnishings shows a 95% fraud/return-linked rate across 3420 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_f360e474... is shared with 2 other customer account(s).",
        "weight": 20,
        "severity": "critical"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-04: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-02T17:21:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-02T17:21:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-04 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9018",
    "transactionId": "TXN-50018",
    "customerId": "CUS-1014",
    "sellerId": "SEL-211",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-04",
    "appealAvailable": true,
    "createdAt": "2026-08-01T13:46:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 316 days old and shares device fp_ba113404... with 0 other account(s), matching ring RING-04. Seller GlowTech Furnishings carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 316 days old with 120 prior orders — this order (₹7270) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller GlowTech Furnishings shows a 95% fraud/return-linked rate across 3420 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-04: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T13:46:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-01T13:46:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-04 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9019",
    "transactionId": "TXN-50019",
    "customerId": "CUS-1015",
    "sellerId": "SEL-212",
    "deliveryPartnerId": "DLP-307",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T02:42:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 437 days old. Seller Bright Traders carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 437 days old with 107 prior orders — this order (₹172880) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Bright Traders shows a 76% fraud/return-linked rate across 3518 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T02:42:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9020",
    "transactionId": "TXN-50020",
    "customerId": "CUS-1016",
    "sellerId": "SEL-212",
    "deliveryPartnerId": "DLP-307",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-01T03:08:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 14 days old. Seller Bright Traders carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 14 days old with 4 prior orders — this order (₹12720) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Bright Traders shows a 76% fraud/return-linked rate across 3518 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T03:08:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9021",
    "transactionId": "TXN-50021",
    "customerId": "CUS-1017",
    "sellerId": "SEL-213",
    "deliveryPartnerId": "DLP-307",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-01T18:02:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 93 days old. Seller Home Nest Co. carries a 100% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 93 days old with 47 prior orders — this order (₹6400) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Home Nest Co. shows a 100% fraud/return-linked rate across 6 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T18:02:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9022",
    "transactionId": "TXN-50022",
    "customerId": "CUS-1017",
    "sellerId": "SEL-213",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-07-31T21:29:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 93 days old. Seller Home Nest Co. carries a 100% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 93 days old with 47 prior orders — this order (₹7760) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Home Nest Co. shows a 100% fraud/return-linked rate across 6 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-07-31T21:29:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9023",
    "transactionId": "TXN-50023",
    "customerId": "CUS-1018",
    "sellerId": "SEL-214",
    "deliveryPartnerId": "DLP-308",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-01T11:17:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 5 days old. Seller Nova Gadgets carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 5 days old with 6 prior orders — this order (₹6400) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Nova Gadgets shows a 75% fraud/return-linked rate across 2839 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T11:17:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9024",
    "transactionId": "TXN-50024",
    "customerId": "CUS-1018",
    "sellerId": "SEL-214",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-03T07:19:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 5 days old. Seller Nova Gadgets carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 5 days old with 6 prior orders — this order (₹6400) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Nova Gadgets shows a 75% fraud/return-linked rate across 2839 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-03T07:19:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9025",
    "transactionId": "TXN-50025",
    "customerId": "CUS-1019",
    "sellerId": "SEL-215",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-07T03:01:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 145 days old. Seller Zenith Co. carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 145 days old with 172 prior orders — this order (₹3200) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Co. shows a 75% fraud/return-linked rate across 3082 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-07T03:01:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9026",
    "transactionId": "TXN-50026",
    "customerId": "CUS-1020",
    "sellerId": "SEL-212",
    "deliveryPartnerId": "DLP-308",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-05T23:41:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 164 days old. Seller Bright Traders carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 164 days old with 122 prior orders — this order (₹18080) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Bright Traders shows a 76% fraud/return-linked rate across 3518 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T23:41:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9027",
    "transactionId": "TXN-50027",
    "customerId": "CUS-1021",
    "sellerId": "SEL-215",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-07T19:57:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 546 days old. Seller Zenith Co. carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 546 days old with 36 prior orders — this order (₹12840) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Co. shows a 75% fraud/return-linked rate across 3082 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-07T19:57:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9028",
    "transactionId": "TXN-50028",
    "customerId": "CUS-1022",
    "sellerId": "SEL-215",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-07-31T20:25:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 7 days old. Seller Zenith Co. carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 7 days old with 3 prior orders — this order (₹18080) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Co. shows a 75% fraud/return-linked rate across 3082 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-07-31T20:25:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9029",
    "transactionId": "TXN-50029",
    "customerId": "CUS-1021",
    "sellerId": "SEL-215",
    "deliveryPartnerId": "DLP-308",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-07T00:48:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 546 days old. Seller Zenith Co. carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 546 days old with 36 prior orders — this order (₹22400) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Co. shows a 75% fraud/return-linked rate across 3082 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-07T00:48:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9030",
    "transactionId": "TXN-50030",
    "customerId": "CUS-1021",
    "sellerId": "SEL-215",
    "deliveryPartnerId": "DLP-308",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-07-31T20:20:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 546 days old. Seller Zenith Co. carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 546 days old with 36 prior orders — this order (₹9360) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Co. shows a 75% fraud/return-linked rate across 3082 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-07-31T20:20:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9031",
    "transactionId": "TXN-50031",
    "customerId": "CUS-1019",
    "sellerId": "SEL-215",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T03:27:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 145 days old. Seller Zenith Co. carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 145 days old with 172 prior orders — this order (₹2800) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Co. shows a 75% fraud/return-linked rate across 3082 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T03:27:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9032",
    "transactionId": "TXN-50032",
    "customerId": "CUS-1023",
    "sellerId": "SEL-212",
    "deliveryPartnerId": "DLP-306",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T10:28:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 567 days old. Seller Bright Traders carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 567 days old with 131 prior orders — this order (₹6400) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Bright Traders shows a 76% fraud/return-linked rate across 3518 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T10:28:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9033",
    "transactionId": "TXN-50033",
    "customerId": "CUS-1024",
    "sellerId": "SEL-214",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-02T07:53:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 51 days old. Seller Nova Gadgets carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 51 days old with 4 prior orders — this order (₹8800) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Nova Gadgets shows a 75% fraud/return-linked rate across 2839 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-02T07:53:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9034",
    "transactionId": "TXN-50034",
    "customerId": "CUS-1018",
    "sellerId": "SEL-214",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T20:33:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 5 days old. Seller Nova Gadgets carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 5 days old with 6 prior orders — this order (₹6400) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Nova Gadgets shows a 75% fraud/return-linked rate across 2839 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T20:33:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9035",
    "transactionId": "TXN-50035",
    "customerId": "CUS-1025",
    "sellerId": "SEL-206",
    "deliveryPartnerId": "DLP-305",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-02T09:19:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 96 days old. Seller Sundar Exports carries a 74% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 96 days old with 77 prior orders — this order (₹19200) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Exports shows a 74% fraud/return-linked rate across 2519 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-02T09:19:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9036",
    "transactionId": "TXN-50036",
    "customerId": "CUS-1026",
    "sellerId": "SEL-216",
    "deliveryPartnerId": "DLP-305",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T19:09:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old. Seller Bright Co. carries a 87% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 5 prior orders — this order (₹36000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Bright Co. shows a 87% fraud/return-linked rate across 545 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_168afcd7... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T19:09:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9037",
    "transactionId": "TXN-50037",
    "customerId": "CUS-1023",
    "sellerId": "SEL-212",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-01T22:27:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 567 days old. Seller Bright Traders carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 567 days old with 131 prior orders — this order (₹1200) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Bright Traders shows a 76% fraud/return-linked rate across 3518 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T22:27:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9038",
    "transactionId": "TXN-50038",
    "customerId": "CUS-1026",
    "sellerId": "SEL-216",
    "deliveryPartnerId": "DLP-308",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-05T22:24:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old. Seller Bright Co. carries a 87% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 5 prior orders — this order (₹36000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Bright Co. shows a 87% fraud/return-linked rate across 545 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_168afcd7... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T22:24:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9039",
    "transactionId": "TXN-50039",
    "customerId": "CUS-1027",
    "sellerId": "SEL-212",
    "deliveryPartnerId": "DLP-306",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-05T07:06:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 265 days old. Seller Bright Traders carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 265 days old with 172 prior orders — this order (₹10959) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Bright Traders shows a 76% fraud/return-linked rate across 3518 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T07:06:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9040",
    "transactionId": "TXN-50040",
    "customerId": "CUS-1028",
    "sellerId": "SEL-217",
    "deliveryPartnerId": "DLP-305",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-03T06:36:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 539 days old. Seller Zenith Hub carries a 74% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 539 days old with 71 prior orders — this order (₹72000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Hub shows a 74% fraud/return-linked rate across 3141 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-03T06:36:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9041",
    "transactionId": "TXN-50041",
    "customerId": "CUS-1028",
    "sellerId": "SEL-217",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-05T13:25:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 539 days old. Seller Zenith Hub carries a 74% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 539 days old with 71 prior orders — this order (₹79520) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Hub shows a 74% fraud/return-linked rate across 3141 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T13:25:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9042",
    "transactionId": "TXN-50042",
    "customerId": "CUS-1029",
    "sellerId": "SEL-218",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-02T11:03:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 356 days old. Seller EverGreen Gadgets carries a 96% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 356 days old with 17 prior orders — this order (₹3219) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller EverGreen Gadgets shows a 96% fraud/return-linked rate across 884 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_5f71400c... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-02T11:03:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9043",
    "transactionId": "TXN-50043",
    "customerId": "CUS-1030",
    "sellerId": "SEL-219",
    "deliveryPartnerId": "DLP-304",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-03T20:34:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 347 days old. Seller Sundar Furnishings carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 347 days old with 98 prior orders — this order (₹4720) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Furnishings shows a 76% fraud/return-linked rate across 4430 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-03T20:34:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9044",
    "transactionId": "TXN-50044",
    "customerId": "CUS-1031",
    "sellerId": "SEL-206",
    "deliveryPartnerId": "DLP-307",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-02T11:39:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 61 days old. Seller Sundar Exports carries a 74% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 61 days old with 2 prior orders — this order (₹8000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Exports shows a 74% fraud/return-linked rate across 2519 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-02T11:39:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9045",
    "transactionId": "TXN-50045",
    "customerId": "CUS-1032",
    "sellerId": "SEL-220",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-07T19:29:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 76 days old. Seller Zenith Exports carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 76 days old with 5 prior orders — this order (₹8000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Exports shows a 75% fraud/return-linked rate across 3489 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-07T19:29:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9046",
    "transactionId": "TXN-50046",
    "customerId": "CUS-1033",
    "sellerId": "SEL-220",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T20:51:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 84 days old. Seller Zenith Exports carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 84 days old with 6 prior orders — this order (₹9360) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Exports shows a 75% fraud/return-linked rate across 3489 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T20:51:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9047",
    "transactionId": "TXN-50047",
    "customerId": "CUS-1034",
    "sellerId": "SEL-221",
    "deliveryPartnerId": "DLP-306",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-03T07:55:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old. Seller Falcon Furnishings carries a 81% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 4 prior orders — this order (₹20000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Falcon Furnishings shows a 81% fraud/return-linked rate across 609 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_6e5bd31f... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-03T07:55:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9048",
    "transactionId": "TXN-50048",
    "customerId": "CUS-1035",
    "sellerId": "SEL-220",
    "deliveryPartnerId": "DLP-305",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T00:38:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 28 days old. Seller Zenith Exports carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 28 days old with 6 prior orders — this order (₹11680) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Exports shows a 75% fraud/return-linked rate across 3489 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T00:38:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9049",
    "transactionId": "TXN-50049",
    "customerId": "CUS-1036",
    "sellerId": "SEL-219",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-01T02:41:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 49 days old. Seller Sundar Furnishings carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 49 days old with 2 prior orders — this order (₹18080) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Furnishings shows a 76% fraud/return-linked rate across 4430 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T02:41:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9050",
    "transactionId": "TXN-50050",
    "customerId": "CUS-1035",
    "sellerId": "SEL-220",
    "deliveryPartnerId": "DLP-304",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T04:06:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 28 days old. Seller Zenith Exports carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 28 days old with 6 prior orders — this order (₹9360) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Exports shows a 75% fraud/return-linked rate across 3489 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T04:06:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9051",
    "transactionId": "TXN-50051",
    "customerId": "CUS-1037",
    "sellerId": "SEL-206",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-03T20:19:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old. Seller Sundar Exports carries a 74% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 6 prior orders — this order (₹34298) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Exports shows a 74% fraud/return-linked rate across 2519 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-03T20:19:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9052",
    "transactionId": "TXN-50052",
    "customerId": "CUS-1038",
    "sellerId": "SEL-215",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-07T16:07:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 470 days old. Seller Zenith Co. carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 470 days old with 15 prior orders — this order (₹6000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Co. shows a 75% fraud/return-linked rate across 3082 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-07T16:07:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9053",
    "transactionId": "TXN-50053",
    "customerId": "CUS-1039",
    "sellerId": "SEL-219",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-05T14:49:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 449 days old. Seller Sundar Furnishings carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 449 days old with 121 prior orders — this order (₹50560) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Furnishings shows a 76% fraud/return-linked rate across 4430 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T14:49:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9054",
    "transactionId": "TXN-50054",
    "customerId": "CUS-1040",
    "sellerId": "SEL-219",
    "deliveryPartnerId": "DLP-307",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-02T03:09:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old. Seller Sundar Furnishings carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 3 prior orders — this order (₹3920) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Furnishings shows a 76% fraud/return-linked rate across 4430 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-02T03:09:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9055",
    "transactionId": "TXN-50055",
    "customerId": "CUS-1041",
    "sellerId": "SEL-222",
    "deliveryPartnerId": "DLP-305",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-01",
    "appealAvailable": true,
    "createdAt": "2026-08-02T14:54:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 212 days old and shares device fp_3050257d... with 2 other account(s), matching ring RING-01. Seller Nova World carries a 93% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 212 days old with 76 prior orders — this order (₹8000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Nova World shows a 93% fraud/return-linked rate across 385 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_3050257d... is shared with 2 other customer account(s).",
        "weight": 20,
        "severity": "critical"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-01: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-02T14:54:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-02T14:54:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-01 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9056",
    "transactionId": "TXN-50056",
    "customerId": "CUS-1042",
    "sellerId": "SEL-223",
    "deliveryPartnerId": "DLP-301",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-01T18:47:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 617 days old. Seller Sundar Traders carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 617 days old with 138 prior orders — this order (₹2402) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Traders shows a 95% fraud/return-linked rate across 188 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T18:47:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9057",
    "transactionId": "TXN-50057",
    "customerId": "CUS-1043",
    "sellerId": "SEL-212",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-05T18:00:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 476 days old. Seller Bright Traders carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 476 days old with 122 prior orders — this order (₹5200) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Bright Traders shows a 76% fraud/return-linked rate across 3518 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T18:00:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9058",
    "transactionId": "TXN-50058",
    "customerId": "CUS-1044",
    "sellerId": "SEL-215",
    "deliveryPartnerId": "DLP-306",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T05:21:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 226 days old. Seller Zenith Co. carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 226 days old with 54 prior orders — this order (₹26800) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Co. shows a 75% fraud/return-linked rate across 3082 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T05:21:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9059",
    "transactionId": "TXN-50059",
    "customerId": "CUS-1045",
    "sellerId": "SEL-206",
    "deliveryPartnerId": "DLP-307",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-07T03:09:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 457 days old. Seller Sundar Exports carries a 74% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 457 days old with 152 prior orders — this order (₹26800) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Exports shows a 74% fraud/return-linked rate across 2519 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-07T03:09:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9060",
    "transactionId": "TXN-50060",
    "customerId": "CUS-1046",
    "sellerId": "SEL-211",
    "deliveryPartnerId": "DLP-304",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-01T11:01:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 73 days old. Seller GlowTech Furnishings carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 73 days old with 1 prior orders — this order (₹4109) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller GlowTech Furnishings shows a 95% fraud/return-linked rate across 3420 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-01T11:01:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9061",
    "transactionId": "TXN-50061",
    "customerId": "CUS-1047",
    "sellerId": "SEL-224",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-02",
    "appealAvailable": true,
    "createdAt": "2026-08-07T02:42:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old and shares device fp_464c3455... with 4 other account(s), matching ring RING-02. Seller Home Nest Co. carries a 86% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 1 prior orders — this order (₹18000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Home Nest Co. shows a 86% fraud/return-linked rate across 260 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_464c3455... is shared with 4 other customer account(s).",
        "weight": 20,
        "severity": "critical"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-02: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-07T02:42:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-07T02:42:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-02 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9062",
    "transactionId": "TXN-50062",
    "customerId": "CUS-1048",
    "sellerId": "SEL-225",
    "deliveryPartnerId": "DLP-306",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-02",
    "appealAvailable": true,
    "createdAt": "2026-08-05T13:33:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old and shares device fp_464c3455... with 4 other account(s), matching ring RING-02. Seller Prime Furnishings carries a 88% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 5 prior orders — this order (₹18000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Prime Furnishings shows a 88% fraud/return-linked rate across 401 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_464c3455... is shared with 4 other customer account(s).",
        "weight": 20,
        "severity": "critical"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-02: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T13:33:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-05T13:33:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-02 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9063",
    "transactionId": "TXN-50063",
    "customerId": "CUS-1048",
    "sellerId": "SEL-225",
    "deliveryPartnerId": "DLP-302",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-02",
    "appealAvailable": true,
    "createdAt": "2026-08-02T16:29:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 0 days old and shares device fp_464c3455... with 4 other account(s), matching ring RING-02. Seller Prime Furnishings carries a 88% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 0 days old with 5 prior orders — this order (₹18000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Prime Furnishings shows a 88% fraud/return-linked rate across 401 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_464c3455... is shared with 4 other customer account(s).",
        "weight": 20,
        "severity": "critical"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-02: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-02T16:29:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-02T16:29:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-02 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9064",
    "transactionId": "TXN-50064",
    "customerId": "CUS-1049",
    "sellerId": "SEL-219",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-05T00:23:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 149 days old. Seller Sundar Furnishings carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 149 days old with 139 prior orders — this order (₹8000) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Furnishings shows a 76% fraud/return-linked rate across 4430 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T00:23:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9065",
    "transactionId": "TXN-50065",
    "customerId": "CUS-1049",
    "sellerId": "SEL-219",
    "deliveryPartnerId": "DLP-306",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-04T21:07:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 149 days old. Seller Sundar Furnishings carries a 76% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 149 days old with 139 prior orders — this order (₹9360) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Furnishings shows a 76% fraud/return-linked rate across 4430 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-04T21:07:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9066",
    "transactionId": "TXN-50066",
    "customerId": "CUS-1014",
    "sellerId": "SEL-211",
    "deliveryPartnerId": "DLP-304",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-04",
    "appealAvailable": true,
    "createdAt": "2026-08-05T12:41:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 316 days old and shares device fp_ba113404... with 0 other account(s), matching ring RING-04. Seller GlowTech Furnishings carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 316 days old with 120 prior orders — this order (₹5583) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "medium"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller GlowTech Furnishings shows a 95% fraud/return-linked rate across 3420 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-04: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T12:41:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-05T12:41:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-04 based on shared device fingerprint."
      }
    ]
  },
  {
    "id": "CASE-9067",
    "transactionId": "TXN-50067",
    "customerId": "CUS-1035",
    "sellerId": "SEL-220",
    "deliveryPartnerId": "DLP-304",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-06T06:34:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 28 days old. Seller Zenith Exports carries a 75% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 28 days old with 6 prior orders — this order (₹9360) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Exports shows a 75% fraud/return-linked rate across 3489 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-06T06:34:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9068",
    "transactionId": "TXN-50068",
    "customerId": "CUS-1050",
    "sellerId": "SEL-203",
    "deliveryPartnerId": "DLP-306",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-07T00:12:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 85 days old. Seller Sundar Exports carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 85 days old with 3 prior orders — this order (₹1141) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Exports shows a 95% fraud/return-linked rate across 1493 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-07T00:12:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9069",
    "transactionId": "TXN-50069",
    "customerId": "CUS-1050",
    "sellerId": "SEL-203",
    "deliveryPartnerId": "DLP-303",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "appealAvailable": true,
    "createdAt": "2026-08-02T23:03:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 85 days old. Seller Sundar Exports carries a 95% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 85 days old with 3 prior orders — this order (₹1141) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Sundar Exports shows a 95% fraud/return-linked rate across 1493 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_ba113404... shows no other linked accounts in this sample.",
        "weight": 20,
        "severity": "low"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Isolation-forest anomaly score places this transaction in the tail of the score distribution.",
        "weight": 18,
        "severity": "medium"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-02T23:03:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      }
    ]
  },
  {
    "id": "CASE-9070",
    "transactionId": "TXN-50070",
    "customerId": "CUS-1009",
    "sellerId": "SEL-208",
    "deliveryPartnerId": "DLP-308",
    "riskScore": 60,
    "confidence": 79,
    "status": "open",
    "recommendedAction": "hold",
    "fraudRingId": "RING-03",
    "appealAvailable": true,
    "createdAt": "2026-08-05T09:56:00Z",
    "explanation": "This transaction scored 60/100 combining a real IsolationForest anomaly score (0.00) with graph-connectivity risk (0.80) from the trained entity graph. The customer's account is 19 days old and shares device fp_f795c1f6... with 1 other account(s), matching ring RING-03. Seller Zenith Gadgets carries a 98% return/fraud-linked rate in this dataset.",
    "evidence": [
      {
        "id": "EV-1",
        "category": "behaviour",
        "summary": "Account is 19 days old with 1 prior orders — this order (₹800) is well above typical basket size for the account.",
        "weight": 22,
        "severity": "high"
      },
      {
        "id": "EV-2",
        "category": "seller",
        "summary": "Seller Zenith Gadgets shows a 98% fraud/return-linked rate across 435 disputes in this sample.",
        "weight": 24,
        "severity": "critical"
      },
      {
        "id": "EV-3",
        "category": "device",
        "summary": "Device fp_f795c1f6... is shared with 1 other customer account(s).",
        "weight": 20,
        "severity": "high"
      },
      {
        "id": "EV-4",
        "category": "ip",
        "summary": "Originating IP flagged as a known proxy/VPN exit node.",
        "weight": 16,
        "severity": "high"
      },
      {
        "id": "EV-5",
        "category": "graph",
        "summary": "Linked to fraud ring RING-03: a device-sharing cluster flagged in this investigation window.",
        "weight": 18,
        "severity": "critical"
      }
    ],
    "auditLog": [
      {
        "id": "AL-1",
        "timestamp": "2026-08-05T09:56:00Z",
        "actor": "AI Engine",
        "action": "Case opened automatically — risk score 60 exceeded auto-flag threshold."
      },
      {
        "id": "AL-2",
        "timestamp": "2026-08-05T09:56:00Z",
        "actor": "AI Engine",
        "action": "Linked to fraud ring RING-03 based on shared device fingerprint."
      }
    ]
  }
];

export const cases: Case[] = rawCases.map((c: any) => ({ ...c, investigationSteps: standardInvestigationSteps })) as Case[];
