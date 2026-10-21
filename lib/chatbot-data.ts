/**
 * Knowledge Base & Response Engine for Smart Recycle Assistant
 * Contains in-depth technical and functional domain knowledge about the FYP:
 * "AI and IoT Based Smart Recycling and Incentive System"
 */

export interface SuggestionChip {
  id: string;
  label: string;
  prompt: string;
}

export const INITIAL_SUGGESTIONS: SuggestionChip[] = [
  {
    id: "how-it-works",
    label: "How does the system work?",
    prompt: "How does this smart recycling system work from start to finish?",
  },
  {
    id: "ai-detection",
    label: "How does AI classify waste?",
    prompt: "How does the AI computer vision detect and classify waste items?",
  },
  {
    id: "iot-sensors",
    label: "What IoT sensors are used?",
    prompt: "What hardware and IoT sensors are inside the smart bin?",
  },
  {
    id: "rewards",
    label: "How do reward points work?",
    prompt: "How does the incentive and reward points system work?",
  },
  {
    id: "recycle-studio",
    label: "What is Recycle Studio?",
    prompt: "What is Recycle Studio and what can users do there?",
  },
  {
    id: "roman-urdu",
    label: "Ye project kis barey me hai?",
    prompt: "Ye project kis barey me hai aur iska maqsad kya hai?",
  },
];

interface KnowledgeTopic {
  id: string;
  keywords: string[];
  response: string;
}

