# Guide of development

## App flow
1. Open table for new client
2. Close table and client orders
3. Reopen clean table

## Data tables
1. Products
2. Orders
3. Tables
4. Session tables - client table related orders


# Step by step

## Dependencies
1. npm init -y
2. install express
3. install typescript as a dev dependency
4. install types for node and express
5. install tsx as a dev dependency
6. install knex and sqlite
7. install zod for validation

## Structure
1. configure tsconfig.json, to use typescript
2. start server.ts with express, izi pizi
3. create routes and controllers base structure
4. create app error util, and error handling middleware
5. configure knexfile.ts, the query builder
6. create database, with first migration
7. link knex config and database

## Product validation with Zod
1. 
