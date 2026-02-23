const swaggerJsdoc = require('swagger-jsdoc');

const PORT = process.env.PORT || 5000;
const baseUrl = process.env.BASE_URL || `http://localhost:${PORT}`;

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'BeatHub User API',
      version: '1.0.0',
      description: 'Production-ready CRUD API with centralized error handling.'
    },
    servers: [
      {
        url: baseUrl,
        description: 'Current environment'
      }
    ],
    components: {
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              example: '65f4f7c7f2115c4a2eb9f5de'
            },
            name: {
              type: 'string',
              example: 'Ada Lovelace'
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'ada@example.com'
            },
            age: {
              type: 'integer',
              minimum: 13,
              maximum: 120,
              example: 29
            },
            favoriteGenre: {
              type: 'string',
              example: 'Afrobeat'
            },
            createdAt: {
              type: 'string',
              format: 'date-time'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        UserInput: {
          type: 'object',
          required: ['name', 'email'],
          properties: {
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 60,
              example: 'Grace Hopper'
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'grace@example.com'
            },
            age: {
              type: 'integer',
              minimum: 13,
              maximum: 120,
              example: 32
            },
            favoriteGenre: {
              type: 'string',
              maxLength: 50,
              example: 'Jazz'
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string',
              example: 'Validation failed'
            },
            error: {
              type: 'string',
              example: 'Email must be valid'
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js']
};

module.exports = swaggerJsdoc(options);
