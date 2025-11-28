const app = require('./app');
const sequelize = require('./config/database');
const logger = require('./utils/logger');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Database connected.');
    
    // Sync models (force: false to avoid dropping tables)
    // In production, use migrations instead of sync
    await sequelize.sync({ alter: true });
    logger.info('Models synchronized.');

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      logger.info(`Documentation available at http://localhost:${PORT}/apidoc`);
    });
  } catch (error) {
    logger.error(`Unable to connect to the database: ${error.message}`);
  }
};

startServer();
