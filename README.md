# 🐘 Gaja — Classical AI Companion

# 🌿 About Gaja

Gaja is a rule-based AI companion developed as part of my 26 Chatbots AI Learning Challenge.

Unlike modern AI systems that rely on external APIs or large language models, Gaja performs reasoning using explicitly defined knowledge, rules, fuzzy logic, and inference mechanisms.

The project progressively explores classical AI concepts from basic rule matching to advanced goal-driven reasoning.

# 🧠 AI Concepts Implemented

Level 6 — Fuzzy & Multi-Signal Reasoning
Rule-Based AI
Pattern Matching
Intent Detection
AND / OR / NOT Logic
Knowledge Representation
Inference
Fuzzy Logic
Membership Values
Multi-Signal Reasoning

Level 7 — Forward Chaining
Forward Chaining
Variable Binding
Derived Facts
Inference Rules
Multi-Step Reasoning
Inference Trace

Level 8 — Backward Chaining
Backward Chaining
Goal-Driven Reasoning
Unification
Variable Binding
Recursive Proof Search
Hypothesis Testing
Proof Trace

Levels 9–10

The later levels extend Gaja's reasoning capabilities toward more advanced classical-AI concepts and combine the reasoning components into a more complete inference system.

# ⚙️ How Gaja Works

Gaja follows a reasoning pipeline rather than generating responses freely:

User Input
    ↓
Text Preprocessing
    ↓
Intent & Topic Detection
    ↓
Knowledge Base Search
    ↓
Fuzzy / Multi-Signal Reasoning
    ↓
Forward Chaining
    ↓
Backward Chaining
    ↓
Rule Evaluation
    ↓
Explainable Response

The reasoning panel allows the user to see information such as:

Intent
Rule
Match / Reasoning

This makes Gaja's decision process more transparent.

# 🔗 Example of Forward Chaining

Suppose the knowledge base contains:

Deep Learning
      ↓
is_subfield_of
      ↓
Machine Learning

Machine Learning
      ↓
is_branch_of
      ↓
Artificial Intelligence

Gaja can derive:

Deep Learning
      ↓
is_related_to
      ↓
Artificial Intelligence

The system records the reasoning process through an inference trace.

# 🔄 Example of Backward Chaining

For a question such as:

"Is Deep Learning related to Artificial Intelligence?"

Gaja starts with the goal:

Goal:
Deep Learning → related to → Artificial Intelligence

It then works backward:

Can a rule prove this?
        ↓
BC-R01
        ↓
Deep Learning → subfield of → Machine Learning
        ↓
Machine Learning → branch of → Artificial Intelligence
        ↓
Goal Proven ✓

This demonstrates goal-driven reasoning.

# 🌫️ Fuzzy Reasoning

Gaja also handles uncertainty using simple fuzzy membership values.

For example:

"I am slightly confused"
        ↓
Confusion = 0.25
        ↓
Low
"I am very confused"
        ↓
Confusion = 0.75
        ↓
High
"I am extremely confused"
        ↓
Confusion = 1.00
        ↓
Extreme

This allows Gaja to respond differently depending on the detected degree of confusion.

# 🛠️ Technologies
HTML5 — Interface structure
CSS3 — User interface and styling
JavaScript — AI reasoning engine and interaction
Git & GitHub — Version control and deployment
GitHub Pages — Web deployment
No external AI services

Gaja currently uses:

❌ No API
❌ No Flask
❌ No external libraries
❌ No external AI model

Everything is implemented using vanilla JavaScript.
# 
📁 Project Structure
gaja-classical-ai/
│
├── gaja.html
├── gaja.css
├── gaja.js
│
├── login.html
├── login.css
├── login.js
│
└── README.md

The login files are included if the authentication interface is enabled in the current version.

# 💬 Example Questions

Try asking Gaja:

Hello
Who are you?
How do you work?
What is Rule-Based AI?
What is Machine Learning?
What are the branches of AI?
I am very confused, what is machine learning?
Is Machine Learning related to Artificial Intelligence?
Is Deep Learning related to Artificial Intelligence?

These demonstrate different reasoning paths within the system.

# 🎯 Project Goals

Gaja was created to understand classical AI by building the reasoning mechanisms rather than simply consuming an AI API.

The project focuses on:

Understanding symbolic reasoning
Representing knowledge as facts
Building inference rules
Exploring uncertainty with fuzzy logic
Understanding forward and backward reasoning
Making AI decisions explainable
Progressively increasing AI complexity
🚀 Running Locally

No installation or dependencies are required.

Clone the repository: https://github.com/Rakshitha-k2626/Gaja_Chatbot
Open the project in VS Code.
Open:
gaja.html
Run it in a browser.

For the best development experience, you can use the Live Server extension in VS Code.

# 🌐 Deployment

Gaja can be deployed as a static website using GitHub Pages because the application runs entirely in the browser.

HTML
CSS
JavaScript
     ↓
GitHub
     ↓
GitHub Pages
     ↓
Live Web Application

# 📚 Learning Journey

Gaja is Chatbot AI learning challenge.

The goal of this challenge is to progressively build different AI systems while learning the concepts behind them rather than treating AI as a black box.
   
   Gaja
     ↓
Classical AI
     ↓
Rules
     ↓
Fuzzy Logic
     ↓
Forward Chaining
     ↓
Backward Chaining
     ↓
Explainable Reasoning

# ⭐ Future Improvements

Possible future extensions include:

More knowledge-base facts
More inference rules
Improved natural-language understanding
More fuzzy variables
Additional reasoning strategies
Persistent user sessions
Expanded explanation/proof visualization
More classical AI algorithms

# 🐘 Gaja's Philosophy

# "I don't predict. I don't generate. I reason using rules."
**
👩‍💻 Author

Rakshitha K.

Computer Science and Design Engineering Student

This project is part of my ongoing journey to explore Artificial Intelligence, classical reasoning, and practical AI development.
**
