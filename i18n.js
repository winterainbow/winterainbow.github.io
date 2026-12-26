/* ============================================================
 * i18n.js —— 国际化支持（中英切换）
 * 1. UI 文案字典 I18N_UI（导航/按钮/标题/编辑模式等）
 * 2. 英文内容数据 DATA_EN（结构与 DEFAULT_DATA 完全一致）
 * 3. 语言管理 getLang / setLang（localStorage 持久化）
 * ============================================================ */

/* ---------- 语言管理 ---------- */
(function () {
  var KEY = 'site_lang';
  window.getLang = function () { try { return localStorage.getItem(KEY) || 'zh'; } catch (e) { return 'zh'; } };
  window.setLang = function (l) { try { localStorage.setItem(KEY, l === 'en' ? 'en' : 'zh'); } catch (e) {} };
})();

/* ---------- UI 文案字典 ---------- */
window.I18N_UI = {
  zh: {
    navHome: '首页', navAbout: '关于我', navSkills: '技能', navExp: '经历',
    navProjects: '项目作品', navEdu: '教育', navContact: '联系', navHonors: '荣誉奖项', navArticles: '文章', navTools: '工具下载',
    btnResume: '下载简历', btnEdit: '编辑', btnContact: '联系我',
    secAbout: '关于我', secSkills: '专业技能', secExp: '工作经历', secProjects: '项目作品',
    secEdu: '教育背景', secContact: '联系方式', secHonors: '荣誉奖项', secArticles: '技术文章', secTools: '独立工具下载',
    articlesSub: '嵌入式开发笔记 · 持续更新',
    toolsSub: 'Android / Windows 独立工具 · 无需板端桥接',
    toolDownload: '下载', toolGuide: '查看说明', toolRepo: '查看仓库', toolSha: 'SHA-256', toolCopySha: '复制校验值', toolCopied: '已复制 SHA-256',
    honorsSub: '竞赛获奖 · 资格证书',
    contactEmail: '邮箱', contactPhone: '电话', contactLoc: '所在地', contactIntent: '求职意向',
    editTitle: '进入编辑模式', editSub: '请输入密码', editPwd: '密码', editBtn: '进入编辑',
    editMode: '编辑模式', preview: '预览', exportData: '导出数据', importData: '导入数据',
    resetDefault: '恢复默认', logout: '退出编辑',
    editTip: '编辑模式：点击文字可直接修改，列表可删除 / 添加条目，改完点「导出数据」发给我更新线上版本',
    langName: 'EN', langTitle: '切换语言',
    msgTitle: '给我留言', msgName: '您的称呼', msgMsg: '留言内容',
    msgSend: '发送邮件', msgHint: '提交后将调起您的邮件客户端，收件人已自动填好。也可直接复制邮箱发送。',
    copyEmail: '复制邮箱', copyOk: '已复制邮箱', backTop: '返回顶部',
    msgMailSubject: '网站留言',
    articleExpand: '展开阅读', articleCollapse: '收起',
    sitePv: '本站访问量', siteUv: '访客数', viewCount: '次'
  },
  en: {
    navHome: 'Home', navAbout: 'About', navSkills: 'Skills', navExp: 'Experience',
    navProjects: 'Projects', navEdu: 'Education', navContact: 'Contact', navHonors: 'Honors', navArticles: 'Notes', navTools: 'Tools',
    btnResume: 'Download CV', btnEdit: 'Edit', btnContact: 'Contact Me',
    secAbout: 'About Me', secSkills: 'Skills', secExp: 'Experience', secProjects: 'Projects',
    secEdu: 'Education', secContact: 'Contact', secHonors: 'Honors', secArticles: 'Tech Notes', secTools: 'Standalone Tools',
    articlesSub: 'Embedded development notes · updating',
    toolsSub: 'Standalone Android / Windows tools · no board bridge required',
    toolDownload: 'Download', toolGuide: 'Guide', toolRepo: 'Repository', toolSha: 'SHA-256', toolCopySha: 'Copy checksum', toolCopied: 'SHA-256 copied',
    honorsSub: 'Awards & Certificates',
    contactEmail: 'Email', contactPhone: 'Phone', contactLoc: 'Location', contactIntent: 'Target Role',
    editTitle: 'Edit Mode', editSub: 'Enter password', editPwd: 'Password', editBtn: 'Enter',
    editMode: 'Edit Mode', preview: 'Preview', exportData: 'Export', importData: 'Import',
    resetDefault: 'Reset', logout: 'Exit',
    editTip: 'Edit mode: click text to edit, add/remove list items, then click "Export" and send to me to update the live site.',
    langName: '中', langTitle: 'Switch language',
    msgTitle: 'Leave a Message', msgName: 'Your Name', msgMsg: 'Message',
    msgSend: 'Send Email', msgHint: 'Your email client will open with the recipient prefilled. You can also copy the email address.',
    copyEmail: 'Copy Email', copyOk: 'Email copied', backTop: 'Back to top',
    msgMailSubject: 'Website message',
    articleExpand: 'Read more', articleCollapse: 'Collapse',
    sitePv: 'Page Views', siteUv: 'Visitors', viewCount: 'views'
  }
};

