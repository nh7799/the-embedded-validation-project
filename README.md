# Embedded Validation Dashboard

A React + Vite dashboard prototype for visualising embedded firmware validation results across simulated lab devices.

This project was built to practise the kind of internal software tools used by engineering teams to test, monitor, and analyse embedded systems. Instead of building a generic CRUD app, this dashboard focuses on validation runs, device status, firmware versions, logs, failures, and pass/fail outcomes.

## Why I Built This

Many embedded software teams need tools that help engineers understand whether firmware is behaving correctly across different devices and test environments.

This project simulates a small version of that workflow:

- firmware validation runs are generated as structured data
- each run is linked to a test suite, device, firmware version, duration, logs, and failure count
- the dashboard summarises the overall system status
- engineers can filter results by pass, fail, or warning state
- failure insights are shown in a clear format for quick review

The goal was to demonstrate practical software engineering skills around dashboards, validation data, debugging workflows, and engineering visibility.

## Current Version

This is currently a front-end prototype using simulated validation data.

The next planned version will include a Python FastAPI backend and a database so validation results can be stored and queried through an API.

## Features

- Summary cards for total validation runs, passed runs, failed runs, warnings, and processed logs
- Validation run table with device name, firmware version, test suite, status, duration, log count, failure count, and timestamp
- Status filtering for Passed, Failed, Warning, and All runs
- Device pool section showing simulated lab machine availability
- Failure intelligence panel showing example failure summaries
- Responsive dashboard layout for desktop and smaller screens
- Clean component-based React structure

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Simulated embedded validation data

## Engineering Concepts Practised

This project helped me practise:

- building dashboard-style user interfaces
- structuring realistic engineering data
- using React state for filtering
- creating reusable components
- thinking about validation workflows
- presenting technical data clearly
- designing software around real engineering use cases

## Project Structure

```txt
embedded-validation-dashboard/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── package.json
└── README.md