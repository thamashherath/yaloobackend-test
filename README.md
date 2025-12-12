# Gift Card Management System - Backend Architecture

## Overview

The Gift Card Management System backend is built using a **microservices architecture** pattern with **NestJS** framework. The system consists of 8 independent services that communicate with each other through various mechanisms including HTTP REST APIs, message patterns, and shared database operations.

## Architecture Diagram

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Admin Panel   │    │   Mobile App    │
│   (Flutter)     │    │   (React.js)    │    │   (Flutter)     │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          └──────────────────────┼──────────────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │      API Gateway        │
                    │    (Load Balancer)      │
                    └────────────┬────────────┘
                                 │
        ┌────────────────────────┼────────────────────────┐
        │                        │                        │
┌───────▼───────┐    ┌─────────▼────────┐    ┌─────────▼────────┐
│ User Service  │    │ Merchant Service │    │ Giftcard Service │
│   Port 3001   │    │   Port 3002      │    │   Port 3010      │
└───────┬───────┘    └─────────┬────────┘    └─────────┬────────┘
        │                      │                       │
        └──────────────────────┼───────────────────────┘
                               │
┌──────────────────────────────┼──────────────────────────────┐
│                              │                              │
┌─────────▼────────┐  ┌───────▼────────┐  ┌─────────▼────────┐
│Transaction Service│  │Complaint Service│  │Notification Svc  │
│   Port 3004      │  │   Port 3005     │  │   Port 3006      │
└─────────┬────────┘  └───────┬────────┘  └─────────┬────────┘
          │                   │                     │
          └───────────────────┼─────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
┌───────▼───────┐    ┌───────▼────────┐    ┌──────▼──────┐
│ Admin Service │    │   Log Service   │    │   MySQL     │
│   Port 3007   │    │ (Internal Only) │    │  Database   │
└───────────────┘    └────────────────┘    │  Cluster    │
                                           └─────────────┘
