// ===== Mock data generators =====
const now = new Date();
const d = (offset) => new Date(now.getTime() + offset * 86400000).toISOString();

// ===== CA Info =====
export const CA_INFO = {
  commonName: 'PKI Root CA',
  organization: 'SecureCorp Inc.',
  country: 'CN',
  serialNumber: 'CA-2024-001',
  algorithm: 'RSA-4096 / SHA-384',
  validFrom: '2024-01-01T00:00:00Z',
  validTo: '2034-12-31T23:59:59Z',
  fingerprint: 'E6:3A:91:7C:4F:2B:8D:05:62:F9:11:37:AA:4C:83:DE',
  crlEndpoint: 'https://ca.securecorp.cn/crl',
  ocspEndpoint: 'https://ca.securecorp.cn/ocsp',
  status: 'active',
};

// ===== Certificates =====
export const CERTIFICATES = [
  {
    id: 'CERT-001',
    subject: 'api.securecorp.cn',
    type: 'server',
    algorithm: 'RSA-2048',
    serialNumber: '0A:1B:2C:3D:4E:5F:60',
    issuedAt: d(-30),
    expiresAt: d(335),
    status: 'active',
    revokeReason: null,
    san: ['api.securecorp.cn', '*.api.securecorp.cn'],
    issuer: CA_INFO.commonName,
    keyUsage: 'Digital Signature, Key Encipherment',
    extendedKeyUsage: 'TLS Web Server Authentication',
    fingerprint: 'A7:22:FD:39:BE:14:55:C8:90:1E:6D:77:3F:02:AB:CC',
  },
  {
    id: 'CERT-002',
    subject: 'vpn.securecorp.cn',
    type: 'server',
    algorithm: 'ECDSA-P256',
    serialNumber: '1B:2C:3D:4E:5F:60:71',
    issuedAt: d(-60),
    expiresAt: d(305),
    status: 'active',
    revokeReason: null,
    san: ['vpn.securecorp.cn'],
    issuer: CA_INFO.commonName,
    keyUsage: 'Digital Signature',
    extendedKeyUsage: 'TLS Web Server Authentication',
    fingerprint: 'B8:33:0E:4A:CF:25:66:D9:01:2F:7E:88:40:13:BC:DD',
  },
  {
    id: 'CERT-003',
    subject: 'admin@securecorp.cn',
    type: 'client',
    algorithm: 'RSA-2048',
    serialNumber: '2C:3D:4E:5F:60:71:82',
    issuedAt: d(-15),
    expiresAt: d(350),
    status: 'active',
    revokeReason: null,
    san: ['admin@securecorp.cn'],
    issuer: CA_INFO.commonName,
    keyUsage: 'Digital Signature, Key Encipherment',
    extendedKeyUsage: 'TLS Web Client Authentication, Email Protection',
    fingerprint: 'C9:44:1F:5B:D0:36:77:EA:12:30:8F:99:51:24:CD:EE',
  },
  {
    id: 'CERT-004',
    subject: 'legacy.internal.cn',
    type: 'server',
    algorithm: 'RSA-2048',
    serialNumber: '3D:4E:5F:60:71:82:93',
    issuedAt: d(-200),
    expiresAt: d(-1),
    status: 'expired',
    revokeReason: null,
    san: ['legacy.internal.cn'],
    issuer: CA_INFO.commonName,
    keyUsage: 'Digital Signature, Key Encipherment',
    extendedKeyUsage: 'TLS Web Server Authentication',
    fingerprint: 'D0:55:20:6C:E1:47:88:FB:23:41:90:AA:62:35:DE:FF',
  },
  {
    id: 'CERT-005',
    subject: 'compromised.dev.cn',
    type: 'server',
    algorithm: 'RSA-2048',
    serialNumber: '4E:5F:60:71:82:93:A4',
    issuedAt: d(-90),
    expiresAt: d(275),
    status: 'revoked',
    revokeReason: '密钥泄露',
    san: ['compromised.dev.cn'],
    issuer: CA_INFO.commonName,
    keyUsage: 'Digital Signature, Key Encipherment',
    extendedKeyUsage: 'TLS Web Server Authentication',
    fingerprint: 'E1:66:31:7D:F2:58:99:0C:34:52:A1:BB:73:46:EF:00',
  },
  {
    id: 'CERT-006',
    subject: 'code-signing@securecorp.cn',
    type: 'code',
    algorithm: 'RSA-4096',
    serialNumber: '5F:60:71:82:93:A4:B5',
    issuedAt: d(-45),
    expiresAt: d(320),
    status: 'active',
    revokeReason: null,
    san: ['code-signing@securecorp.cn'],
    issuer: CA_INFO.commonName,
    keyUsage: 'Digital Signature',
    extendedKeyUsage: 'Code Signing',
    fingerprint: 'F2:77:42:8E:03:69:AA:1D:45:63:B2:CC:84:57:EF:11',
  },
  {
    id: 'CERT-007',
    subject: 'monitoring.securecorp.cn',
    type: 'server',
    algorithm: 'ECDSA-P384',
    serialNumber: '60:71:82:93:A4:B5:C6',
    issuedAt: d(-10),
    expiresAt: d(355),
    status: 'pending',
    revokeReason: null,
    san: ['monitoring.securecorp.cn'],
    issuer: CA_INFO.commonName,
    keyUsage: 'Digital Signature',
    extendedKeyUsage: 'TLS Web Server Authentication',
    fingerprint: '03:88:53:9F:14:7A:BB:2E:56:74:C3:DD:95:68:EF:22',
  },
];