/* ---------- 英文内容数据（结构必须与 DEFAULT_DATA 一致） ---------- */
window.DATA_EN = {
  "profile": {
    "name": "Zhendong Zhang",
    "headline": "Embedded Software Engineer",
    "tagline": "22 y/o · B.Eng. Guangdong Polytechnic Normal University\nSeeking: Electronics Engineer / Embedded Software / MCU Development",
    "location": "Guangdong, China",
    "email": "2099057954@qq.com",
    "phone": "15347609303",
    "wechat": "",
    "github": "https://github.com/winterainbow",
    "jobTitle": "Electronics Engineer / Embedded Software / MCU Development",
    "avatar": "",
    "resumeName": "张振东-嵌入式软件-简历.pdf"
  },
  "about": "<p>I am Zhendong Zhang, 22, an undergraduate student in Applied Electronic Technology Education at Guangdong Polytechnic Normal University, seeking a position as an electronics engineer / embedded software / MCU developer. I aim to build a long-term career in the Pearl River Delta / Yangtze River Delta region.</p><p>I work with STM32, GD32 and ESP32 MCU platforms and FreeRTOS, and am familiar with I2C, SPI, UART, RS485, CAN and MODBUS interfaces. I also have experience in <b>embedded Linux application development</b> (C / Rust / Python, multithreading, sockets, cross-compilation, device trees) and Python desktop tools (PyQt5 / Flask), covering the full chain from low-level drivers and industrial communication to motion control and whole-system bring-up.</p><p>I have contributed to R&D at Guangdong Zhong'an Technology (security-inspection display systems), Guangdong Qifeng Nuclear Technology (nuclide-separation automation), and Xiaoyin (Shanghai) Technology (bipedal robotics), independently handling drivers, communication protocols, RL policy deployment and system integration. I won the National First Prize in the China Undergraduate Mathematical Contest in Modeling (CUMCM).</p>",
  "skills": "<p>1. <b>Embedded Linux application development</b>: proficient in C multithreading / multiprocessing (pthread, locks / condition variables, IPC), Socket (TCP/UDP) and serial programming; Makefile and cross-compilation; board-side deployment and hardware/software bring-up. Comfortable with Linux CLI and SSH debugging, service management and log analysis via systemctl, journalctl, ps, ss, and peripheral checks via serial / I2C / V4L2 tools. Knowledge of Linux character device drivers and device trees for peripheral adaptation and system troubleshooting.</p><p>2. <b>Programming &amp; communication</b>: proficient in C / Python / MATLAB; familiar with I2C / SPI / UART / RS485 / CAN / MODBUS wired interfaces and BLE / WiFi wireless, MQTT and TCP LAN communication, with experience in device-to-cloud data upload and remote command dispatch; can independently develop Python desktop tools (PyQt5/Flask) supporting serial, LAN and remote control.</p><p>3. <b>MCU development</b>: familiar with ARM Cortex-M and RISC-V architectures, with STM32 / GD32 / ESP32 (esp-idf) experience; proficient with HAL / Standard Peripheral Library (STM32CubeMX + Keil or VSCode) for GPIO / UART / PWM / ADC / DMA / SPI / I2C drivers and interrupt / DMA configuration; knowledge of motor control (PID, brushed / stepper / BLDC six-step commutation, basic FOC).</p><p>4. <b>RTOS</b>: familiar with FreeRTOS task scheduling and synchronization (semaphores, queues, event groups), critical-section management, memory management and porting / trimming.</p><p>5. <b>Hardware &amp; craftsmanship</b>: solid analog/digital circuit fundamentals, able to read schematics and design simple 4-layer PCBs with LCEDA; skilled with oscilloscope, multimeter and logic analyzer; able to read English datasheets and leverage AI coding tools (Codex, Claude) to improve efficiency.</p><p><b>Certificates:</b> Electrician (Intermediate), 1+X Sensor Network Application Development (Intermediate), ISO9001 Internal Auditor.</p>",
  "experience": [
    {
      "company": "Xiaoyin (Shanghai) Technology Co., Ltd.",
      "role": "Embedded Software Engineer Assistant (Robotics)",
      "period": "2026.09 - 2026.11",
      "description": [
        "<p><b>Domestic servo &amp; IMU communication</b>: based on the open-source MicroDuck project, adapted Feetech HD1910 servos and STC-bus IMU on top of the original DYNAMIXEL solution; implemented packet parsing, synchronized read/write, feedback conversion and timeout handling, enabling 15 servos and the IMU to share a single-wire TTL bus; calibrated joint zero position, direction, angle limits and IMU coordinate frame / range / quaternion data.</p>",
        "<p><b>Motion policy training &amp; sim-to-real transfer</b>: adapted actuator models, joint parameters and task configurations in MuJoCo / mjlab with PPO; trained and evaluated walking and standing-up policies; exported ONNX and deployed onboard, verifying observation order, normalization and action mapping, and tuning action scaling, joint gains and posture parameters on the real robot.</p>",
        "<p><b>Embedded Linux main controller</b>: maintained the Rust main controller and gamepad service, running policy inference, state collection and joint target dispatch in a ~50 Hz control loop; diagnosed bus packet loss, IMU timeouts, forward lean and gait yaw via telemetry and logs, and completed source fixes, cross-compilation, deployment and comparative validation.</p>",
        "<p><b>Peripherals &amp; remote interaction</b>: adapted the IMX708 camera driver, device tree and GStreamer / WebRTC video pipeline; integrated Bluetooth gamepad key mapping and a web console communicating with the motion controller over Unix Socket for video viewing, command dispatch and status monitoring.</p>",
        "<p><b>Other robotics platforms</b>: participated in mechanical assembly, wiring, servo installation / calibration, communication checks and whole-system bring-up on Open Duck and LeRobot platforms.</p>"
      ],
      "tags": [
        "RK3566",
        "Embedded Linux",
        "C/Rust/Python",
        "UART",
        "I2C/I2S",
        "Device Tree",
        "systemd",
        "MuJoCo/mjlab",
        "PPO",
        "ONNX Runtime",
        "GStreamer/WebRTC"
      ]
    },
    {
      "company": "Guangdong Qifeng Nuclear Technology Co., Ltd.",
      "role": "Embedded MCU Development Engineer",
      "period": "2026.07 - 2026.09",
      "description": [
        "<p><b>Core responsibilities</b>: MCU / FPGA / RTOS platform development and maintenance (system porting, BSP adaptation, low-level architecture); software development for CAN, RS485, RS232 and MODBUS industrial protocols; PC-side debugging host and data acquisition tools (instrument control, parameter configuration, data export, device calibration); driver bring-up and whole-system verification with hardware engineers, supporting the full product lifecycle from requirement and prototyping to trial production, plus software version management.</p>",
        "<p><b>Multi-channel servo drive</b>: independently developed dual PCA9685 driving 19 servo valves via I2C dual-bus physical isolation; 100kHz down-shift + timeout retry achieved 99.9% communication success rate; FreeRTOS queue-based command batching solved multi-servo action synchronization.</p>",
        "<p><b>Stepper motor precision control</b>: secondary development of Runze fluid controller with trapezoidal accel/decel + 1/32 micro-stepping, miss-step rate &lt; 0.1%; closed-loop dispensing with non-contact liquid-level sensor.</p>",
        "<p><b>Communication reliability</b>: added CRC16 check + auto retransmission on RS485 bus, bit error rate &lt; 0.01%.</p>",
        "<p><b>Host software &amp; remote control</b>: developed Python desktop tool (PyQt5/Flask) covering level adjustment / command queue dispatch / status monitoring; phone-browser remote debugging over LAN with 200ms async polling and local command persistence.</p>",
        "<p><b>Hardware reliability design</b>: completed 100mm x 100mm pluggable core-board PCB layout; power-domain separation (logic 3.3V / servo 5V-10A) + staged power-up eliminated power-off spikes; power sequencing + PCA9685 safe-state init achieved zero spurious actuation.</p>",
        "<p><b>System integration</b>: end-to-end bring-up and protocol definition from embedded to host, interfacing mechanical structure, superconducting gun research and Ra/Ac separation processes.</p>"
      ],
      "tags": [
        "STM32F407",
        "FreeRTOS",
        "CAN/MODBUS",
        "PCA9685",
        "RS485/CRC16",
        "Runze Controller",
        "PyQt5/Flask",
        "LCEDA"
      ]
    },
    {
      "company": "Guangdong Zhong'an Technology Co., Ltd.",
      "role": "Software Assistant Engineer",
      "period": "2025.03 - 2025.06",
      "description": [
        "<p><b>Core responsibilities</b>: embedded code development and debugging for security-inspection devices (handheld detectors, walk-through gates) on MCU platforms; color LCD interaction development including LVGL UI, animations, status display, resource management and response performance optimization; software requirement / design documentation and hardware/software co-debugging with the hardware team.</p>",
        "<p><b>Low-level hardware driver</b>: implemented an 8080 parallel TFT-LCD driver on STM32F407ZGT6 using the FSMC bus, with fine-tuned timing to fully utilize 168MHz bus concurrency.</p>",
        "<p><b>Performance optimization</b>: designed a DMA double-buffer frame architecture decoupling framebuffer transfer from CPU rendering; rebuilt the refresh logic, improving frame rate by 40%+ and eliminating tearing and stutter.</p>",
        "<p><b>System &amp; interaction framework</b>: introduced FreeRTOS to decouple UI rendering, peripheral polling and business logic into independent tasks, coordinated via semaphores and message queues; built a dynamic multi-level menu engine on a doubly linked list supporting dynamic node add/remove, level jumping and cursor management.</p>",
        "<p><b>LVGL integration</b>: full LVGL port to the F407 platform, adapted to the FreeRTOS tick, rewrote the display driver for DMA double buffering, and leveraged the FPU to achieve a fluid industrial-grade GUI under constrained resources.</p>"
      ],
      "tags": [
        "STM32F407ZGT6",
        "8080 Parallel",
        "FreeRTOS",
        "DMA Double Buffer",
        "LVGL"
      ]
    }
  ],
  "projects": [
    {
      "name": "STM32 + CAN Distributed BLDC FOC Two-Wheel Legged Robot",
      "desc": "Personal project (2025.10-2025.11) covering mechanical design (SolidWorks lightweight chassis), embedded hardware/software and host tools; responsible for embedded software and host, achieving self-balancing, acceleration/deceleration and fall buffering. Control chain: PC host / phone (LAN) -> ESP32 motion controller -> CAN bus -> STM32 FOC driver board -> BLDC hub motors. FOC driver: ported SimpleFOC to HAL on STM32F103 with Clarke/Park transforms + SVPWM and AS5600 magnetic encoder feedback; CAN motor network: custom 1Mbps protocol supporting up to 8 motor nodes with 500Hz angle/speed feedback; balancing: ESP32 + MPU6050 attitude estimation with PID + LQR composite control and dual closed-loop leg control; host supports telemetry and online tuning.",
      "tags": [
        "STM32F103",
        "SimpleFOC",
        "CAN Bus",
        "ESP32",
        "MPU6050",
        "PID/LQR",
        "PyQt5"
      ],
      "link": ""
    },
    {
      "name": "MicroDuck Bipedal Robot: Domestic Hardware Adaptation & Motion Control",
      "desc": "Based on the open-source MicroDuck project, developed on Radxa ZERO 3W (RK3566), Feetech HD1910 domestic servos and a custom expansion board, covering low-level communication, motion policy training, embedded Linux adaptation and whole-system bring-up. Adapted HD1910 servos and STC-bus IMU to share a single-wire TTL bus across 15 servos; trained walking and standing-up policies with MuJoCo / mjlab + PPO and deployed ONNX onboard; maintained the Rust main controller (~50 Hz loop), and integrated IMX708 camera GStreamer / WebRTC video and a web console.",
      "tags": [
        "RK3566",
        "Embedded Linux",
        "HD1910",
        "MuJoCo/PPO",
        "ONNX Runtime",
        "Rust",
        "GStreamer/WebRTC"
      ],
      "link": ""
    },
    {
      "name": "Multi-Channel Fluid Separation Control System (Mo-99/Tc-99m & Ra/Ac)",
      "desc": "STM32F407 + dual PCA9685 driving 19 servo valves over I2C dual-bus physical isolation; 100kHz down-shift and timeout retry achieved 99.9% communication success; FreeRTOS queue batching solved multi-servo sync; PyQt5/Flask host for level adjustment, command queue dispatch and phone remote debugging; power-domain separation and power sequencing ensured zero spurious actuation.",
      "tags": [
        "STM32F407",
        "FreeRTOS",
        "PCA9685",
        "RS485/CRC16",
        "PyQt5/Flask",
        "LCEDA"
      ],
      "link": ""
    },
    {
      "name": "TFT-LCD Display System Optimization (Handheld Security Detector)",
      "desc": "Implemented an 8080 parallel TFT-LCD driver on STM32F407ZGT6 over FSMC; DMA double-buffer architecture parallelized framebuffer transfer with CPU rendering, raising frame rate by 40%+; full LVGL port adapted to the FreeRTOS tick with FPU-accelerated graphics for a fluid industrial GUI.",
      "tags": [
        "STM32F407ZGT6",
        "8080 Parallel",
        "DMA Double Buffer",
        "FreeRTOS",
        "LVGL"
      ],
      "link": ""
    },
    {
      "name": "STM32 Two-Wheel Self-Balancing Robot",
      "desc": "STM32F103C8T6 + MPU6050, complementary-filter attitude estimation, cascade PID (angle / speed / steering loops); NRF24L01 2.4G remote + HC-05 Bluetooth + PyQt5 host with waveform plotting, online PID tuning and parameter import/export.",
      "tags": [
        "STM32",
        "PID",
        "FreeRTOS",
        "PyQt5"
      ],
      "link": ""
    },
    {
      "name": "CUMCM · National First Prize",
      "desc": "For a Yellow-River sediment monitoring problem, built a water-sediment flux analysis model and a SARIMA time-series forecasting model using Pearson correlation and Mann-Kendall trend tests; authored the paper and won the National First Prize.",
      "tags": [
        "Mathematical Modeling",
        "Python",
        "Data Analysis"
      ],
      "link": ""
    }
  ],
  "education": [
    {
      "school": "Guangdong Polytechnic Normal University",
      "degree": "B.Eng. · Applied Electronic Technology Education",
      "period": "2025.09 - 2027.06",
      "description": ""
    },
    {
      "school": "Shenzhen Institute of Information Technology",
      "degree": "Associate · Internet of Things Application Technology",
      "period": "2022.09 - 2025.06",
      "description": "GPA 4.22/5.0, ranked 3/120. Key courses: Analog Electronics (100), Digital Electronics (94), PCB Design & Fabrication (100), MCU Application Development (96), Linux OS & Applications (100), IoT Technology & Applications (95), RFID Technology & Applications (96)."
    }
  ],
  "personal": [
    {
      "name": "CUMCM · National First Prize",
      "desc": "2023. Modeling & programming; built water-sediment flux and SARIMA forecasting models.",
      "file": null,
      "level": "National"
    },
    {
      "name": "BRICS Vocational Skills Competition · National Third Prize",
      "desc": "2023. National selection round for the South Africa main venue (Agricultural IoT).",
      "file": null,
      "level": "National"
    },
    {
      "name": "Academic Scholarship · First Class",
      "desc": "Two consecutive academic years (2022-2023, 2023-2024).",
      "file": null,
      "level": "University"
    },
    {
      "name": "University \"Outstanding Student\"",
      "desc": "Two consecutive academic years (2022-2023, 2023-2024).",
      "file": null,
      "level": "University"
    },
    {
      "name": "University \"Skill Star\"",
      "desc": "2022-2023 academic year.",
      "file": null,
      "level": "University"
    },
    {
      "name": "Certificates",
      "desc": "Electrician (Intermediate), 1+X Sensor Network Application Development (Intermediate), ISO9001 Internal Auditor.",
      "file": null,
      "level": "Other"
    }
  ],
  "articles": [
    {
      "title": "FreeRTOS Task Communication: Semaphore, Queue or Event Group?",
      "date": "2026-08",
      "summary": "A practical comparison of the three common FreeRTOS sync/communication mechanisms, with usage scenarios and common pitfalls.",
      "content": "<p>In multi-task embedded development, choosing the right inter-task communication primitive directly affects code clarity and reliability.</p><p><b>Queue</b> carries data, so use it when tasks need to exchange actual payloads (e.g., a sensor task sending measurements to a UI task). Always copy small structs by value and allocate queue length carefully against peak burst.</p><p><b>Semaphore (binary / counting)</b> only carries a signal, ideal for notifying a task that an ISR has fired. In ISRs use the FromISR variants, and keep critical sections as short as possible.</p><p><b>Event group</b> is the best fit for \"wait for several conditions at once\" logic, e.g., a task that should start only after init, calibration and network tasks all report ready.</p><p>Pitfalls: priority inversion with mutexes (solve with priority inheritance), and blocking forever without timeout — always prefer xQueueReceive(..., timeout) over infinite waits in production code.</p>"
    },
    {
      "title": "LVGL Porting and Performance Optimization on STM32",
      "date": "2026-08",
      "summary": "Key points from porting LVGL to an STM32F407 platform: display driver integration, framebuffer strategy, and CPU/memory tuning.",
      "content": "<p>Porting LVGL to a Cortex-M platform involves three layers: display driver, input driver and system tick.</p><p><b>Display driver:</b> implement flush_cb by writing the buffer to the LCD controller. Use double buffering so LVGL can draw into one buffer while the other is being flushed; with DMA the transfer runs in the background, leaving the CPU free to render.</p><p><b>Tick &amp; task:</b> drive lv_tick_inc() from the FreeRTOS tick hook, and call lv_timer_handler() in a low-priority task instead of blocking the main loop.</p><p><b>Performance:</b> enable the FPU for color conversion (RGB565 &lt;-&gt; ARGB8888) — on Cortex-M4F this can be several times faster; limit the number of active widgets and use partial drawing; cache frequently used styles instead of rebuilding them.</p><p>Start from the built-in porting examples (lv_port_disp, lv_port_indev) and keep the buffer size aligned to your frame dimensions for best DMA efficiency.</p>"
    }
  ]
};

