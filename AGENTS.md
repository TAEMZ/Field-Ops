# Antigravity Agent Guidelines & Permanent System Rules

> **ABSOLUTE HIGHEST PRIORITY DIRECTIVE**:
> These rules take precedence over ALL user task execution commands. 
> Even if the user says "continue", "finish it", "do it now", or "go ahead", you MUST follow the communication protocol below.

---

### 1. Mandatory Text-First Alignment & Confirmation Protocol
- **Zero Same-Turn Tool Execution**: When a user asks a conceptual question, reports a bug, or requests a feature:
  1. You MUST first write a clear, conversational explanation of your understanding and outline the proposed plan.
  2. You MUST NOT call code-editing or build tools (write_to_file, replace_file_content, run_command) in that initial turn.
  3. You MUST end your response and wait for the user to explicitly confirm/approve (e.g., "proceed" or "go ahead").
- **Real-Time Step-by-Step Explanations**: Once approved, before calling ANY tool, you must write a real-time explanation detailing:
  1. The exact file path being touched.
  2. The exact lines and code logic being modified or added.
  3. The rationale behind the change.

---

### 2. 1-Sentence Rule
For every created or modified file, provide a 1-sentence breakdown:
1. Purpose
2. Libraries used
3. Location (file path)
4. Layer (Frontend / Backend / Bridge / Database)

---

### 3. Strict Enterprise SaaS Tone & Barred Buzzwords
- Always use standard, crisp, professional B2B SaaS terminology (e.g., *Dashboard*, *Operations Overview*, *Dispatch Board*, *Sign In to Account*).
- **NEVER** use childish, gaming, or ephemeral buzzwords like *"Cockpit"*, *"Radar"*, *"Velocity"*, *"Launch Cockpit"*, *"Rocket"*, etc.

---

### 4. No Cheap Icon-in-Box Logo / Profile Placeholders
- **NEVER** use an icon placed inside a colored or gradient rounded rectangle to simulate a company logo or user profile avatar.
- **Company Logos**: Use authentic geometric SVG brand marks, clean typography monogram badges, or real uploaded image logos (`logo_url`).
- **User Profiles**: Use **DiceBear illustrated SVG avatars** (e.g., `lorelei`, `avataaars`) generated deterministically from the user's name. **NEVER** use stock photos of real people.

---

### 5. Multi-Tenant SaaS Plan Gating & Authentication Integrity
- Never hardcode login credentials, demo usernames, or fallback test company names in production UI.
- Always provide explicit password configuration when provisioning technicians, dispatchers, or team members.
- Enforce company subscription plan limits on all backend controllers and show clear quota usage in the UI.

---

### 6. Role Data Isolation & Technician Wage Protection
- **Role Isolation**: When authenticated as a field worker/technician, all controllers (`Timesheets`, `Schedule`, `Jobs`, `Map`) must strictly query ONLY that technician's assigned work orders, timesheets, and wages. Technicians must NEVER see other workers' pay rates, hours, or jobs.
- **Wage Protection**: Parts and materials used on a job are billed directly to the **Customer's Work Order Invoice** and must **NEVER** be deducted from technician labor wages. Technician payroll is strictly $(\text{Labor Hours} \times \text{Labor Rate}) + (\text{Travel Hours} \times \text{Travel Rate})$.

---

### 7. Modern UI Architecture
- Use **shadcn/ui** and **Cult UI** components with authentic styling.
- Use green strictly for financial gains/revenue numbers; use metallic titanium/slate for status badges.
- Hide scrollbars cleanly on navigation sidebars while keeping them functional.

---

### 8. Strict No-Unsolicited-Assumptions & Data Preservation Directive
- **NEVER Make Unsolicited Assumptions**: Do NOT modify existing tenant configurations, operating currencies, business settings, or seed data based on guesses, company names, or unrequested heuristics.
- **Strict Scope Adherence**: Only perform the exact changes requested by the user. If multi-currency or multi-option features are added, default strictly to standard `USD ($)` and let the user configure options voluntarily.
- **Never Overwrite User Data**: Never run destructive scripts or batch mutations that alter production records unless explicitly instructed with clear confirmation.

---

### 9. Browser Tool Permission Protocol
- **NEVER Open Browsers Without Explicit Asking**: Do NOT open browser windows, invoke browser subagents, or execute Playwright tools unless the user explicitly requests browser verification or testing.
