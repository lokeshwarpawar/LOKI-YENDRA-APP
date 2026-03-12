# Yendra SOP - Deployment Plan (Phase 4)

## Infrastructure Overview
- **Frontend/Dashboard:** Vercel (Edge Functions enabled for Next.js 16)
- **Real-time Middleware:** AWS IoT Core (MQTT)
- **Database:** AWS RDS (PostgreSQL) + AWS Timestream (Hardware logs)
- **AI Processing:** AWS Lambda (OpenCV logic)

## Deployment Steps

### 1. Frontend (Vercel)
- **Next.js Integration:** Automated deployments via GitHub.
- **Environment Variables:**
  - `NEXT_PUBLIC_AWS_IOT_ENDPOINT`: Your unique AWS IoT endpoint.
  - `POSTGRES_PRISMA_URL`: Connection string for RDS.
  - `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY`: For SDK access.

### 2. Hardware Connectivity (AWS IoT Core)
- **Provisioning:** Use AWS IoT "Things" for each camera/NVR unit.
- **Certificates:** Generate unique X.509 certificates for each site gateway to ensure end-to-end encryption.
- **Rules Engine:** Configure IoT Rules to forward "Video Loss" or "HDD Error" events directly to the `service_tickets` table in PostgreSQL via Lambda.

### 3. Proactive Health Monitoring
- **Heartbeat Logic:** Devices publish to `yendra/health/{site_id}/{device_id}` every 60 seconds.
- **Auto-Dispatch:** If a heartbeat is missed for > 5 minutes, a Lambda function triggers a notification to the nearest technician in the `apps/pwa-tech`.

### 4. CI/CD Pipeline
- **GitHub Actions:**
  - Linting and Jest testing for `packages/logic`.
  - Automated `turbo build`.
  - Deployment to Vercel (Staging/Production).

---
*Yendra Techno Solution - Building a Safer Future with AI Intelligence.*
