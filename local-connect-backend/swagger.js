const swaggerJsdoc = require('swagger-jsdoc');

const definition = {
  openapi: '3.0.3',
  info: {
    title: 'Local Connect API',
    version: '1.0.0',
    description:
      'REST API for the Local Connect mobile app — a marketplace for local home services ' +
      '(plumbing, electrical, carpentry, etc.). Backend built with Express + MongoDB.',
    contact: { name: 'Local Connect Team' },
  },
  servers: [
    { url: 'http://localhost:3000/api', description: 'Local dev' },
    { url: 'https://public-repo-j9sl.onrender.com/api', description: 'Hosted (Render)' },
  ],
  tags: [
    { name: 'Auth', description: 'Signup, login, password reset, profile' },
    { name: 'Categories', description: 'Service categories' },
    { name: 'Services', description: 'Individual services within a category' },
    { name: 'Bookings', description: 'User bookings + admin management' },
    { name: 'Requests', description: 'Service requests (derived from bookings)' },
    { name: 'Notifications', description: 'User notifications' },
    { name: 'Chat', description: 'Live chat messages' },
    { name: 'Contact Support', description: 'Contact / support requests' },
    { name: 'Users', description: 'User CRUD (admin)' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'JWT obtained from /auth/login. Pass as `Authorization: Bearer <token>`.',
      },
    },
    schemas: {
      // ----- Domain models -----
      User: {
        type: 'object',
        properties: {
          _id: { type: 'string', example: '6650f1a1a2c3b8d9e0f12345' },
          fullName: { type: 'string', example: 'Admin User' },
          email: { type: 'string', format: 'email', example: 'admin@gmail.com' },
          phoneNumber: { type: 'string', example: '1234567890' },
          location: { type: 'string', example: '' },
          role: { type: 'string', enum: ['user', 'admin'], example: 'user' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Category: {
        type: 'object',
        required: ['name', 'image'],
        properties: {
          _id: { type: 'string', example: '6650f1a1a2c3b8d9e0f00001' },
          name: { type: 'string', example: 'Plumbing' },
          image: { type: 'string', example: 'assets/plumbing.png' },
          description: { type: 'string', example: 'Expert plumbing services and repairs' },
          isActive: { type: 'boolean', example: true },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Service: {
        type: 'object',
        required: ['name', 'description', 'imageUrl', 'category', 'price'],
        properties: {
          _id: { type: 'string' },
          name: { type: 'string', example: 'Leak Repair' },
          description: { type: 'string', example: 'Fix leaking pipes and faucets.' },
          imageUrl: { type: 'string', example: 'assets/leak-repair.png' },
          category: { type: 'string', example: 'Plumbing' },
          price: { type: 'number', example: 20 },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
      Booking: {
        type: 'object',
        required: ['category', 'service', 'date', 'time', 'location', 'userId'],
        properties: {
          _id: { type: 'string' },
          category: { type: 'string', example: 'Plumbing' },
          service: { type: 'string', example: 'Leak Repair' },
          estimatedCost: { type: 'number', example: 20 },
          date: { type: 'string', example: '2026-06-15' },
          time: { type: 'string', example: '14:00' },
          location: { type: 'string', example: '123 Main St, City' },
          additionalInstructions: { type: 'string', example: 'Please call before arriving.' },
          status: {
            type: 'string',
            enum: ['pending', 'confirmed', 'cancelled', 'completed'],
            example: 'pending',
          },
          userId: { type: 'string', example: '6650f1a1a2c3b8d9e0f12345' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Notification: {
        type: 'object',
        properties: {
          _id: { type: 'string' },
          userId: { type: 'string' },
          title: { type: 'string', example: 'Booking Confirmed' },
          message: { type: 'string', example: 'Your booking has been confirmed.' },
          timestamp: { type: 'string', format: 'date-time' },
          isRead: { type: 'boolean', example: false },
        },
      },
      ChatMessage: {
        type: 'object',
        properties: {
          _id: { type: 'string' },
          userId: { type: 'string' },
          text: { type: 'string', example: 'Hello, I need help.' },
          type: { type: 'string', enum: ['text', 'audio'], example: 'text' },
          audioLength: { type: 'string', nullable: true },
          timestamp: { type: 'string', format: 'date-time' },
        },
      },
      ContactSupport: {
        type: 'object',
        required: ['subject', 'message'],
        properties: {
          _id: { type: 'string' },
          subject: { type: 'string', example: 'Issue with booking' },
          message: { type: 'string', example: 'My booking was not confirmed.' },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
      // ----- Auth payload schemas -----
      SignupRequest: {
        type: 'object',
        required: ['fullName', 'email', 'phoneNumber', 'password'],
        properties: {
          fullName: { type: 'string', example: 'Jane Doe' },
          email: { type: 'string', format: 'email', example: 'jane@example.com' },
          phoneNumber: { type: 'string', example: '+15551234567' },
          password: { type: 'string', format: 'password', minLength: 6, example: 'secret123' },
        },
      },
      LoginRequest: {
        type: 'object',
        required: ['password'],
        properties: {
          email: { type: 'string', format: 'email', example: 'admin@gmail.com' },
          phoneNumber: { type: 'string', example: '' },
          password: { type: 'string', format: 'password', example: 'admin123' },
        },
      },
      AuthResponse: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Login successful' },
          token: { type: 'string', description: 'JWT, valid for 7 days' },
          user: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              fullName: { type: 'string' },
              email: { type: 'string' },
              phoneNumber: { type: 'string' },
            },
          },
        },
      },
      ForgotPasswordRequest: {
        type: 'object',
        required: ['phoneNumber'],
        properties: {
          phoneNumber: { type: 'string', example: '+15551234567' },
        },
      },
      ResetPasswordRequest: {
        type: 'object',
        required: ['phoneNumber', 'otp', 'newPassword'],
        properties: {
          phoneNumber: { type: 'string', example: '+15551234567' },
          otp: { type: 'string', minLength: 4, maxLength: 4, example: '1234' },
          newPassword: { type: 'string', format: 'password', example: 'newSecret123' },
        },
      },
      ProfileUpdateRequest: {
        type: 'object',
        properties: {
          fullName: { type: 'string' },
          email: { type: 'string', format: 'email' },
          phoneNumber: { type: 'string' },
          location: { type: 'string' },
        },
      },
      BookingCreateRequest: {
        type: 'object',
        required: ['category', 'service', 'date', 'time', 'location'],
        properties: {
          category: { type: 'string', example: 'Plumbing' },
          service: { type: 'string', example: 'Leak Repair' },
          estimatedCost: { type: 'number', example: 20 },
          date: { type: 'string', example: '2026-06-15' },
          time: { type: 'string', example: '14:00' },
          location: { type: 'string', example: '123 Main St, City' },
          additionalInstructions: { type: 'string', example: '' },
        },
      },
      ChatSendRequest: {
        type: 'object',
        required: ['userId', 'text'],
        properties: {
          userId: { type: 'string' },
          text: { type: 'string' },
          type: { type: 'string', enum: ['text', 'audio'], default: 'text' },
          audioLength: { type: 'string', nullable: true },
        },
      },
      Error: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string', example: 'Something went wrong' },
        },
      },
      SuccessEnvelope: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          data: { type: 'object' },
          message: { type: 'string' },
        },
      },
    },
    responses: {
      Unauthorized: {
        description: 'Missing or invalid JWT',
        content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
      },
      Forbidden: {
        description: 'Caller is not an admin',
        content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
      },
      NotFound: {
        description: 'Resource not found',
        content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
      },
      BadRequest: {
        description: 'Invalid input',
        content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
      },
      ServerError: {
        description: 'Server error',
        content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
      },
    },
    parameters: {
      ReactAdminRange: {
        in: 'query',
        name: 'range',
        schema: { type: 'string', example: '[0,9]' },
        description: 'React-Admin pagination range, e.g. `[0,9]` for first 10 items',
      },
      ReactAdminSort: {
        in: 'query',
        name: 'sort',
        schema: { type: 'string', example: '["_id","ASC"]' },
        description: 'React-Admin sort, e.g. `["createdAt","DESC"]`',
      },
      ReactAdminFilter: {
        in: 'query',
        name: 'filter',
        schema: { type: 'string', example: '{}' },
        description: 'React-Admin filter object, JSON-encoded',
      },
    },
  },
  paths: {
    // ===== AUTH =====
    '/auth/signup': {
      post: {
        tags: ['Auth'],
        summary: 'Register a new user',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/SignupRequest' } } },
        },
        responses: {
          201: { description: 'User created', content: { 'application/json': { schema: { $ref: '#/components/schemas/AuthResponse' } } } },
          400: { $ref: '#/components/responses/BadRequest' },
          500: { $ref: '#/components/responses/ServerError' },
        },
      },
    },
    '/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Log in with email/phone + password',
        description: 'Hardcoded admin credentials work for dev: `admin@gmail.com` / `admin123`.',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } } },
        },
        responses: {
          200: { description: 'Login successful', content: { 'application/json': { schema: { $ref: '#/components/schemas/AuthResponse' } } } },
          401: { $ref: '#/components/responses/Unauthorized' },
          500: { $ref: '#/components/responses/ServerError' },
        },
      },
    },
    '/auth/forgot-password': {
      post: {
        tags: ['Auth'],
        summary: 'Request OTP for password reset',
        description: 'Sends a 4-digit OTP via Twilio SMS. If Twilio not configured, OTP is returned in the response for dev.',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ForgotPasswordRequest' } } },
        },
        responses: {
          200: { description: 'OTP sent (or returned in dev mode)' },
          404: { $ref: '#/components/responses/NotFound' },
          500: { $ref: '#/components/responses/ServerError' },
        },
      },
    },
    '/auth/reset-password': {
      post: {
        tags: ['Auth'],
        summary: 'Verify OTP and set new password',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ResetPasswordRequest' } } },
        },
        responses: {
          200: { description: 'Password reset successful' },
          400: { description: 'Invalid or expired OTP' },
          404: { $ref: '#/components/responses/NotFound' },
        },
      },
    },
    '/auth/profile': {
      put: {
        tags: ['Auth'],
        summary: 'Update authenticated user profile',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ProfileUpdateRequest' } } },
        },
        responses: {
          200: { description: 'Profile updated', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' } } } },
          401: { $ref: '#/components/responses/Unauthorized' },
        },
      },
    },

    // ===== CATEGORIES =====
    '/categories': {
      get: {
        tags: ['Categories'],
        summary: 'List all categories',
        responses: {
          200: { description: 'Array of categories', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Category' } } } } },
        },
      },
      post: {
        tags: ['Categories'],
        summary: 'Create a category (admin)',
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Category' } } } },
        responses: {
          201: { description: 'Created' },
          401: { $ref: '#/components/responses/Unauthorized' },
          403: { $ref: '#/components/responses/Forbidden' },
        },
      },
    },
    '/categories/featured': {
      get: {
        tags: ['Categories'],
        summary: 'Get featured categories',
        responses: { 200: { description: 'Array of featured categories' } },
      },
    },
    '/categories/admin': {
      get: {
        tags: ['Categories'],
        summary: 'List categories (React-Admin format with Content-Range)',
        parameters: [
          { $ref: '#/components/parameters/ReactAdminFilter' },
          { $ref: '#/components/parameters/ReactAdminRange' },
          { $ref: '#/components/parameters/ReactAdminSort' },
        ],
        responses: { 200: { description: 'Paginated categories' } },
      },
    },
    '/categories/{id}': {
      parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
      get: { tags: ['Categories'], summary: 'Get a category by ID', responses: { 200: { description: 'Category' }, 404: { $ref: '#/components/responses/NotFound' } } },
      put: {
        tags: ['Categories'],
        summary: 'Update a category (admin)',
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Category' } } } },
        responses: { 200: { description: 'Updated' }, 401: { $ref: '#/components/responses/Unauthorized' }, 403: { $ref: '#/components/responses/Forbidden' } },
      },
      delete: {
        tags: ['Categories'],
        summary: 'Delete a category (admin)',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Deleted' }, 401: { $ref: '#/components/responses/Unauthorized' }, 403: { $ref: '#/components/responses/Forbidden' } },
      },
    },

    // ===== SERVICES =====
    '/services': {
      get: {
        tags: ['Services'],
        summary: 'List all services',
        responses: { 200: { description: 'Array of services', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Service' } } } } } },
      },
      post: {
        tags: ['Services'],
        summary: 'Create a service (admin)',
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Service' } } } },
        responses: { 201: { description: 'Created' }, 401: { $ref: '#/components/responses/Unauthorized' }, 403: { $ref: '#/components/responses/Forbidden' } },
      },
    },
    '/services/category/{category}': {
      get: {
        tags: ['Services'],
        summary: 'List services by category name',
        parameters: [{ in: 'path', name: 'category', required: true, schema: { type: 'string', example: 'Plumbing' } }],
        responses: { 200: { description: 'Services in that category' } },
      },
    },
    '/services/{id}': {
      parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
      put: {
        tags: ['Services'],
        summary: 'Update a service (admin)',
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Service' } } } },
        responses: { 200: { description: 'Updated' } },
      },
      delete: {
        tags: ['Services'],
        summary: 'Delete a service (admin)',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Deleted' } },
      },
    },

    // ===== BOOKINGS =====
    '/bookings': {
      get: {
        tags: ['Bookings'],
        summary: 'List bookings (admin, React-Admin format)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { $ref: '#/components/parameters/ReactAdminFilter' },
          { $ref: '#/components/parameters/ReactAdminRange' },
          { $ref: '#/components/parameters/ReactAdminSort' },
        ],
        responses: { 200: { description: 'Paginated bookings' }, 401: { $ref: '#/components/responses/Unauthorized' }, 403: { $ref: '#/components/responses/Forbidden' } },
      },
      post: {
        tags: ['Bookings'],
        summary: 'Create a booking (authenticated user)',
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/BookingCreateRequest' } } } },
        responses: {
          201: { description: 'Booking created', content: { 'application/json': { schema: { $ref: '#/components/schemas/Booking' } } } },
          400: { $ref: '#/components/responses/BadRequest' },
          401: { $ref: '#/components/responses/Unauthorized' },
        },
      },
    },
    '/bookings/my-bookings': {
      get: {
        tags: ['Bookings'],
        summary: 'List authenticated user\'s bookings',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Bookings owned by the caller' }, 401: { $ref: '#/components/responses/Unauthorized' } },
      },
    },
    '/bookings/{id}': {
      parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
      get: { tags: ['Bookings'], summary: 'Get one booking (must be owner)', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Booking' }, 404: { $ref: '#/components/responses/NotFound' } } },
    },
    '/bookings/{id}/cancel': {
      parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
      patch: { tags: ['Bookings'], summary: 'Cancel a booking (owner)', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Cancelled' }, 404: { $ref: '#/components/responses/NotFound' } } },
    },
    '/bookings/admin/{id}': {
      parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
      get: { tags: ['Bookings'], summary: 'Get any booking (admin)', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Booking' } } },
      patch: { tags: ['Bookings'], summary: 'Update any booking (admin)', security: [{ bearerAuth: [] }], requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/Booking' } } } }, responses: { 200: { description: 'Updated' } } },
      delete: { tags: ['Bookings'], summary: 'Delete a booking permanently (admin)', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Deleted' }, 404: { $ref: '#/components/responses/NotFound' } } },
    },
    '/bookings/admin/{id}/confirm': {
      parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
      patch: { tags: ['Bookings'], summary: 'Confirm a booking (admin)', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Confirmed' } } },
    },
    '/bookings/admin/{id}/cancel': {
      parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
      patch: { tags: ['Bookings'], summary: 'Cancel a booking (admin)', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Cancelled' } } },
    },
    '/bookings/admin/{id}/complete': {
      parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
      patch: { tags: ['Bookings'], summary: 'Mark booking complete (admin)', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Completed' } } },
    },

    // ===== REQUESTS =====
    '/requests': {
      get: {
        tags: ['Requests'],
        summary: 'List all requests (admin, derived from bookings)',
        responses: { 200: { description: 'Array of enriched booking/request objects' } },
      },
    },
    '/requests/{id}': {
      parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
      get: { tags: ['Requests'], summary: 'Get one request by ID', responses: { 200: { description: 'Request' } } },
    },
    '/my-requests': {
      get: {
        tags: ['Requests'],
        summary: 'List authenticated user\'s requests',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Caller\'s requests' }, 401: { $ref: '#/components/responses/Unauthorized' } },
      },
    },

    // ===== NOTIFICATIONS =====
    '/notifications': {
      get: {
        tags: ['Notifications'],
        summary: 'List notifications (React-Admin format)',
        parameters: [
          { $ref: '#/components/parameters/ReactAdminFilter' },
          { $ref: '#/components/parameters/ReactAdminRange' },
          { $ref: '#/components/parameters/ReactAdminSort' },
        ],
        responses: { 200: { description: 'Paginated notifications', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Notification' } } } } } },
      },
    },

    // ===== CHAT =====
    '/chat/send': {
      post: {
        tags: ['Chat'],
        summary: 'Send a chat message',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ChatSendRequest' } } } },
        responses: { 201: { description: 'Saved' } },
      },
    },
    '/chat/messages': {
      get: {
        tags: ['Chat'],
        summary: 'List chat messages (React-Admin format)',
        parameters: [
          { $ref: '#/components/parameters/ReactAdminFilter' },
          { $ref: '#/components/parameters/ReactAdminRange' },
          { $ref: '#/components/parameters/ReactAdminSort' },
        ],
        responses: { 200: { description: 'Paginated messages' } },
      },
    },

    // ===== CONTACT SUPPORT =====
    '/contact-support': {
      post: {
        tags: ['Contact Support'],
        summary: 'Submit a support request',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ContactSupport' } } } },
        responses: { 201: { description: 'Created' } },
      },
    },

    // ===== USERS =====
    '/users': {
      get: {
        tags: ['Users'],
        summary: 'List users (React-Admin format, password excluded)',
        parameters: [
          { $ref: '#/components/parameters/ReactAdminFilter' },
          { $ref: '#/components/parameters/ReactAdminRange' },
          { $ref: '#/components/parameters/ReactAdminSort' },
        ],
        responses: { 200: { description: 'Paginated users' } },
      },
    },
    '/users/{id}': {
      parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
      get: { tags: ['Users'], summary: 'Get a user by ID', responses: { 200: { description: 'User' }, 404: { $ref: '#/components/responses/NotFound' } } },
      delete: { tags: ['Users'], summary: 'Delete a user by ID', responses: { 200: { description: 'Deleted' }, 404: { $ref: '#/components/responses/NotFound' } } },
    },
  },
};

const specs = swaggerJsdoc({ definition, apis: [] });

module.exports = specs;