// ===== Audit Log =====
export const AUDIT_LOGS = [
  { id: 'LOG-001', timestamp: d(-0.02), user: 'admin', action: '证书签发', target: 'CERT-007', detail: '为 monitoring.securecorp.cn 签发 ECDSA-P384 服务器证书', level: 'info' },
  { id: 'LOG-002', timestamp: d(-0.05), user: 'admin', action: '证书验证', target: 'CERT-001', detail: '证书验证通过: api.securecorp.cn', level: 'info' },
  { id: 'LOG-003', timestamp: d(-0.1), user: 'system', action: '自动续签', target: 'CERT-002', detail: 'vpn.securecorp.cn 证书已自动续签', level: 'info' },
  { id: 'LOG-004', timestamp: d(-0.3), user: 'admin', action: '证书吊销', target: 'CERT-005', detail: '吊销 compromised.dev.cn: 密钥泄露', level: 'warning' },
  { id: 'LOG-005', timestamp: d(-0.5), user: 'operator', action: 'CSR 提交', target: 'CSR-2024-089', detail: '用户 operator 提交了新的 CSR 请求', level: 'info' },
  { id: 'LOG-006', timestamp: d(-0.8), user: 'system', action: 'CRL 更新', target: 'CA-2024-001', detail: '证书吊销列表已更新，当前包含 1 条记录', level: 'info' },
  { id: 'LOG-007', timestamp: d(-1.2), user: 'auditor', action: '审计查询', target: 'CERT-001', detail: '审计员查询了 api.securecorp.cn 证书历史', level: 'info' },
  { id: 'LOG-008', timestamp: d(-1.5), user: 'admin', action: '拒绝请求', target: 'CSR-2024-085', detail: '拒绝了不合规的 CSR 请求: SAN 验证失败', level: 'warning' },
  { id: 'LOG-009', timestamp: d(-2), user: 'system', action: 'OCSP 响应', target: 'CERT-001', detail: 'OCSP 查询: CERT-001 状态为 good', level: 'info' },
  { id: 'LOG-010', timestamp: d(-2.5), user: 'operator', action: '配置更改', target: 'CA-2024-001', detail: '更新 CRL 发布周期: 每日 → 每12小时', level: 'info' },
  { id: 'LOG-011', timestamp: d(-3), user: 'admin', action: '证书续签', target: 'CERT-006', detail: 'code-signing 证书手动续签', level: 'info' },
  { id: 'LOG-012', timestamp: d(-4), user: 'system', action: '安全告警', target: 'CERT-005', detail: '检测到证书私钥可能泄露，自动进入吊销流程', level: 'error' },
];

