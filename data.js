// ============================================================================
// CYBERSECURITY STUDENT PORTFOLIO DATA
// Rohan Kolte · Pune, India
// Specializations: AI Security · Cloud Security · Cyber Threat Intelligence
// Edit this file to customize all content on your portfolio.
// ============================================================================

window.PORTFOLIO_DATA = {
  meta: {
    handle: "r0n-afk",
    host: "pune-lab-node",
    clearance: "AI-SEC · CLOUD · CTI"
  },

  profile: {
    name: "Rohan Kolte",
    alias: "r0n",
    title: "AI Agent Security, Cloud Security & Threat Intelligence",
    bio: "I'm a Cybersecurity student driven by a genuine interest in AI Security and Cloud Security. I research new ways to secure LLM models and cloud infrastructure, then build them into working tools - and I document what I learn about OSINT and Threat Intelligence along the way.",
    location: "Pune, Maharashtra, India",
    email: "rohankolte135@gmail.com",
    availability: "Open to Security Internships · Remote (India)",
    links: [
      { label: "GitHub", url: "https://github.com/r0n-afk", handle: "github.com/r0n-afk", icon: "github" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/rohan-kolte0/", handle: "in/rohan-kolte0", icon: "linkedin" },
      { label: "Medium", url: "https://medium.com/@Rohan.Kolte", handle: "@Rohan.Kolte", icon: "medium" }
    ]
  },

  metrics: [
    { label: "Certifications", value: "6", detail: "Google · IBM · LinkedIn" },
    { label: "Security Projects", value: "3", detail: "AI · Cloud · Home Lab" },
    { label: "Tests in CI", value: "55", detail: "0 Regressions" },
    { label: "Injection Routes", value: "6/6", detail: "Blocked by Design" }
  ],

  experience: [
    {
      role: "B.Sc. Cybersecurity",
      company: "Indira College of Commerce and Science, Pune",
      period: "JUN 2024 — PRESENT",
      location: "Pune, Maharashtra",
      highlights: [
        "Undergraduate cybersecurity degree, expected 2027.",
        "Hands-on focus across AI agent security, cloud security, OSINT and cyber threat intelligence."
      ]
    }
  ],

  advisories: [
    {
      id: "AI-AGENT-06",
      severity: "MITIGATED",
      cvss: "6/6",
      target: "AI Sales Agent",
      summary: "Prompt-injection red-team across 6 attack routes with real tool access; all blocked by design with Meta's Rule of Two and human-approval gates, while 5/5 sales jobs still passed"
    }
  ],

  projects: [
    {
      name: "AI Agent Security Fix",
      tag: "AI SECURITY // RED-TEAM",
      status: "HARDENED",
      description: "Prompt-injection red-teaming and secure-by-design hardening of an AI sales agent. Applied Meta's Rule of Two to what the agent may read, do autonomously, or only with human approval: all 6 attack routes blocked while 5/5 sales jobs still passed.",
      stack: ["Prompt Injection", "Rule of Two", "Human Approval", "Agent Tool Use"],
      repo: "https://github.com/r0n-afk/AI-Agent-Security-Fix"
    },
    {
      name: "AWS Cloud Security Audit",
      tag: "CLOUD SECURITY // PYTHON",
      status: "CI",
      description: "Flask + boto3 platform orchestrating Prowler and ScoutSuite to detect IAM, S3, EC2, RDS and VPC misconfigurations in a severity-ranked dashboard with STS-verified account history, cutting manual audit time by ~80%. Kept 0 secrets in the app (all isolated to ~/.aws), with JWT auth, API rate limiting, 55 tests, GitHub Actions CI on Ubuntu and Windows (Python 3.10–3.14), pip-audit SCA and zero regressions. GenAI layer on any OpenAI-compatible endpoint (OpenAI API or local Ollama) for assessment summaries, per-finding remediation, triage and natural-language Q&A.",
      stack: ["Flask", "boto3", "Prowler", "ScoutSuite", "GenAI", "GitHub Actions"],
      repo: "https://github.com/r0n-afk/aws-cloud-security-audit-tool"
    },
    {
      name: "Linux Home Lab",
      tag: "THREAT INTEL // OSINT",
      status: "ACTIVE",
      description: "Isolated virtualised hacking lab on VMware with Kali Linux and deliberately vulnerable targets, practising the full attack chain from reconnaissance through exploitation and post-exploitation. Profiles targets from public data with Recon-ng, theHarvester, Maltego and Shodan, then prioritises findings with CVSS and documents remediation.",
      stack: ["VMware", "Kali Linux", "OSINT", "CVSS", "Metasploit", "Wireshark"],
      repo: ""
    }
  ],

  skills: [
    {
      category: "AI SECURITY",
      items: ["Prompt-injection red-teaming", "Agent tool-use safety", "Rule of Two", "Human-approval gates", "LLM security testing", "Prompt Injection Testing", "Burp Suite", "Python"]
    },
    {
      category: "CLOUD SECURITY",
      items: ["AWS (IAM, S3, EC2, RDS, VPC, STS)", "Prowler", "ScoutSuite", "Docker", "CIS · ISO 27001 · SOC 2", "Linux (Ubuntu, Debian)", "Windows", "VMware vSphere", "VirtualBox", "TCP/IP · DNS · NAT · VPN", "VLANs · Inter-VLAN routing", "Subnetting (CIDR) · ACLs · DHCP", "Topology design", "Bash", "Git & GitHub", "SQL (MySQL, PostgreSQL)"]
    },
    {
      category: "THREAT INTELLIGENCE",
      items: ["OSINT (Recon-ng, theHarvester, Maltego, Shodan)", "CVSS triage", "Vulnerability scanning & assessment", "Nmap", "Wireshark", "Packet analysis (Splunk)", "Metasploit", "Kali Linux", "Runbooks", "Technical writing"]
    }
  ],

  certifications: [
    { code: "AI-SEC", name: "AI Agent Security & Prompt Injection", issuer: "IBM ProoV", year: "Dec 2026" },
    { code: "GOOGLE-SEC", name: "Google Cybersecurity Professional Certificate", issuer: "Google", year: "May 2026" },
    { code: "OSINT", name: "Introduction to OSINT", issuer: "Security Blue Team", year: "Nov 2025" },
    { code: "GOOGLE-PROMPT", name: "Google Prompting Essentials", issuer: "Google", year: "Sep 2025" },
    { code: "LINKEDIN-CTI", name: "The Cybersecurity Threat Landscape", issuer: "LinkedIn Learning", year: "Aug 2025" },
    { code: "IBM-CYBER", name: "Cybersecurity Fundamentals", issuer: "IBM Skill Build", year: "Jun 2025" }
  ],

  writeups: [
    {
      date: "2026-12-20",
      title: "AI Agent Security: How to Secure LLM Agents From Prompt Injection",
      readTime: "5 min read",
      tags: ["AI Agent", "LLM", "Prompt Injection", "Risk Assessment"],
      url: "https://medium.com/@Rohan.Kolte/ai-agent-security-how-to-secure-llm-agents-from-prompt-injection-f8287bdaa6ad",
      excerpt: "I spent a few hours red-teaming an AI sales assistant. The attack that worked wasn't clever wording. It was a permission that existed."
    },
    {
      date: "2026-12-17",
      title: "AI-Assisted Local AWS Security Audit Console: Built with Prowler, ScoutSuite, and Boto3",
      readTime: "6 min read",
      tags: ["Cloud Security", "AWS", "LLM"],
      url: "https://medium.com/@Rohan.Kolte/ai-assisted-local-aws-security-audit-console-built-with-prowler-scoutsuite-and-boto3-952f9e0c3b0c",
      excerpt: "Architecture notes from aws-cloud-security-audit-tool: cross-engine deduplication, isolated subprocess scanning, and strict localhost boundaries."
    },
    {
      date: "2026-04-09",
      title: "My First OSINT Capstone: Unmasking \u201csp1ritfyre\u201d from One Twitter Clue",
      readTime: "4 min read",
      tags: ["OSINT", "Cybersecurity", "Security Blue Team"],
      url: "https://medium.com/@Rohan.Kolte/my-first-osint-capstone-unmasking-sp1ritfyre-from-one-twitter-clue-5701b76a2cec",
      excerpt: "I completed the \u201cIntroduction to OSINT\u201d course offered by Security Blue Team. As a capstone challenge, we applied the concepts to a single Twitter clue."
    }
  ]
};
