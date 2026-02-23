const express = require('express');
const userRoutes = require('./routes/user.routes');
const { notFoundHandler, globalErrorHandler } = require('./middleware/error.middleware');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.status(200).json({
    message: 'BeatHub API is running',
    docs: '/api-docs'
  });
});

app.use('/api/users', userRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(notFoundHandler);
app.use(globalErrorHandler);

module.exports = app;