# Autonomous Fleet Monitor

A real-time fleet monitoring platform designed to simulate industrial autonomous vehicle telemetry, process distributed events, and provide operational insights through a modern web application.

## Project Status

Under active development.

This project is an independent engineering portfolio initiative focused on full-stack development, distributed systems, event-driven architecture, and cloud-native infrastructure.

All vehicles and telemetry data are simulated.

## Planned Technology Stack

- React and TypeScript
- Material UI
- Python and FastAPI
- PostgreSQL
- Apache Kafka
- WebSockets
- Docker
- Kubernetes

## Engineering Objectives

- Build a maintainable and scalable full-stack application.
- Implement event-driven telemetry processing.
- Deliver real-time operational updates.
- Explore fault tolerance and distributed system patterns.
- Implement automated testing and container orchestration.
- Document architectural decisions and technical trade-offs.

## Current Features

- Fleet monitoring dashboard.
- Simulated vehicle telemetry.
- Vehicle status visualization.
- Fleet operational indicators.
- Vehicle filtering by operational status.
- Local real-time telemetry simulation.
- Dynamic vehicle state updates.
- Configurable simulation controls.
- Automatic fleet indicator updates.
- Critical battery and temperature detection.
- Custom React Hooks for fleet state management.
- Automatic telemetry interval cleanup.

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Current Frontend Architecture

The frontend follows a feature-based architecture.

Vehicle telemetry simulation is separated from the
presentation layer and managed through a custom React Hook.

The local simulator is temporary and will be replaced by
backend-driven telemetry using FastAPI, Apache Kafka,
and WebSocket communication.

## Roadmap

- [ ] React dashboard and frontend architecture
- [ ] FastAPI backend and database integration
- [ ] Kafka-based telemetry processing
- [ ] Real-time WebSocket communication
- [ ] Kubernetes deployment
- [ ] Automated testing and observability
- [ ] Architecture documentation

## Author

Bruno Henrique Panassi

Senior Full Stack Software Engineer

Portfolio: https://brunopanassi.com

## License

MIT