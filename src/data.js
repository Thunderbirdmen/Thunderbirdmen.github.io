export const data = {
  name: 'Tanishq Sahu',
  email: 'tanishqsahu101@gmail.com',
  phone: '+91 99358 46612',
  github: 'https://github.com/Thunderbirdmen',       // ← update this
  linkedin: 'https://www.linkedin.com/in/tanishq-sahu-1a4660211/', // ← update this
  tagline: 'B.E. Computer Engineering · TIET Patiala',
  heroDesc:
    'Embedded systems engineer and EV cybersecurity researcher at C3iHub, IIT Kanpur. Building secure firmware, real-time DAQ systems, and attack simulation tooling — from silicon to CAN Bus to RF.',
  roles: [
    'EV Cybersecurity Researcher',
    'Embedded Systems Engineer',
    'DAQ & Firmware Developer',
    'Formula Student — Team Fateh',
  ],
  stats: [
    { num: '7.8', label: 'CGPA / 10' },
    { num: '10+', label: 'ATTACK VECTORS' },
    { num: '250K+', label: 'SENSOR RECORDS' },
    { num: '2km', label: 'TELEMETRY RANGE' },
  ],
  achievements: [
    {
      title: 'SUPRA SAE India 2025',
      desc: 'Buddh International Circuit · Overall 3rd Place · Engineering Design 1st Place',
    },
    {
      title: 'Formula Bharat 2026',
      desc: 'Kari Motor Speedway · Overall 10th Place with Team Fateh Electric, TIET',
    },
  ],
  skills: [
    {
      category: 'LANGUAGES',
      tags: ['C', 'Embedded C', 'C++', 'Python', 'Bash', 'MATLAB'],
    },
    {
      category: 'MCUs & HARDWARE',
      tags: ['STM32F4', 'ARM Cortex-M4', 'ESP32', 'Arduino', 'Raspberry Pi'],
    },
    {
      category: 'PROTOCOLS',
      tags: ['CAN Bus', 'SPI', 'I2C', 'UART', 'BLE', 'XBee/ZigBee', 'LoRa', 'MQTT'],
    },
    {
      category: 'CYBERSECURITY',
      tags: ['Kali Linux', 'Wireshark', 'Aircrack-ng', 'HackRF One', 'Flipper Zero', 'Wi-Fi Pineapple'],
    },
    {
      category: 'EMBEDDED TOOLS',
      tags: ['STM32CubeIDE', 'Keil MDK', 'PlatformIO', 'GDB', 'FreeRTOS'],
    },
    {
      category: 'PCB & SIMULATION',
      tags: ['KiCad', 'EAGLE', 'LTSpice', 'MATLAB/Simulink', 'Virtual Vehicle Composer'],
    },
  ],
  experience: [
    {
      role: 'Research Intern — EV Cybersecurity',
      company: 'C3iHub, IIT Kanpur',
      date: 'Aug 2025 — Jul 2026 · Kanpur, India',
      bullets: [
        'Executed WPA2 dictionary attacks on EV Wi-Fi interfaces via Aircrack-ng; conducted GPS spoofing using HackRF One; analyzed BLE and CAN Bus traffic with Wireshark, mapping 10+ attack vectors across EV communication interfaces.',
        'Built MATLAB/Simulink Virtual Vehicle Composer simulation with 4 EV motors, 200+ sensor parameters, and 250K+ records at 10 ms cadence; injected Gaussian noise and FDI attacks to produce labeled cybersecurity benchmark datasets.',
      ],
    },
    {
      role: 'Data Acquisition Lead',
      company: 'Team Fateh Electric — Formula Student, TIET',
      date: 'Oct 2023 — Present · Patiala, Punjab',
      bullets: [
        'Architected real-time DAQ system on STM32 integrating 10+ sensors (wheel speed, TPS, GPS, IR tire temp, damper POTs) over CAN Bus, SPI, I2C, UART; wrote firmware in Embedded C/C++ with FreeRTOS task scheduling.',
        'Deployed XBee Pro S2C telemetry (2 km range) with Nextion HMI driver dashboard; designed custom DAQ PCB in KiCad with 20+ components and full signal integrity validation.',
        'Engineered complete LV/HV wiring harness with IMD, AMS interlocks, pre-charge, and TSAL per FSAE EV rules; developing custom BMS (STM32F446RE + L9963E) with cell balancing and OVP/UVP/OTP protection.',
      ],
    },
    {
      role: 'B.E. Computer Engineering',
      company: 'Thapar Institute of Engineering & Technology',
      date: '2023 — 2027 · Patiala, Punjab',
      bullets: [
        'CGPA: 7.8/10 — Coursework: Computer & Network Security, OS, Secure Coding, Microprocessor-based System Design, DSA, DBMS, AI, ML.',
      ],
    },
  ],
  projects: [
    {
      num: 'PROJECT_01 · 2025–2026',
      title: 'EV Cybersecurity Benchmarking Suite',
      desc: 'End-to-end attack simulation covering WPA2 cracking, BLE sniffing, CAN fault injection, and OBD-II spoofing. Documented defensive countermeasures and secure configurations for each attack class.',
      stack: ['Kali Linux', 'Wireshark', 'HackRF One', 'Flipper Zero', 'Wi-Fi Pineapple'],
      github: 'https://github.com/YOUR_USERNAME/ev-cybersec', // ← update
      demo: '',
    },
    {
      num: 'PROJECT_02 · PRESENT',
      title: 'Custom BMS — STM32F446RE + L9963E',
      desc: 'Multi-cell Battery Management System with ARM Cortex-M4 master MCU and L9963E IC for cell voltage/temperature monitoring, passive balancing, SoC estimation, and isolated CAN fault reporting.',
      stack: ['STM32CubeIDE', 'KiCad', 'Embedded C', 'ISO-SPI', 'CAN Bus'],
      github: 'https://github.com/YOUR_USERNAME/custom-bms', // ← update
      demo: '',
    },
    {
      num: 'PROJECT_03 · TEAM FATEH',
      title: 'Real-Time DAQ System & Telemetry',
      desc: 'STM32-based data acquisition system integrating 10+ sensors over multi-protocol bus (CAN/SPI/I2C/UART) with FreeRTOS scheduling, XBee 2km telemetry, and Nextion HMI dashboard.',
      stack: ['STM32', 'FreeRTOS', 'CAN Bus', 'XBee', 'KiCad'],
      github: 'https://github.com/YOUR_USERNAME/daq-system', // ← update
      demo: '',
    },
    {
      num: 'PROJECT_04 · MATLAB/SIMULINK',
      title: 'EV Sensor Attack Dataset Generator',
      desc: 'MATLAB/Simulink Virtual Vehicle Composer simulation with 4 EV motors and 200+ sensor parameters at 10ms cadence. Injects Gaussian noise and FDI attacks to generate labeled cybersecurity benchmark datasets.',
      stack: ['MATLAB', 'Simulink', 'Virtual Vehicle Composer', 'FDI'],
      github: 'https://github.com/YOUR_USERNAME/ev-dataset', // ← update
      demo: '',
    },
  ],
  contactDesc:
    "I'm open to research collaborations, embedded systems roles, cybersecurity internships, and Formula Student tech discussions. If you're working on something interesting at the intersection of hardware and security — let's talk.",
}