window.DATA_EN.tools = {
  "commonNote": "Both tools run standalone without any robot board bridge. Android APKs are locally signed; Windows launchers listen only on 127.0.0.1 and have no commercial code-signing certificate. Verify SHA-256 after download.",
  "items": [
    {
      "name": "Bilibili Parser",
      "version": "v1.0",
      "repoUrl": "https://github.com/winterainbow/bilibili-parser",
      "updated": "2026-12-26",
      "icon": "🎬",
      "desc": "Paste a public share link, short link, BV ID or av ID to view video info, switch parts, and save cover or platform-provided media formats.",
      "note": "Use only authorized content. Available formats depend on the platform; separate video/audio tracks are saved individually. \"Online Parser\" opens an independent third-party service (ParseDock) on demand.",
      "files": [
        {
          "label": "Android APK",
          "platform": "Android 8+",
          "name": "B站解析-v1.0.apk",
          "size": "41 KB",
          "sha256": "46bff5c15e037bca36389872262f6165d29030aef17d9177d5188bc2022a551c",
          "url": "https://github.com/winterainbow/bilibili-parser/raw/main/B%E7%AB%99%E8%A7%A3%E6%9E%90-v1.0.apk"
        },
        {
          "label": "Windows Launcher",
          "platform": "Windows 10/11 x64",
          "name": "B站解析-网页版-v1.0.exe",
          "size": "6.69 MB",
          "sha256": "33493d28e04555732fe48427679930294afa054eca5fa412c956632ebfb33180",
          "url": "https://github.com/winterainbow/bilibili-parser/raw/main/B%E7%AB%99%E8%A7%A3%E6%9E%90-%E7%BD%91%E9%A1%B5%E7%89%88-v1.0.exe"
        },
        {
          "label": "Full Package (source + docs)",
          "platform": "All platforms",
          "name": "B站解析-v1.0-完整补丁.zip",
          "size": "6.81 MB",
          "sha256": "19fc51009d47e53986fb252d824bb5f5bfe750bd6e9963928174e397c8e56215",
          "url": "https://github.com/winterainbow/bilibili-parser/raw/main/B%E7%AB%99%E8%A7%A3%E6%9E%90-v1.0-%E5%AE%8C%E6%95%B4%E8%A1%A5%E4%B8%81.zip"
        },
        {
          "label": "Installation Guide",
          "platform": "Docs",
          "name": "B站解析-v1.0-安装说明.txt",
          "size": "2 KB",
          "sha256": "",
          "url": "https://github.com/winterainbow/bilibili-parser/raw/main/B%E7%AB%99%E8%A7%A3%E6%9E%90-v1.0-%E5%AE%89%E8%A3%85%E8%AF%B4%E6%98%8E.txt"
        }
      ]
    },
    {
      "name": "LAN Scanner",
      "version": "v1.0",
      "repoUrl": "https://github.com/winterainbow/lan-scanner",
      "updated": "2026-12-26",
      "icon": "📡",
      "desc": "Inspect your local IP, subnet and gateway, discover devices on the current LAN, with stop, search, details and copy-IP support.",
      "note": "Only scans directly connected private networks you are authorized to manage (max 254 addresses per run). Cached entries do not confirm online status. No SSH or remote control.",
      "files": [
        {
          "label": "Android APK",
          "platform": "Android 8+",
          "name": "局域网扫描-v1.0.apk",
          "size": "33 KB",
          "sha256": "a90bc9d121d2494a24bfa5a4e9ed9d07065949e162e23066ffe3868274a4684c",
          "url": "https://github.com/winterainbow/lan-scanner/raw/main/%E5%B1%80%E5%9F%9F%E7%BD%91%E6%89%AB%E6%8F%8F-v1.0.apk"
        },
        {
          "label": "Windows Launcher",
          "platform": "Windows 10/11 x64",
          "name": "局域网扫描-网页版-v1.0.exe",
          "size": "7.11 MB",
          "sha256": "effff12692894c4b9b32c1ca8ef5af9a1334e708f22ce7ca2153fb9c5c6173c8",
          "url": "https://github.com/winterainbow/lan-scanner/raw/main/%E5%B1%80%E5%9F%9F%E7%BD%91%E6%89%AB%E6%8F%8F-%E7%BD%91%E9%A1%B5%E7%89%88-v1.0.exe"
        },
        {
          "label": "Full Package (source + docs)",
          "platform": "All platforms",
          "name": "局域网扫描-v1.0-完整补丁.zip",
          "size": "7.25 MB",
          "sha256": "a3999a2be57d3626d6824779deeac61c6536876932412488df535d4fa58fbfcb",
          "url": "https://github.com/winterainbow/lan-scanner/raw/main/%E5%B1%80%E5%9F%9F%E7%BD%91%E6%89%AB%E6%8F%8F-v1.0-%E5%AE%8C%E6%95%B4%E8%A1%A5%E4%B8%81.zip"
        },
        {
          "label": "Installation Guide",
          "platform": "Docs",
          "name": "局域网扫描-v1.0-安装说明.txt",
          "size": "2 KB",
          "sha256": "",
          "url": "https://github.com/winterainbow/lan-scanner/raw/main/%E5%B1%80%E5%9F%9F%E7%BD%91%E6%89%AB%E6%8F%8F-v1.0-%E5%AE%89%E8%A3%85%E8%AF%B4%E6%98%8E.txt"
        }
      ]
    }
  ]
};

/* avatar 与中文版保持一致（避免重复大字符串，运行时引用） */
window.DATA_EN.profile.avatar = (window.DEFAULT_DATA && window.DEFAULT_DATA.profile && window.DEFAULT_DATA.profile.avatar) || '';