export const PROJECT_KNOWLEDGE: KnowledgeTopic[] = [
  {
    id: "overview",
    keywords: [
      "project", "overview", "about", "what is", "introduction", "idea", "concept", "fyp", 
      "summary", "kis bare me", "maqsad", "purpose", "kya hai", "intro", "brief"
    ],
    response: `### 🌟 Smart Recycling and Incentive System

This Final Year Project is an **AI and IoT-based intelligent waste management ecosystem** designed to modernize public and campus recycling.

**The core objectives are:**
1. **Automated Classification:** Using AI computer vision to identify waste categories (Plastic, Metal, Paper, General) at the intake point.
2. **Real-Time Bin Telemetry:** Ultrasonic depth sensors continuously tracking bin fill levels to prevent overflowing.
3. **Weight Measurement:** Precision load sensors measuring physical mass to validate legitimate recycling events.
4. **Automated Incentives:** Rewarding users with redeemable **EcoPoints** based on verified material weight.
5. **Administrative Oversight:** Providing municipal authorities with live heatmaps and route optimization data.`,
  },
  {
    id: "workflow",
    keywords: [
      "how it works", "steps", "workflow", "process", "cycle", "journey", "kaise kaam", 
      "kaam karta hai", "kese kaam", "tarika", "kaise use", "procedure"
    ],
    response: `### 🔄 The 4-Step Recycling Journey

Our system simplifies recycling into an intuitive, automated 4-step workflow:

1. **Step 1 — Drop It (Intake):**
   * The user approaches the smart bin. Touchless proximity sensors open the intake aperture.
2. **Step 2 — Identify It (AI Vision):**
   * An internal high-definition camera captures the item. An onboard AI model (YOLOv8/CNN) classifies the object (e.g., Plastic PET, Aluminum Can, Paper, General) in under **300ms** with >98% confidence.
3. **Step 3 — Measure It (IoT Telemetry):**
   * Calibrated strain gauge load cells register the item's net weight, while ultrasonic sensors verify internal compartment capacity.
4. **Step 4 — Earn Rewards (Incentive Engine):**
   * The system credits **EcoReward Points** to the user session, redeemable through **Recycle Studio**.`,
  },
  {
    id: "ai-vision",
    keywords: [
      "ai", "vision", "camera", "classify", "classification", "model", "yolo", "cnn", 
      "detect", "detection", "computer vision", "optical", "pehchan", "identify", "machine learning", "ml"
    ],
    response: `### 🧠 AI Waste Recognition Architecture

The smart bin uses edge computer vision for instant item classification:

- **AI Model Architecture:** Deep learning object detection (YOLOv8 / MobileNet-SSD) trained on diverse waste datasets (TrashNet + custom local dataset).
- **Supported Categories:**
  * **Plastics:** PET bottles, HDPE containers.
  * **Metals:** Aluminum beverage cans, tin containers.
  * **Paper & Pulp:** Clean paper, cardboard, cartons.
  * **General Waste:** Non-recyclable refuse and organics.
- **Verification Reticle:** Generates real-time bounding boxes with confidence scores (e.g., *98.8% confidence*).
- **Anti-Contamination:** If a non-recyclable or hazardous object is inserted, the bin flags it and diverts it to the general chamber without awarding points.`,
  },
  {
    id: "iot-hardware",
    keywords: [
      "iot", "sensor", "sensors", "hardware", "esp32", "microcontroller", "arduino", 
      "load cell", "ultrasonic", "hx711", "electronics", "circuit", "depth", "scale"
    ],
    response: `### ⚡ IoT Hardware & Embedded Sensors

The smart bin operates on a robust embedded IoT stack powered by an **ESP32 microcontroller**:

1. **Optical Camera Module:** Captures high-definition frames of the deposit chamber for AI inference.
2. **Ultrasonic Depth Sensors (HC-SR04):** Positioned at the top of compartments to measure distance to the trash surface, calculating exact fill percentage (0% to 100%).
3. **Precision Load Cell & HX711 Amplifier:** Gram-level mass measurement to record the physical weight of deposited recyclables.
4. **ESP32 Node:** Handles multi-sensor reading, servo motor actuation (sorting flaps), and secure cloud communication via Wi-Fi/MQTT.
5. **Servo Motor Diverters:** Mechanically route the verified material into the designated internal bin compartment.`,
  },
  {
    id: "rewards-points",
    keywords: [
      "reward", "rewards", "point", "points", "incentive", "earn", "tokens", "coins", 
      "voucher", "redeem", "pese", "faida", "money", "faiday", "score"
    ],
    response: `### 🎁 Recycling Incentive & Rewards Protocol

To motivate sustained recycling habits, the system provides transparent, verifiable incentives:

- **Calculation Formula:** Points are dynamically calculated based on:
  $$\\text{Reward Points} = \\text{Material Multiplier} \\times \\text{Net Weight (grams)}$$
- **Sample Multipliers:**
  * **Aluminum / Metal:** Highest reward rate (high economic recycling value).
  * **Clean Plastics (PET):** Moderate high reward rate.
  * **Paper & Cardboard:** Standard reward rate.
- **Anti-Cheat Validation:** The system correlates the AI's visual volume with the measured weight. Inserting heavy non-recyclable objects (like stones or water bottles filled with sand) fails validation and awards zero points.
- **Redemption:** Points can be tracked and redeemed in **Recycle Studio** for campus perks, discounts, or sustainability badges.`,
  },
  {
    id: "recycle-studio",
    keywords: [
      "recycle studio", "studio", "dashboard", "portal", "login", "app", "ui", "account", "profile"
    ],
    response: `### 🖥️ What is Recycle Studio?

**Recycle Studio** is the dedicated user & administration web portal for the Smart Recycle ecosystem:

- **User Features:**
  * Real-time EcoPoints balance.
  * Complete recycling activity history (dates, weights, categories).
  * Personal environmental impact stats (e.g., kg of plastic saved from landfills).
  * Rewards catalog for redeeming earned points.
- **Admin & Municipal Features:**
  * Real-time bin telemetry map (fill levels, battery status, bin health).
  * Predictive pickup route optimization for waste collection trucks.
  * Category volume analytics and regional disposal patterns.
- **Access:** Currently accessible via the **Recycle Studio** button in the navigation header, linked to the future \`/dashboard\` route.`,
  },
  {
    id: "problem-solution",
    keywords: [
      "problem", "challenge", "waste problem", "masla", "why", "kyun", "landfill", 
      "contamination", "overflow", "efficiency", "faida kya"
    ],
    response: `### 🌍 The Problems We Solve

Traditional waste management suffers from 4 critical bottlenecks:

1. **Sorting Contamination:** Recyclables tossed into general trash get contaminated and end up in landfills. *Solution:* Automated AI classification at source.
2. **Zero Operational Visibility:** Bins overflow before scheduled collection, or trucks waste fuel on empty bins. *Solution:* Real-time ultrasonic fill telemetry.
3. **Lack of Motivation:** Citizens receive no tangible feedback for sustainable habits. *Solution:* Instant reward points protocol.
4. **Inefficient Logistics:** Fixed static collection schedules cause carbon-heavy, unoptimized routes. *Solution:* Smart analytics for dynamic dispatch.`,
  },
  {
    id: "tech-stack",
    keywords: [
      "tech stack", "technology", "stack", "tools", "nextjs", "react", "tailwind", 
      "python", "supabase", "backend", "frontend", "database"
    ],
    response: `### 💻 System Technology Stack

The complete platform integrates modern edge-to-cloud technologies:

- **Frontend & Landing Page:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Motion for React (Framer Motion), Lucide React.
- **Embedded & IoT Layer:** ESP32 Microcontroller, C++ (FreeRTOS / Arduino Framework), Ultrasonic Sensors, HX711 Load Cell, Servo Actuators.
- **AI / Computer Vision:** Python, YOLOv8 / OpenCV, PyTorch for model training & inference.
- **Cloud & Backend (Future Dashboard):** Supabase (PostgreSQL with Row Level Security), Next.js API Routes, WebSockets/MQTT for live telemetry streaming.`,
  },
  {
    id: "contact-team",
    keywords: [
      "contact", "team", "who made", "creator", "author", "student", "university", 
      "faculty", "supervisor", "developer", "kine banaya"
    ],
    response: `### 🎓 Academic & Innovation Project

This website is developed for the **Final Year Project (FYP)**:
**"AI and IoT Based Smart Recycling and Incentive System"**

- **Purpose:** Developed for academic presentation, faculty review, and international environmental technology showcases.
- **Vision:** To bridge computer vision, IoT edge hardware, and civic gamification for smarter, cleaner circular cities.`,
  },
  {
    id: "roman-urdu-guide",
    keywords: [
      "kya haal", "salam", "urdu", "roman urdu", "kaise ho", "kya kar sakta hai", 
      "madad", "help", "batao", "samjhao", "sunao", "kis tarah"
    ],
    response: `### Salam! RecycleAI Assistant Hazir Hai 🌿

Main is **Smart Recycling & Incentive System** project ka intelligent assistant hoon. 

**Main aapki ye queries resolve kar sakta hoon:**
- **Project ka maqsad kya hai?** (Smart bin waste ko classify aur monitor karta hai).
- **AI kaise waste pehchanta hai?** (Camera aur YOLO computer vision ke zariye Plastic, Metal, Paper alag karta hai).
- **Sensors kaunse lagay gaye hain?** (Ultrasonic bin level ke liye aur Load Cell weight naapne ke liye, ESP32 ke sath).
- **Reward points kaise milte hain?** (Sahi recycle karne par users ko EcoPoints milte hain jo Recycle Studio me dekhe ja sakte hain).

Aap Roman Urdu ya English me koi bhi sawal pooch sakte hain!`,
  },
];