```

## Service Communication Patterns

### 1. HTTP REST API Communication
- **External Communication**: Frontend applications communicate with services through HTTP REST APIs
- **Inter-Service Communication**: Services communicate with each other using HTTP requests for real-time operations
- **API Gateway Pattern**: All external requests route through designated entry points

### 2. Message Pattern Communication (Microservices)
- **Asynchronous Communication**: Services use NestJS microservice message patterns for non-blocking operations
- **Event-Driven Architecture**: Services publish and subscribe to events for loose coupling
- **Message Queuing**: Background tasks and notifications are handled asynchronously

### 3. Database Communication
- **Database Per Service**: Each service has its own dedicated MySQL database
- **Data Consistency**: Services maintain data consistency through careful transaction management
- **Shared Reference Data**: Services share entity IDs for cross-service data relationships

## Detailed Service Architecture

### Core Business Services

#### 1. User Service (Port 3001)
**Primary Responsibilities:**
- User registration and authentication
- Profile management
- OTP verification system
- User rating system

**Database:** `enig_giftcard_user`

**Communication Patterns:**
- **Inbound**: HTTP REST from mobile app, admin panel
- **Outbound**: Message patterns to Notification Service, HTTP to other services
- **Events Published**: `user_registered`, `user_updated`, `user_deleted`
- **Events Consumed**: None

#### 2. Merchant Service (Port 3002)
**Primary Responsibilities:**
- Merchant onboarding and management
- Category management
- Offer and promotion management
- Merchant profile operations

**Database:** `enig_giftcard_merchant`

**Communication Patterns:**
- **Inbound**: HTTP REST from admin panel, Gift Card Service
- **Outbound**: Message patterns to Notification Service, HTTP to Gift Card Service
- **Events Published**: `merchant_created`, `merchant_updated`, `offer_created`
- **Events Consumed**: None

#### 3. Gift Card Service (Port 3010)
**Primary Responsibilities:**
- Gift card lifecycle management
- Cart operations
- Gift card category and design management
- Redemption logic

**Database:** `enig_giftcard`

**Communication Patterns:**
- **Inbound**: HTTP REST from mobile app, Transaction Service
- **Outbound**: HTTP to Merchant Service, Message patterns to Transaction Service, Notification Service
- **Events Published**: `giftcard_created`, `giftcard_redeemed`, `cart_updated`
- **Events Consumed**: `transaction_completed`, `merchant_updated`

#### 4. Transaction Service (Port 3004)
**Primary Responsibilities:**
- Payment processing
- Transaction recording
- Integration with Genie payment gateway
- Financial operations

**Database:** `enig_giftcard_transactions`

**Communication Patterns:**
- **Inbound**: HTTP REST from mobile app, Gift Card Service
- **Outbound**: HTTP to external payment gateway, Message patterns to Gift Card Service, Notification Service
- **Events Published**: `transaction_created`, `transaction_completed`, `payment_failed`
- **Events Consumed**: `giftcard_created`, `cart_checkout`

### Support Services

#### 5. Complaint Service (Port 3005)
**Primary Responsibilities:**
- Customer support ticket management
- Complaint resolution
- File attachment handling
- Issue tracking

**Database:** `enig_giftcard_complaint`

**Communication Patterns:**
- **Inbound**: HTTP REST from mobile app, admin panel
- **Outbound**: Message patterns to Notification Service, Admin Service
- **Events Published**: `complaint_created`, `complaint_resolved`
- **Events Consumed**: None

#### 6. Notification Service (Port 3006)
**Primary Responsibilities:**
- Push notification delivery
- Email notifications
- SMS notifications
- Notification status tracking

**Database:** `enig_giftcard_notifications`

**Communication Patterns:**
- **Inbound**: Message patterns from all services
- **Outbound**: HTTP to external notification services (FCM, SMS gateways)
- **Events Published**: `notification_sent`, `notification_failed`
- **Events Consumed**: All service events for notification triggers

#### 7. Admin Service (Port 3007)
**Primary Responsibilities:**
- Administrative user management
- FAQ management
- System notices
- Admin authentication

**Database:** `enig_giftcard_admin`

**Communication Patterns:**
- **Inbound**: HTTP REST from admin panel
- **Outbound**: HTTP to all services for administrative operations
- **Events Published**: `admin_action`, `system_notice`
- **Events Consumed**: `complaint_created`, `transaction_failed`

#### 8. Log Service (Internal Only)
**Primary Responsibilities:**
- Centralized logging
- Audit trail management
- System monitoring
- Error tracking

**Database:** `enig_giftcard_logs`

**Communication Patterns:**
- **Inbound**: Message patterns from all services
- **Outbound**: None (data sink)
- **Events Published**: None
- **Events Consumed**: All system events for logging

## Data Flow Examples

### 1. Gift Card Purchase Flow
```
1. Mobile App → Gift Card Service (create cart item)
2. Gift Card Service → Merchant Service (validate merchant)
3. Mobile App → Transaction Service (initiate payment)
4. Transaction Service → External Gateway (process payment)
5. Transaction Service → Gift Card Service (confirm purchase)
6. Gift Card Service → Notification Service (send confirmation)
7. All Services → Log Service (audit trail)
```

### 2. User Registration Flow
```
1. Mobile App → User Service (register request)
2. User Service → User Service (generate OTP)
3. User Service → Notification Service (send OTP)
4. Mobile App → User Service (verify OTP)
5. User Service → Notification Service (welcome message)
6. User Service → Log Service (user created event)
```

### 3. Complaint Resolution Flow
```
1. Mobile App → Complaint Service (create complaint)
2. Complaint Service → Admin Service (notify admin)
3. Admin Panel → Admin Service (assign complaint)
4. Admin Panel → Complaint Service (resolve complaint)
5. Complaint Service → Notification Service (notify user)
6. All Services → Log Service (audit trail)
```

## Security Architecture

### Authentication & Authorization
- **JWT Token Based**: All services use JWT tokens for authentication
- **Service-to-Service**: Internal API keys for microservice communication
- **Role-Based Access**: Different access levels for users, merchants, and admins

### Data Security
- **Database Isolation**: Each service has its own database
- **Encrypted Communication**: HTTPS for all external communication
- **Data Validation**: Input validation at service boundaries

## Scalability Considerations

### Horizontal Scaling
- **Stateless Services**: All services are stateless for easy scaling
- **Load Balancing**: Services can run multiple instances behind load balancers
- **Database Scaling**: Individual database optimization per service

### Performance Optimization
- **Caching**: Redis caching for frequently accessed data
- **Async Processing**: Background tasks for non-critical operations
- **Database Indexing**: Optimized queries and proper indexing

## Deployment Architecture

### Containerization
- **Docker Containers**: Each service runs in its own container
- **Container Orchestration**: Kubernetes or Docker Swarm for production
- **Health Checks**: Automated health monitoring and recovery

### Environment Management
- **Configuration Management**: Environment-specific configurations
- **Secret Management**: Secure handling of API keys and database credentials
- **Monitoring**: Centralized logging and monitoring solutions

## Message Patterns Reference

### Inter-Service Messages
- `get_user` - User Service provides user details
- `get_merchant` - Merchant Service provides merchant details
- `update_giftcards_transaction_id` - Update gift cards with transaction ID
- `create_notification` - Create notification for user
- `create_log` - Log system events

### Event Types
- **User Events**: Registration, updates, deletion
- **Transaction Events**: Payment processing, completion, failure
- **Gift Card Events**: Creation, redemption, transfer
- **System Events**: Admin actions, errors, audit logs

This architecture ensures scalability, maintainability, and clear separation of concerns while enabling efficient communication between services.
