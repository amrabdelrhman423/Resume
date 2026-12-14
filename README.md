# Amr Abdelrahman - Portfolio

This repository contains the personal portfolio website of **Amr Abdelrahman**, a **Software Engineer — Mobile & Full-Stack**.

## Professional Summary

Software Engineer with 5+ years of experience shipping secure, high-scale products end to end — from cross-platform mobile applications (Flutter, Dart, Kotlin, Swift) to Node.js backend services, SQL and MongoDB data layers, Dockerized cloud deployments on AWS and GCP, and AI-powered features built with Gemini APIs and RAG. Proven track record designing Clean Architecture systems, Design Systems, and automated CI/CD pipelines across fintech, Web3, healthcare, and EdTech.

## Technical Core Competencies
- **Languages:** Dart, Kotlin, Swift, Java, JavaScript, SQL
- **Mobile Engineering:** Flutter SDK, Android SDK, iOS SDK, BLoC / Cubit, RxDart, Provider, GetX
- **Backend & Databases:** Node.js, REST APIs & Dio, WebSockets, SQL, MongoDB, Firebase & FCM, SQLCipher
- **Cloud & DevOps:** Docker, AWS, GCP, GitHub Actions, CI/CD Pipelines, Git Flow, App Store Connect, Google Play Console
- **AI & Data:** Gemini API, RAG, LLM Integration, Speech-to-Text (STT) / Text-to-Speech (TTS), KeyStore / Keychain, Web3 Protocols
- **Architecture & Practices:** System Design, Clean Architecture, SOLID Principles, Domain-Driven Design (DDD), Test-Driven Development (TDD), Design Systems, Agile / Scrum

## Professional Experience

* **Senior Mobile Application Developer at Systel Telecom (Digital Secure Systems)** (2022 – Present)
  * Architected core modules of a high-security, large-scale digital banking platform, applying Clean Architecture, SOLID principles, and Test-Driven Development (TDD) to improve maintainability and reduce production defects.
  * Spearheaded a modular UI Design System initiative that accelerated cross-functional feature delivery timelines by 30%.
  * Engineered backend services with Node.js, modeled SQL and MongoDB data layers, and containerized deployments using Docker on AWS and GCP.
  * Integrated AI-powered features using Gemini APIs and RAG workflows alongside reactive client state management (BLoC/Cubit, RxDart) for high-frequency data handling.
  * Built automated CI/CD pipelines with GitHub Actions to streamline testing and multi-platform releases across iOS and Android.
* **Mobile Application Developer at RepoTec** (2021 – 2022)
  * Delivered production-ready Android and iOS applications supporting complex laboratory tracking and reporting workflows under strict client reliability requirements.
  * Engineered resilient networking layers and REST API integrations with Dio and custom interceptors, improving data fetch reliability and error handling.
  * Translated complex Figma specifications into responsive, pixel-perfect layouts with smooth animations and consistent cross-platform behavior.
* **Flutter Developer at Fritill (Part-Time / Contract)** (2020)
  * Accelerated MVP delivery for cross-platform startup products, establishing maintainable application foundations with Provider and GetX state management.
  * Executed platform migrations and offline-first data caching strategies to keep core workflows reliable in low-connectivity environments.

## Education & Training

* **Intensive Cross-Platform Development Track** - Information Technology Institute (ITI) (2020 – 2021)
  * Focused on deep software engineering principles, advanced state management patterns, SOLID design principles, and multi-platform native integrations.
* **Bachelor’s Degree in Computer Science** - Mansoura University, Mansoura, Egypt (2016 – 2020)
  * Relevant Coursework: Software Engineering, Data Structures & Algorithms, Mobile Application Engineering, Database Management Systems, System Architecture.

## Selected Technical Projects
- **TravMed – Medical Travel Hub:** Real-time medical tourism platform connecting international patients with healthcare providers via WebSockets, REST APIs, and secure appointment scheduling.
- **Flip – Decentralized Web3 & Digital Banking:** Decentralized finance (DeFi) and banking platform handling secure asset transactions, Web3 wallet creation, and encrypted local persistence (SQLCipher/KeyStore).
- **Muslim Book – Global Utility:** Scaled client architecture to **1M+ active global users** with a **15% battery reduction** through optimized background task scheduling and location-based geometric calculations.
- **ALMO – E-Learning Application:** Interactive language-learning platform combining Speech-to-Text (STT) and Text-to-Speech (TTS) pronunciation assessment with structured proficiency exams.
- **Green Hills Pharmacy:** 24/7 pharmacy ordering and delivery platform serving client branches across Abu Dhabi, UAE on iOS and Android.
- **Targemly – Human Translation:** On-demand human translation platform connecting clients with professional academic translators worldwide via REST APIs.
- **Clean Architecture & TDD Demo:** Reference architecture demonstrating Clean Architecture layers, SOLID principles, BLoC state management, and Test-Driven Development.
- **Covid-19EG Tracker:** Open-source analytics tracker delivering real-time statistical metrics for Egypt and global regions via REST APIs.

## Running Locally & Deployment

This is a static site (`index.html`, `Css/`, `JS/`, `Images/`, `PDF/`).

- **Local preview:**
  ```bash
  python3 -m http.server 8080
  ```
  Then open `http://localhost:8080`.
- **Cloudflare Workers / Assets deployment:** Configured via `wrangler.jsonc` (`assets.directory = "."`).
- **Updating the CV PDF:** Edit `CV/cv.html`, then regenerate `PDF/Amr-AbdeLrhmanCV.pdf` using headless Google Chrome:
  ```bash
  bash CV/build-cv.sh
  ```

## Contact
- **Email:** amrmedo432@gmail.com
- **Phone:** +20 100 114 6532
- **Location:** Cairo, Egypt
- **GitHub:** [amrabdelrhman423](https://github.com/amrabdelrhman423)
- **LinkedIn:** [amr-abdelrhman](https://www.linkedin.com/in/amr-abdelrhman-7891aa17b/)
- **Website:** [amrabdelrhman423.github.io/Resume](https://amrabdelrhman423.github.io/Resume)
