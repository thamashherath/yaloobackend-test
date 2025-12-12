const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');
const readline = require('readline');
require('dotenv').config();

// Database configuration
const DB_CONFIG = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true,
  charset: 'utf8mb4',
  namedPlaceholders: false
};

// Database files mapping
const DATABASE_FILES = [
  {
    name: 'enig_giftcard',
    file: 'enig_giftcard.sql',
    description: 'Main giftcard database'
  },
  {
    name: 'enig_giftcard_admin',
    file: 'enig_giftcard_admin.sql',
    description: 'Admin service database'
  },
  {
    name: 'enig_giftcard_user',
    file: 'enig_giftcard_user.sql',
    description: 'User service database'
  },
  {
    name: 'enig_giftcard_merchant',
    file: 'enig_giftcard_merchant.sql',
    description: 'Merchant service database'
  },
  {
    name: 'enig_giftcard_transactions',
    file: 'enig_giftcard_transactions.sql',
    description: 'Transaction service database'
  },
  {
    name: 'enig_giftcard_notifications',
    file: 'enig_giftcard_notifications.sql',
    description: 'Notification service database'
  },
  {
    name: 'enig_giftcard_complaint',
    file: 'enig_giftcard_complaint.sql',
    description: 'Complaint service database'
  },
  {
    name: 'enig_giftcard_logs',
    file: 'enig_giftcard_logs.sql',
    description: 'Log service database'
  }
];

// Color codes for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

class DatabaseDeployer {
  constructor() {
    this.connection = null;
    this.deploymentLog = [];
  }

  // Create colored console output
  log(message, color = 'reset') {
    const colorCode = colors[color] || colors.reset;
    console.log(`${colorCode}${message}${colors.reset}`);
    this.deploymentLog.push(`${new Date().toISOString()}: ${message}`);
  }

  // Get user input
  async getUserInput(question) {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    return new Promise((resolve) => {
      rl.question(question, (answer) => {
        rl.close();
        resolve(answer);
      });
    });
  }

  // Test database connection
  async testConnection() {
    try {
      this.log('Testing database connection...', 'yellow');
      this.connection = await mysql.createConnection(DB_CONFIG);
      this.log('✓ Database connection successful!', 'green');
      return true;
    } catch (error) {
      this.log(`✗ Database connection failed: ${error.message}`, 'red');
      return false;
    }
  }

