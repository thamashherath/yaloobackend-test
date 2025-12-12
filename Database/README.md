# Gift Card Database Deployment Tool

This tool helps you deploy all the Gift Card application databases to your MySQL/MariaDB server automatically.

## 🎯 Features

- **Automated Deployment**: Deploy all 8 databases with a single command
- **Interactive Mode**: Configure database connection settings interactively
- **Error Handling**: Comprehensive error handling with detailed logging
- **Progress Tracking**: Real-time deployment progress with colored output
- **Flexible Configuration**: Support for environment variables and command-line parameters
- **Cross-Platform**: Works on Windows, macOS, and Linux

## 📋 Prerequisites

1. **Node.js** (version 14 or higher)
   - Download from: https://nodejs.org/

2. **MySQL/MariaDB Server**
   - MySQL 5.7+ or MariaDB 10.3+
   - Server should be running and accessible

3. **Database Permissions**
   - User should have CREATE, DROP, INSERT, UPDATE, DELETE privileges
   - Recommended: Use a user with full administrative privileges for initial setup

## 🚀 Quick Start

### Option 1: Using PowerShell (Recommended for Windows)

```powershell
# Navigate to the Database directory
cd "C:\Users\sahan\Desktop\gift-card-app\backend\Database"

# Run with default settings (localhost, root user, no password)
.\deploy-database.ps1

# Run in interactive mode to configure settings
.\deploy-database.ps1 -Interactive

# Run with custom settings
.\deploy-database.ps1 -Host "192.168.1.100" -User "admin" -Password "secret"
```

### Option 2: Using Batch File

```batch
# Double-click deploy-database.bat or run from command prompt
deploy-database.bat
```

### Option 3: Using Node.js Directly

```bash
# Install dependencies
npm install

# Deploy with default settings
node deploy.js

# Deploy in interactive mode
node deploy.js --interactive

# Get help
node deploy.js --help
```

## ⚙️ Configuration

### Environment Variables

Set these environment variables to configure database connection:

```bash
# Windows (PowerShell)
$env:DB_HOST="localhost"
$env:DB_PORT="3306"
$env:DB_USER="root"
$env:DB_PASSWORD="your_password"

# Windows (Command Prompt)
set DB_HOST=localhost
set DB_PORT=3306
set DB_USER=root
set DB_PASSWORD=your_password

# Linux/macOS
export DB_HOST=localhost
export DB_PORT=3306
export DB_USER=root
export DB_PASSWORD=your_password
```

### PowerShell Parameters

```powershell
.\deploy-database.ps1 [parameters]

Parameters:
  -Host <hostname>      Database host (default: localhost)
  -Port <port>         Database port (default: 3306)
  -User <username>     Database user (default: root)
  -Password <password> Database password (default: empty)
  -Interactive         Run in interactive mode
  -Help               Show help message
```

## 📊 Databases Deployed

The tool will deploy the following databases:

1. **enig_giftcard** - Main giftcard database
2. **enig_giftcard_admin** - Admin service database
3. **enig_giftcard_user** - User service database
4. **enig_giftcard_merchant** - Merchant service database
5. **enig_giftcard_transactions** - Transaction service database
6. **enig_giftcard_notifications** - Notification service database
7. **enig_giftcard_complaint** - Complaint service database
8. **enig_giftcard_logs** - Log service database

## 📝 Deployment Process

1. **Connection Test**: Verifies database server connectivity
2. **Database Creation**: Creates each database if it doesn't exist
3. **SQL Execution**: Executes the corresponding SQL file for each database
4. **Progress Tracking**: Shows real-time progress with colored output
5. **Error Handling**: Logs any errors and continues with remaining databases
6. **Summary Report**: Displays deployment summary at the end
7. **Log Generation**: Creates a timestamped deployment log file

## 🎨 Output Colors

- 🟢 **Green**: Success messages
- 🔴 **Red**: Error messages
- 🟡 **Yellow**: Warning messages
- 🔵 **Blue**: Process information
- 🟣 **Magenta**: Important notices
- 🔷 **Cyan**: Section headers and summaries

## 🐛 Troubleshooting

### Common Issues

1. **"Node.js not found"**
   - Install Node.js from https://nodejs.org/
   - Restart your terminal after installation

2. **"Database connection failed"**
   - Verify MySQL/MariaDB server is running
   - Check host, port, username, and password
   - Ensure user has necessary privileges

3. **"SQL execution failed"**
   - Check SQL file syntax
   - Verify user has CREATE/DROP privileges
   - Check for existing databases with same names

4. **"Permission denied"**
   - Run as administrator (Windows)
   - Use sudo for system-wide Node.js installations (Linux/macOS)

### Getting Help

1. Run with help flag:
   ```bash
   node deploy.js --help
   .\deploy-database.ps1 -Help
   ```

2. Check deployment logs:
   - Look for `deployment-log-*.txt` files in the Database directory

3. Enable interactive mode for step-by-step configuration:
   ```bash
   node deploy.js --interactive
   ```

## 📁 File Structure

```
Database/
├── deploy.js                 # Main deployment script
├── deploy-database.ps1       # PowerShell wrapper script
├── deploy-database.bat       # Batch wrapper script
├── package.json             # Node.js dependencies
├── README.md               # This file
├── deployment-log-*.txt    # Generated log files
└── SQL Files:
    ├── enig_giftcard.sql
    ├── enig_giftcard_admin.sql
    ├── enig_giftcard_user.sql
    ├── enig_giftcard_merchant.sql
    ├── enig_giftcard_transactions.sql
    ├── enig_giftcard_notifications.sql
    ├── enig_giftcard_complaint.sql
    └── enig_giftcard_logs.sql
```

## 🔧 Advanced Usage

### Custom Database Configuration

You can modify the `DATABASE_FILES` array in `deploy.js` to add or remove databases:

```javascript
const DATABASE_FILES = [
  {
    name: 'your_database_name',
    file: 'your_file.sql',
    description: 'Your database description'
  }
  // ... more databases
];
```

### Using as Node.js Module

```javascript
const DatabaseDeployer = require('./deploy.js');

const deployer = new DatabaseDeployer();
deployer.deploy({ interactive: false })
  .then(success => {
    console.log(success ? 'Deployment successful' : 'Deployment failed');
  });
```

## 📄 License

This deployment tool is part of the Gift Card application project.
