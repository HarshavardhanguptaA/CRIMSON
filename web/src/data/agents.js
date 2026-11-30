const directory = [
  { id: 'codefence', name: 'CodeFence', domain: 'Solidity smart contract analysis', scope: 'Review Solidity contracts for security issues and inspect proposed fixes.', mark: 'code' },
  { id: 'codeguard', name: 'CodeGuard', domain: 'Source code security', scope: 'Identify risky patterns in application source code.', mark: 'brackets' },
  { id: 'websentinel', name: 'WebSentinel', domain: 'Web application security', scope: 'Review authorised web applications and their configurations.', mark: 'web' },
  { id: 'phishguard', name: 'PhishGuard', domain: 'Phishing detection', scope: 'Inspect suspicious messages, links and sender signals.', mark: 'mail' },
  { id: 'netwatch', name: 'NetWatch', domain: 'Network security', scope: 'Review network logs and traffic indicators.', mark: 'pulse' },
  { id: 'secretshield', name: 'SecretShield', domain: 'Credential detection', scope: 'Identify exposed credentials in source files.', mark: 'lock' },
  { id: 'dependencyguard', name: 'DependencyGuard', domain: 'Dependency security', scope: 'Compare dependency versions with published security advisories.', mark: 'layers' },
  { id: 'threatlens', name: 'ThreatLens', domain: 'Threat intelligence', scope: 'Add threat context to security findings.', mark: 'target' },
];

export const agentGroups = [
  ['code', 'Code and contracts'], ['web', 'Web and network'],
  ['identity', 'Identity and messages'], ['supply', 'Supply chain and intelligence'],
];

const details = [
  ['code', 'Solidity contract source', 'Affected lines, severity, explanation and proposed change'],
  ['code', 'Application source code', 'Risky patterns with file and line'],
  ['web', 'An authorised web app and its configuration', 'Application and configuration issues'],
  ['identity', 'A suspicious message, link and sender details', 'Signals that suggest phishing'],
  ['web', 'Network logs and traffic indicators', 'Activity worth investigating'],
  ['identity', 'Source files', 'Exposed credentials and their location'],
  ['supply', 'Manifests and lockfiles', 'Versions that match published advisories'],
  ['supply', 'Indicators from findings', 'Threat context'],
];

export const agents = directory.map((agent, index) => {
  const [group, input, report] = details[index];
  return { ...agent, group, input, report };
});

export const agentIllustrations = {
  codefence: 'M60 12 101 26v27q0 24-41 39Q19 77 19 53V26l41-14ZM24 66H10V42h9m82 0h9v24H96M47 39 34 52l13 13m26-26 13 13-13 13m-9-30-8 34',
  codeguard: 'M43 16H24v68h19m34-68h19v68H77M36 34h10m8 0h28M37 50h34m8 0h5M36 66h13m7 0h22M16 38v24m88-24v24',
  websentinel: 'M11 24h98v57H11zM11 37h98M20 31h3m4 0h3m4 0h3m39 13 19 11v13l-19 9-17-9V55l17-11Zm-52 8h22m-22 9h14m-14 9h20',
  phishguard: 'M23 33h74v50H23zM23 34l37 26 37-26m-74 49 25-29m49 29L72 54M30 23h60m-51-9h42M18 40H9m9 9H4m14 9h-6',
  netwatch: 'M60 9a41 41 0 1 0 0 82 41 41 0 0 0 0-82Zm0 12a29 29 0 1 0 0 58 29 29 0 0 0 0-58Zm0-16v90M15 50h90M26 68l15-22 11 13 15-24 14 18 15-15',
  secretshield: 'M37 44V30a23 23 0 0 1 46 0v14m-48 0h50v40H35zM60 55a6 6 0 0 0-2 12v7h4v-7a6 6 0 0 0-2-12ZM26 56H13v19h12m69-19h13v19H95',
  dependencyguard: 'm60 12 49 22-49 22-49-22 49-22Zm-49 36 49 22 49-22M11 63l49 22 49-22M60 12v23m-23 11 23-11 24 11M11 34v29m98-29v29',
  threatlens: 'M40 12H18v24m62-24h22v24M18 65v23h22m62-23v23H80M32 50a28 28 0 1 0 56 0 28 28 0 0 0-56 0Zm13 0a15 15 0 1 0 30 0 15 15 0 0 0-30 0Zm15-37v74M22 50h76',
};

