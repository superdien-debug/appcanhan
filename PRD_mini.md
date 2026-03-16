MINI PRD
Product: AI Personal Life Assistant (Agentic)
Version

MVP v0.1

Platform

Mobile App (iOS + Android)

Architecture

AI Agent-based Personal Operating System

1. PRODUCT OVERVIEW
Product Vision

Xây dựng một ứng dụng trợ lý cá nhân AI Agentic giúp người dùng quản lý cuộc sống hàng ngày thông minh hơn thông qua:

quản lý thời gian

quản lý công việc

xây dựng thói quen

lập kế hoạch ngày

phản tư cuối ngày

Ứng dụng hoạt động như một Personal Chief of Staff.

AI không chỉ phản hồi khi được hỏi mà còn chủ động hỗ trợ người dùng.

2. MVP GOAL

MVP phải giúp người dùng làm được 3 việc:

1️⃣ Lập kế hoạch ngày thông minh

AI đề xuất kế hoạch ngày dựa trên:

task

lịch

thói quen

2️⃣ Quản lý task dễ dàng

Người dùng có thể:

tạo task bằng chat

AI tự phân rã task

AI nhắc đúng lúc

3️⃣ Daily reflection

Cuối ngày AI hỏi người dùng:

việc nào hoàn thành

việc nào chưa

điều chỉnh ngày mai

3. TARGET USERS

Nhóm người dùng đầu tiên:

entrepreneurs

managers

knowledge workers

người bận rộn

Pain points:

quá nhiều việc

không có hệ thống quản lý cuộc sống

dễ mất tập trung

quên follow up

4. CORE FEATURES (MVP)

MVP gồm 5 module chính.

4.1 AI Life Assistant (Chat Interface)
Description

Chat interface để người dùng tương tác với AI trợ lý.

AI có thể:

hiểu yêu cầu

tạo task

lập kế hoạch

trả lời câu hỏi

Example prompts

User:

"giúp tôi sắp xếp ngày mai"

AI:

đọc:

calendar

tasks

habits

→ tạo daily plan

User:

"nhớ gọi anh Minh chiều nay"

AI:

tạo task:

task: call Minh
time: 16:00
Requirements

Chat must support:

text input

quick action suggestions

4.2 Daily Planner
Description

AI tự tạo kế hoạch ngày.

Input:

user tasks

calendar

habits

Output:

daily plan timeline

Example
Morning

8:00 exercise
9:00 meeting
10:30 deep work

Afternoon

14:00 call client
16:00 review report
Requirements

Planner must:

prioritize tasks

avoid schedule conflicts

suggest time blocks

4.3 Task Manager
Description

Task management system.

Users can:

create task

edit task

mark complete

set deadline

Task fields
id
title
description
priority
deadline
status
created_at
AI capabilities

AI can:

create task from chat

split large tasks

suggest deadline

Example:

User:

"chuẩn bị buổi họp"

AI creates tasks:

prepare slides
write agenda
send documents
4.4 Habit Tracker
Description

Track daily habits.

Examples:

exercise

read

meditate

drink water

Habit fields
id
habit_name
frequency
streak
last_completed
Features

daily reminder

streak tracking

progress chart

4.5 Daily Reflection
Description

Cuối ngày AI hỏi người dùng review ngày.

Questions:

việc nào hoàn thành

việc nào chưa

điều gì cần cải thiện

Example flow

AI:

"Today review"

User:

completed 3 tasks
missed 2 tasks

AI:

suggest adjustments

5. AI AGENT ARCHITECTURE

MVP sử dụng 5 agents.

1 Life Orchestrator Agent

Role:

central coordinator.

Responsibilities:

understand user intent

call other agents

combine outputs

2 Memory Agent

Stores:

user preferences

task history

habits

goals

Memory type:

vector + structured database

3 Planner Agent

Creates:

daily plans.

Input:

tasks

calendar

habits

Output:

time blocks.

4 Task Agent

Handles:

task creation

task decomposition

reminders

5 Habit Coach Agent

Handles:

habit tracking

streak management

habit reminders

6 SYSTEM ARCHITECTURE
Architecture
Mobile App
    │
API Gateway
    │
AI Orchestrator
    │
Agents
 ├ Planner Agent
 ├ Task Agent
 ├ Habit Agent
 ├ Memory Agent
7 TECH STACK
Mobile

React Native (Expo)

Backend

NodeJS / FastAPI

Database

Supabase (Postgres)

Vector Memory

pgvector

AI model

OpenAI / Gemini

Agent framework

LangGraph or simple orchestrator

8 DATABASE SCHEMA
users
id
name
email
created_at
tasks
id
user_id
title
description
priority
deadline
status
created_at
habits
id
user_id
name
frequency
streak
last_completed
daily_plans
id
user_id
date
plan_json
9 CORE USER FLOWS
Flow 1 Create Task via Chat

User input

"nhớ gửi báo cáo chiều nay"

System

intent: create_task

Task Agent

creates:

task: send report
deadline: today 16:00
Flow 2 Generate Daily Plan

User opens app morning.

Planner Agent runs.

Creates:

daily schedule.

Flow 3 Daily Reflection

At 21:00

App sends notification.

AI asks:

"how was today?"

10 UI SCREENS

MVP only requires 3 screens.

Screen 1 Home

Displays:

daily plan

tasks today

habits

Buttons:

add task

chat with assistant

Screen 2 Chat Assistant

Chat interface.

Features:

natural language input

AI response

Screen 3 Task / Habit Dashboard

Displays:

task list

habit progress

11 NOTIFICATION SYSTEM

Notifications for:

task reminder

habit reminder

daily review

Notification must support:

scheduled

AI triggered

12 SUCCESS METRICS

MVP success metrics:

DAU

task completion rate

daily planner usage

7 day retention

13 FUTURE FEATURES (POST MVP)

Future agents:

Health Agent
Finance Agent
Relationship Agent
Knowledge Agent
Decision Agent

14 MVP BUILD TIMELINE

Week 1

system setup
database
UI skeleton

Week 2

task system
habit system

Week 3

AI chat
agent orchestrator

Week 4

daily planner
notifications
beta testing

15 DESIGN PRINCIPLES

Simple UI
AI first experience
minimum friction

App must feel like:

a personal chief of staff in your pocket