  // Check if file exists
  async fileExists(filePath) {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  // Create database if it doesn't exist
  async createDatabase(databaseName) {
    try {
      this.log(`Creating database: ${databaseName}`, 'blue');
      await this.connection.query(`CREATE DATABASE IF NOT EXISTS \`${databaseName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
      this.log(`✓ Database '${databaseName}' created/verified`, 'green');
      return true;
    } catch (error) {
      this.log(`✗ Failed to create database '${databaseName}': ${error.message}`, 'red');
      return false;
    }
  }

  // Execute SQL file
  async executeSqlFile(filePath, databaseName) {
    try {
      this.log(`Reading SQL file: ${filePath}`, 'blue');
      
      if (!(await this.fileExists(filePath))) {
        this.log(`✗ SQL file not found: ${filePath}`, 'red');
        return false;
      }

      const sqlContent = await fs.readFile(filePath, 'utf8');
      
      if (!sqlContent.trim()) {
        this.log(`⚠ SQL file is empty: ${filePath}`, 'yellow');
        return true;
      }

      // Switch to the target database
      await this.connection.query(`USE \`${databaseName}\``);
      this.log(`Switched to database: ${databaseName}`, 'cyan');

      // Clean and prepare SQL content
      let cleanedSql = sqlContent
        .replace(/--.*$/gm, '') // Remove single-line comments
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove multi-line comments
        .replace(/USE\s+`[^`]+`\s*;/gi, '') // Remove USE database statements
        .replace(/;\s*;/g, ';') // Remove multiple consecutive semicolons
        .replace(/^\s*$/gm, '') // Remove empty lines
        .replace(/^\s*;\s*$/gm, '') // Remove lines with only semicolons
        .trim();

      if (!cleanedSql) {
        this.log(`⚠ No executable SQL found in: ${filePath}`, 'yellow');
        return true;
      }

      // Execute the entire SQL content at once with multipleStatements enabled
      this.log(`Executing SQL for database: ${databaseName}`, 'blue');
      await this.connection.query(cleanedSql);
      this.log(`✓ Successfully executed SQL for: ${databaseName}`, 'green');
      return true;
      
    } catch (error) {
      this.log(`✗ Failed to execute SQL file '${filePath}': ${error.message}`, 'red');
      if (error.sql) {
        this.log(`SQL Error near: ${error.sql.substring(0, 100)}...`, 'red');
      }
      return false;
    }
  }

  // Deploy single database
  async deployDatabase(dbInfo) {
    const filePath = path.join(__dirname, dbInfo.file);
    
    this.log(`\n${'='.repeat(60)}`, 'cyan');
    this.log(`Deploying: ${dbInfo.description}`, 'bright');
    this.log(`Database: ${dbInfo.name}`, 'cyan');
    this.log(`File: ${dbInfo.file}`, 'cyan');
    this.log(`${'='.repeat(60)}`, 'cyan');

    // Create database
    const dbCreated = await this.createDatabase(dbInfo.name);
    if (!dbCreated) {
      return false;
    }

    // Execute SQL file
    const sqlExecuted = await this.executeSqlFile(filePath, dbInfo.name);
    return sqlExecuted;
  }

  // Deploy all databases
  async deployAllDatabases() {
    this.log('\n🚀 Starting Gift Card Database Deployment', 'bright');
    this.log(`Total databases to deploy: ${DATABASE_FILES.length}`, 'cyan');

    let successCount = 0;
    let failureCount = 0;
    const failedDatabases = [];

    for (const dbInfo of DATABASE_FILES) {
      const success = await this.deployDatabase(dbInfo);
      
      if (success) {
        successCount++;
      } else {
        failureCount++;
        failedDatabases.push(dbInfo.name);
      }
    }

    // Summary
    this.log('\n' + '='.repeat(60), 'cyan');
    this.log('🎯 DEPLOYMENT SUMMARY', 'bright');
    this.log('='.repeat(60), 'cyan');
    this.log(`✓ Successful deployments: ${successCount}`, 'green');
    this.log(`✗ Failed deployments: ${failureCount}`, failureCount > 0 ? 'red' : 'green');
    
    if (failedDatabases.length > 0) {
      this.log(`Failed databases: ${failedDatabases.join(', ')}`, 'red');
    }

    this.log(`Total databases processed: ${DATABASE_FILES.length}`, 'cyan');
    this.log('='.repeat(60), 'cyan');

    return failureCount === 0;
  }

  // Save deployment log
  async saveDeploymentLog() {
    try {
      const logFileName = `deployment-log-${new Date().toISOString().replace(/[:.]/g, '-')}.txt`;
      const logPath = path.join(__dirname, logFileName);
      await fs.writeFile(logPath, this.deploymentLog.join('\n'));
      this.log(`📝 Deployment log saved: ${logFileName}`, 'green');
    } catch (error) {
      this.log(`⚠ Failed to save deployment log: ${error.message}`, 'yellow');
    }
  }

  // Interactive setup
  async interactiveSetup() {
    this.log('\n🔧 Interactive Database Setup', 'bright');
    this.log('='.repeat(40), 'cyan');

    const host = await this.getUserInput(`Database Host (${DB_CONFIG.host}): `);
    if (host.trim()) DB_CONFIG.host = host.trim();

    const port = await this.getUserInput(`Database Port (${DB_CONFIG.port}): `);
    if (port.trim()) DB_CONFIG.port = parseInt(port.trim());

    const user = await this.getUserInput(`Database User (${DB_CONFIG.user}): `);
    if (user.trim()) DB_CONFIG.user = user.trim();

    const password = await this.getUserInput('Database Password: ');
    if (password.trim()) DB_CONFIG.password = password.trim();

    this.log('\n📋 Configuration Summary:', 'cyan');
    this.log(`Host: ${DB_CONFIG.host}`, 'cyan');
    this.log(`Port: ${DB_CONFIG.port}`, 'cyan');
    this.log(`User: ${DB_CONFIG.user}`, 'cyan');
    this.log(`Password: ${'*'.repeat(DB_CONFIG.password.length)}`, 'cyan');

    const confirm = await this.getUserInput('\nProceed with deployment? (y/N): ');
    return confirm.toLowerCase() === 'y' || confirm.toLowerCase() === 'yes';
  }

  // Main deployment function
  async deploy(options = {}) {
    try {
      // Interactive setup if requested
      if (options.interactive) {
        const proceed = await this.interactiveSetup();
        if (!proceed) {
          this.log('Deployment cancelled by user.', 'yellow');
          return false;
        }
      }

      // Test connection
      const connected = await this.testConnection();
      if (!connected) {
        return false;
      }

      // Deploy all databases
      const success = await this.deployAllDatabases();

      // Save log
      await this.saveDeploymentLog();

      // Final message
      if (success) {
        this.log('\n🎉 All databases deployed successfully!', 'green');
      } else {
        this.log('\n⚠ Some databases failed to deploy. Check the log for details.', 'yellow');
      }

      return success;

    } catch (error) {
      this.log(`💥 Deployment failed with error: ${error.message}`, 'red');
      return false;
    } finally {
      if (this.connection) {
        await this.connection.end();
        this.log('Database connection closed.', 'cyan');
      }
    }
  }
}

// CLI handling
async function main() {
  const args = process.argv.slice(2);
  const options = {
    interactive: args.includes('--interactive') || args.includes('-i'),
    help: args.includes('--help') || args.includes('-h')
  };

  if (options.help) {
    console.log(`
🎯 Gift Card Database Deployment Tool

Usage: node deploy.js [options]

Options:
  -i, --interactive    Run in interactive mode to configure database settings
  -h, --help          Show this help message

Environment Variables:
  DB_HOST             Database host (default: localhost)
  DB_PORT             Database port (default: 3306)
  DB_USER             Database user (default: root)
  DB_PASSWORD         Database password (default: empty)

Examples:
  node deploy.js                    # Deploy with default/env settings
  node deploy.js --interactive      # Interactive setup
  DB_HOST=192.168.1.100 DB_USER=admin DB_PASSWORD=secret node deploy.js
    `);
    return;
  }

  const deployer = new DatabaseDeployer();
  const success = await deployer.deploy(options);
  
  process.exit(success ? 0 : 1);
}

// Export for use as module
module.exports = DatabaseDeployer;

// Run if executed directly
if (require.main === module) {
  main().catch(console.error);
}
