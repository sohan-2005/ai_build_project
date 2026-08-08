import type { FraudRing } from './models';

export const fraudRings: FraudRing[] = [
  {
    "id": "RING-01",
    "label": "Device-linked cluster 1",
    "memberType": "mixed",
    "customerIds": [
      "CUS-1003",
      "CUS-1005",
      "CUS-1041"
    ],
    "sellerIds": [
      "SEL-203",
      "SEL-205",
      "SEL-222"
    ],
    "sharedDeviceIds": [
      "DEV-3"
    ],
    "sharedIpIds": [],
    "totalExposure": 27687.28,
    "detectedAt": "2026-08-07T19:40:00Z",
    "pattern": "Multiple accounts transacting from the same device fingerprint within a short window."
  },
  {
    "id": "RING-02",
    "label": "Device-linked cluster 2",
    "memberType": "mixed",
    "customerIds": [
      "CUS-1006",
      "CUS-1047",
      "CUS-1048",
      "CUS-1053",
      "CUS-1061"
    ],
    "sellerIds": [
      "SEL-205",
      "SEL-224",
      "SEL-225",
      "SEL-227",
      "SEL-229"
    ],
    "sharedDeviceIds": [
      "DEV-5"
    ],
    "sharedIpIds": [],
    "totalExposure": 87778.0,
    "detectedAt": "2026-08-07T19:40:00Z",
    "pattern": "Multiple accounts transacting from the same device fingerprint within a short window."
  },
  {
    "id": "RING-03",
    "label": "Device-linked cluster 3",
    "memberType": "mixed",
    "customerIds": [
      "CUS-1008",
      "CUS-1009"
    ],
    "sellerIds": [
      "SEL-207",
      "SEL-208"
    ],
    "sharedDeviceIds": [
      "DEV-6"
    ],
    "sharedIpIds": [],
    "totalExposure": 3200.0,
    "detectedAt": "2026-08-07T19:40:00Z",
    "pattern": "Multiple accounts transacting from the same device fingerprint within a short window."
  },
  {
    "id": "RING-04",
    "label": "Device-linked cluster 4",
    "memberType": "mixed",
    "customerIds": [
      "CUS-1012",
      "CUS-1013",
      "CUS-1014"
    ],
    "sellerIds": [
      "SEL-205",
      "SEL-211"
    ],
    "sharedDeviceIds": [
      "DEV-8"
    ],
    "sharedIpIds": [],
    "totalExposure": 27392.08,
    "detectedAt": "2026-08-07T19:40:00Z",
    "pattern": "Multiple accounts transacting from the same device fingerprint within a short window."
  }
];
