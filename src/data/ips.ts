import type { IPRecord } from './models';

export const ips: IPRecord[] = [
  {
    "id": "IP-1",
    "address": "19.48.187.150",
    "reputation": "flagged",
    "linkedDeviceIds": [
      "DEV-1"
    ],
    "geo": "Mumbai",
    "isp": "Airtel"
  },
  {
    "id": "IP-2",
    "address": "149.96.190.25",
    "reputation": "clean",
    "linkedDeviceIds": [
      "DEV-4"
    ],
    "geo": "Jaipur",
    "isp": "ACT Fibernet"
  },
  {
    "id": "IP-3",
    "address": "11.39.160.88",
    "reputation": "clean",
    "linkedDeviceIds": [
      "DEV-6"
    ],
    "geo": "Jaipur",
    "isp": "ACT Fibernet"
  },
  {
    "id": "IP-4",
    "address": "177.13.152.251",
    "reputation": "clean",
    "linkedDeviceIds": [
      "DEV-9"
    ],
    "geo": "Bengaluru",
    "isp": "Jio"
  },
  {
    "id": "IP-5",
    "address": "203.170.44.206",
    "reputation": "clean",
    "linkedDeviceIds": [
      "DEV-11"
    ],
    "geo": "Kochi",
    "isp": "Vodafone Idea"
  },
  {
    "id": "IP-6",
    "address": "108.67.31.233",
    "reputation": "clean",
    "linkedDeviceIds": [
      "DEV-3"
    ],
    "geo": "Pune",
    "isp": "ACT Fibernet"
  },
  {
    "id": "IP-7",
    "address": "26.231.14.195",
    "reputation": "clean",
    "linkedDeviceIds": [
      "DEV-5"
    ],
    "geo": "Jaipur",
    "isp": "ACT Fibernet"
  }
];
