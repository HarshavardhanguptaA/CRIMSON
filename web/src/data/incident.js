export const incidentSteps = [
  ['phishguard', 'A look-alike sign-in link arrives', 'Message link: accounts.example.com.…example.net/reset', 'PhishGuard would examine the owning domain and the sender.'],
  ['secretshield', 'A token sits in a committed file', '.env   PAYMENTS_API_KEY=EXAMPLE-NOT-A-REAL-KEY', 'SecretShield would examine the committed file for exposed credentials.'],
  ['codeguard', 'Input reaches a database query', 'Request parameter → query text (without a bound value)', 'CodeGuard would examine how user input reaches the query.'],
  ['websentinel', 'The deployed app is too permissive', 'Cross-origin policy on an admin route needs review', 'WebSentinel would examine the route and its configuration.'],
  ['dependencyguard', 'A locked package needs checking', 'example-parser 1.2.0   (placeholder package)', 'DependencyGuard would compare the locked version with published advisories.'],
  ['codefence', 'A payout contract ignores a result', 'Payout call → returned success flag goes unchecked', 'CodeFence would examine how the contract handles a failed call.'],
  ['netwatch', 'Traffic goes somewhere unfamiliar', 'app-01 → 203.0.113.7:443   repeated', 'NetWatch would examine whether the network activity merits investigation.'],
  ['threatlens', 'Indicators need context', 'example.net   /   203.0.113.7', 'ThreatLens would correlate the example domain and address in context.'],
];