/**
 * Intelligent query solver that scores intents and formats answers
 */
export function resolveProjectQuery(input: string): string {
  const query = input.trim().toLowerCase();

  if (!query) {
    return "Please ask a question regarding the Smart Recycling and Incentive System, its AI model, IoT sensors, or reward protocol.";
  }

  // Check greetings
  if (/^(hi|hello|hey|salam|assalam|aoa|greetings)$/i.test(query)) {
    return `### Hello! Welcome to Smart Recycle Assistant 👋

I'm your project guide for the **AI and IoT Based Smart Recycling and Incentive System**. 

How can I help you today? You can ask me about:
- **How the AI camera classifies waste**
- **What sensors are inside the smart bin**
- **How users earn and redeem reward points**
- **The Recycle Studio dashboard features**
- **Hardware architecture (ESP32, Ultrasonic, Load Cell)**`;
  }

  // Tokenize user input
  const words = query.split(/\s+/).map((w) => w.replace(/[^a-z0-9]/g, "")).filter(Boolean);

  let bestMatch: KnowledgeTopic | null = null;
  let highestScore = 0;

  for (const topic of PROJECT_KNOWLEDGE) {
    let score = 0;

    for (const keyword of topic.keywords) {
      if (query.includes(keyword)) {
        score += keyword.includes(" ") ? 4 : 2;
      }
      for (const word of words) {
        if (word.length > 2 && keyword.includes(word)) {
          score += 1;
        }
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = topic;
    }
  }

  // If a confident match is found
  if (bestMatch && highestScore >= 2) {
    return bestMatch.response;
  }

  // Generic contextual project fallback
  return `### Smart Recycling Assistant

Thank you for your question regarding **"${input}"**.

Here is how our project addresses waste management:
- **Optical AI:** Identifies whether deposited items are plastic, metal, paper, or non-recyclables.
- **Smart Bin Telemetry:** Continuous ultrasonic fill-level tracking + load-cell mass verification with an ESP32 microcontroller.
- **Reward Engine:** Awards calculated EcoReward points for verified clean deposits.
- **Recycle Studio:** Lets users check point balances and gives municipalities route-optimization analytics.

*Try asking: "How does the AI classify items?", "What sensors are used?", "How do reward points work?", or "Ye project kis barey me hai?"*`;
}

