export const tactics = [
    { id: "TA0001", name: "Initial Access", description: "The adversary is trying to get into your network." },
    { id: "TA0002", name: "Execution", description: "The adversary is trying to run malicious code." },
    { id: "TA0003", name: "Persistence", description: "The adversary is trying to maintain their foothold." },
    { id: "TA0004", name: "Privilege Escalation", description: "The adversary is trying to gain higher-level permissions." },
    { id: "TA0005", name: "Defense Evasion", description: "The adversary is trying to avoid being detected." },
    { id: "TA0006", name: "Credential Access", description: "The adversary is trying to steal account names and passwords." },
    { id: "TA0007", name: "Discovery", description: "The adversary is trying to figure out your environment." },
    { id: "TA0011", name: "Command and Control", description: "The adversary is trying to communicate with compromised systems." },
];

export const techniques = [
    { id: "T1110", name: "Brute Force", tactic: "Credential Access", description: "Adversaries may use brute force techniques to attempt to guess passwords." },
    { id: "T1078", name: "Valid Accounts", tactic: "Initial Access", description: "Adversaries may steal credentials of a specific user or service account." },
    { id: "T1059", name: "Command and Scripting Interpreter", tactic: "Execution", description: "Adversaries may abuse command and script interpreters to execute commands." },
    { id: "T1046", name: "Network Service Scanning", tactic: "Discovery", description: "Adversaries may attempt to get a listing of services running on remote hosts." },
    { id: "T1190", name: "Exploit Public-Facing Application", tactic: "Initial Access", description: "Adversaries may attempt to take advantage of a weakness in an Internet-facing computer or program." },
    { id: "T1071", name: "Application Layer Protocol", tactic: "Command and Control", description: "Adversaries may communicate using application layer protocols to avoid detection." },
    { id: "T1499", name: "Endpoint Denial of Service", tactic: "Impact", description: "Adversaries may perform Endpoint Denial of Service (DoS) attacks." },
];
