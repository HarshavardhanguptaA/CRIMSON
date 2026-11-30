export const fieldDomains = [
  { value: 'codefence', label: 'Contracts' },
  { value: 'codeguard', label: 'Source code' },
  { value: 'secretshield', label: 'Secrets' },
  { value: 'phishguard', label: 'Phishing' },
];

export const otherLessons = {
  codeguard: {
    title: 'SQL injection', file: 'users.js', severity: 'High',
    before: ['// Risk: request input is concatenated into query text.', '// The database receives SQL and input as one string.'],
    after: ['const sql = "SELECT id, name FROM users WHERE id = $1";', 'const result = await db.query(sql, [req.params.id]);'],
    beforeMarks: [0], afterMarks: [0, 1],
    explanation: 'Request input joined into query text can change what the query does.',
    remediation: 'Pass the value as a bound parameter. Also check that the caller may read the requested record.',
  },
  secretshield: {
    title: 'Hard-coded credential', file: 'payments.js', severity: 'High',
    before: ['const client = new PaymentsClient({', '  apiKey: "EXAMPLE-KEY-NOT-REAL",', '});'],
    after: ['const apiKey = process.env.PAYMENTS_API_KEY;', 'if (!apiKey) throw new Error("PAYMENTS_API_KEY is not set");', 'const client = new PaymentsClient({ apiKey });'],
    beforeMarks: [1], afterMarks: [0, 1, 2],
    explanation: 'A credential in source reaches every clone and stays in version history.',
    remediation: 'Revoke and replace the exposed key. Load the replacement from the server environment or a secrets manager.',
  },
  phishguard: {
    title: 'Look-alike link', file: 'Message excerpt',
    labels: ['Look-alike', 'Expected form'],
    before: ['https://accounts.example.com.sign-in.example.net/reset'],
    after: ['https://accounts.example.com/reset'],
    beforeMarks: [0], afterMarks: [0],
    emphasis: ['example.net', 'example.com'],
    explanation: 'Read the hostname from the right. In the look-alike example, accounts.example.com is only a set of labels under example.net.',
    remediation: 'Check the owning domain, open the service from a saved bookmark, and report the message.',
  },
};