// ===== Stats =====
export const DASHBOARD_STATS = {
  totalCerts: CERTIFICATES.length,
  activeCerts: CERTIFICATES.filter((c) => c.status === 'active').length,
  expiredCerts: CERTIFICATES.filter((c) => c.status === 'expired').length,
  revokedCerts: CERTIFICATES.filter((c) => c.status === 'revoked').length,
  pendingCerts: CERTIFICATES.filter((c) => c.status === 'pending').length,
  verificationCount: 1847,
  todayIssued: 2,
  crlSize: 1,
  ocspQueries: 3421,
};

// ===== Monthly issuance trend =====
export const ISSUANCE_TREND = [
  { month: '2025-12', issued: 18, revoked: 1 }, { month: '2026-01', issued: 22, revoked: 0 },
  { month: '2026-02', issued: 15, revoked: 2 }, { month: '2026-03', issued: 30, revoked: 1 },
  { month: '2026-04', issued: 25, revoked: 0 }, { month: '2026-05', issued: 22, revoked: 1 },
];

// ===== Cert type distribution =====
export const CERT_TYPE_DISTRIBUTION = [
  { name: '服务器证书', value: 4 }, { name: '客户端证书', value: 1 },
  { name: '代码签名', value: 1 }, { name: '待签发', value: 1 },
];

// ===== Simulated async API calls with delay =====
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export async function fetchCertificates(filters = {}) {
  await delay();
  let list = [...CERTIFICATES];
  if (filters.status) list = list.filter((c) => c.status === filters.status);
  if (filters.type) list = list.filter((c) => c.type === filters.type);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    list = list.filter((c) => c.subject.toLowerCase().includes(q) || c.id.toLowerCase().includes(q));
  }
  return list;
}

export async function fetchCertificateById(id) {
  await delay(200);
  return CERTIFICATES.find((c) => c.id === id) || null;
}

export async function fetchDashboardStats() {
  await delay(400);
  return DASHBOARD_STATS;
}

export async function fetchAuditLogs(filters = {}) {
  await delay();
  let logs = [...AUDIT_LOGS];
  if (filters.level) logs = logs.filter((l) => l.level === filters.level);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    logs = logs.filter((l) => l.target.toLowerCase().includes(q) || l.user.toLowerCase().includes(q) || l.action.includes(q));
  }
  return logs;
}

export async function revokeCertificate(id, reason) {
  await delay(500);
  const cert = CERTIFICATES.find((c) => c.id === id);
  if (cert) {
    cert.status = 'revoked';
    cert.revokeReason = reason;
  }
  return cert;
}

export async function submitCSR(csrData) {
  await delay(800);
  return { success: true, requestId: 'CSR-' + Date.now().toString(36).toUpperCase() };
}

export async function verifyCertificate(serialNumber) {
  await delay(600);
  const cert = CERTIFICATES.find((c) => c.serialNumber === serialNumber);
  if (!cert) return { valid: false, reason: '证书未找到' };
  if (cert.status === 'revoked') return { valid: false, reason: `证书已吊销: ${cert.revokeReason}`, cert };
  if (cert.status === 'expired') return { valid: false, reason: '证书已过期', cert };
  return { valid: true, reason: '证书有效', cert };
}

export async function fetchCAInfo() {
  await delay(200);
  return CA_INFO;
}

export function downloadCertificate(cert) {
  const content = [
    '-----BEGIN CERTIFICATE-----',
    `Subject: ${cert.subject}`,
    `Issuer: ${cert.issuer}`,
    `Serial: ${cert.serialNumber}`,
    `Valid From: ${cert.issuedAt}`,
    `Valid To: ${cert.expiresAt}`,
    `Algorithm: ${cert.algorithm}`,
    `Fingerprint: ${cert.fingerprint}`,
    '-----END CERTIFICATE-----',
  ].join('\n');
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${cert.subject}.crt`;
  a.click();
  URL.revokeObjectURL(url);
}
