#!/bin/bash

# Backup script for AI College System

echo "Creating backup..."

# Create backup directory
BACKUP_DIR="backups/$(date +%Y%m%d_%H%M%S)"
mkdir -p $BACKUP_DIR

# Backup MongoDB
echo "Backing up MongoDB..."
mongodump --db collegeSystem --out $BACKUP_DIR/mongodb

# Backup uploads
echo "Backing up uploads..."
cp -r backend/uploads $BACKUP_DIR/

# Backup ML models
echo "Backing up ML models..."
cp -r ml-models $BACKUP_DIR/

# Create archive
echo "Creating archive..."
tar -czf $BACKUP_DIR.tar.gz -C backups $(basename $BACKUP_DIR)

# Remove temporary directory
rm -rf $BACKUP_DIR

echo "Backup created: $BACKUP_DIR.tar.gz"