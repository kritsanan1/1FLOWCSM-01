# Project Name: 1FLOW.CSM

## Description
1FLOW.CSM is a comprehensive customer success management platform with enhanced features and strategies, providing scalable solutions for managing customer success through flexible pricing models and advanced security measures.

## Primary Goals
- Deliver a secure and seamless authentication experience, including biometric options.
- Offer advanced subscription management with flexible tiered pricing and feature gating.
- Implement AI-driven features and analytics to enhance customer success and encourage upgrades.
- Develop a robust monetization strategy through subscriptions, upsells, and loyalty programs.

----------------------------------------------------

## Tech Stack & Environment

**Frontend:** Vite + React + JavaScript + Tailwind CSS ✅

**Backend:** Supabase (PostgreSQL + Auth) ✅

**Target Platform:** Single-Page Application ✅

**Framework Versions & Config:** Latest stable versions ✅

**Development Environment:** Replit with auto-deployment ✅

----------------------------------------------------

## Requirements & Features

### Core Features:
- Enhanced authentication with Google OAuth 2.0, Email/Password options, and biometric support.
- Advanced subscription management with multiple tiers and real-time feature gating.

### User Flows
- User registration and authentication with email verification, optional 2FA, and biometric login.
- Subscription selection, upgrade, and management with real-time feedback and usage tracking.

### Business Rules
- Enforce subscription limits and feature access based on tier and usage.
- Implement upsell strategies and retention programs based on usage and engagement patterns.

----------------------------------------------------

## UI/UX Design

### Layout
- User-friendly dashboard for managing accounts, subscriptions, and usage analytics.
- Intuitive navigation to access features, monitor usage, and upgrade tiers.

### Look & Feel
- Modern and clean design with a focus on usability, engagement, and mobile responsiveness.

### Pages
- Authentication Page
- Subscription Management Dashboard
- Feature Access and Usage Analytics
- Advanced Analytics Reports

### Components
- Login/Signup Form with biometric options
- Subscription Selector with tier details
- Feature Access Widgets and AI Tools

----------------------------------------------------

## Data Model & Supabase Setup

### Database Schema
- User Accounts: {id, email, password_hash, google_id, biometric_id, subscription_id, created_at}
- Subscriptions: {id, tier, price, features, limits, created_at}
- Features: {id, name, description, tier_id, is_active}
- Usage Analytics: {id, user_id, feature_id, usage_count, timestamp}

### Row-Level Security
Enabled by default

### Auth Requirements
- JWT-based session management with optional 2FA and biometric support
- Email verification for Email/Password signups

# Tools

## functions

namespace functions {

// Respond with a JSON object.
type json = (_: {
// The full PRD content in markdown format
content: string,
// A concise, descriptive project name
title: string,
// A brief 1-2 sentence description of the project
description: string,
}) => any;

} // namespace functions

## multi_tool_use

// This tool serves as a wrapper for utilizing multiple tools. Each tool that can be used must be specified in the tool sections. Only tools in the functions namespace are permitted.
// Ensure that the parameters provided to each tool are valid according to that tool's specification.
namespace multi_tool_use {

// Use this function to run multiple tools simultaneously, but only if they can operate in parallel. Do this even if the prompt suggests using the tools sequentially.
type parallel = (_: {
// The tools to be executed in parallel. NOTE: only functions tools are permitted
tool_uses: {
// The name of the tool to use. The format should either be just the name of the tool, or in the format namespace.function_name for plugin and function tools.
recipient_name: string,
// The parameters to pass to the tool. Ensure these are valid according to the tool's own specifications.
parameters: object,
}[],
}) => any;

} // namespace multi_tool_use
