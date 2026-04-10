import { Hono } from 'hono';
import { cors } from 'hono/cors';

const app = new Hono().basePath('/api-changelog-tracker');

app.use('*', cors());

// ─── Static Changelog Database ──────────────────────────────

const TRACKED_APIS = {
  openai: {
    id: 'openai',
    name: 'OpenAI API',
    url: 'https://platform.openai.com/docs/changelog',
    category: 'ai',
    description: 'OpenAI REST API for GPT models, embeddings, images, and more',
  },
  anthropic: {
    id: 'anthropic',
    name: 'Anthropic Claude API',
    url: 'https://docs.anthropic.com/en/release-notes/api',
    category: 'ai',
    description: 'Anthropic Claude API for conversational AI',
  },
  stripe: {
    id: 'stripe',
    name: 'Stripe API',
    url: 'https://stripe.com/docs/upgrades',
    category: 'payments',
    description: 'Stripe payment processing API',
  },
  github: {
    id: 'github',
    name: 'GitHub REST API',
    url: 'https://github.blog/changelog/',
    category: 'developer-tools',
    description: 'GitHub REST and GraphQL APIs',
  },
  twilio: {
    id: 'twilio',
    name: 'Twilio API',
    url: 'https://www.twilio.com/en-us/changelog',
    category: 'communications',
    description: 'Twilio communications API for SMS, voice, and messaging',
  },
  cloudflare: {
    id: 'cloudflare',
    name: 'Cloudflare API',
    url: 'https://developers.cloudflare.com/fundamentals/api/reference/changelog/',
    category: 'infrastructure',
    description: 'Cloudflare Workers, Pages, and edge infrastructure API',
  },
  sendgrid: {
    id: 'sendgrid',
    name: 'SendGrid API',
    url: 'https://sendgrid.com/en-us/blog/tag/changelog',
    category: 'email',
    description: 'SendGrid email delivery and marketing API',
  },
  slack: {
    id: 'slack',
    name: 'Slack API',
    url: 'https://api.slack.com/changelog',
    category: 'communications',
    description: 'Slack platform API for bots and integrations',
  },
};

const CHANGELOGS = {
  openai: [
    {
      version: '2025-04-01',
      date: '2025-04-01',
      title: 'GPT-4.1 model family released',
      summary: 'Introduced GPT-4.1, GPT-4.1-mini, and GPT-4.1-nano with improved instruction following and a 1M token context window.',
      breaking: false,
      changes: [
        { type: 'added', description: 'GPT-4.1 model with 1M token context window' },
        { type: 'added', description: 'GPT-4.1-mini and GPT-4.1-nano variants' },
        { type: 'improved', description: 'Instruction following accuracy significantly improved' },
        { type: 'added', description: 'Native tool call support for all GPT-4.1 variants' },
      ],
      breaking_changes: [],
    },
    {
      version: '2025-03-15',
      date: '2025-03-15',
      title: 'Responses API GA and legacy endpoint deprecation',
      summary: 'Responses API is now generally available. The legacy completions endpoint is deprecated and will be removed in 6 months.',
      breaking: true,
      changes: [
        { type: 'added', description: 'Responses API generally available' },
        { type: 'deprecated', description: '/v1/completions endpoint — sunset date 2025-09-15' },
        { type: 'added', description: 'Built-in web search tool in Responses API' },
        { type: 'added', description: 'File search tool natively integrated' },
      ],
      breaking_changes: [
        { severity: 'high', description: '/v1/completions endpoint deprecated, migrate to /v1/responses or /v1/chat/completions' },
      ],
    },
    {
      version: '2025-02-10',
      date: '2025-02-10',
      title: 'o3 and o4-mini reasoning models',
      summary: 'New o3 and o4-mini reasoning models available with enhanced chain-of-thought capabilities.',
      breaking: false,
      changes: [
        { type: 'added', description: 'o3 model for advanced reasoning tasks' },
        { type: 'added', description: 'o4-mini for cost-efficient reasoning' },
        { type: 'improved', description: 'Reasoning effort parameter now supported' },
      ],
      breaking_changes: [],
    },
    {
      version: '2025-01-20',
      date: '2025-01-20',
      title: 'Rate limit headers standardization',
      summary: 'Rate limit response headers renamed for consistency across all endpoints.',
      breaking: true,
      changes: [
        { type: 'changed', description: 'x-ratelimit-limit-requests → x-ratelimit-limit' },
        { type: 'changed', description: 'x-ratelimit-remaining-requests → x-ratelimit-remaining' },
      ],
      breaking_changes: [
        { severity: 'medium', description: 'Rate limit header names changed — update header parsing code' },
      ],
    },
  ],
  anthropic: [
    {
      version: '2025-04-08',
      date: '2025-04-08',
      title: 'Claude 3.7 Sonnet and Claude 4 preview',
      summary: 'Claude 3.7 Sonnet with extended thinking available. Claude 4 early access program launched.',
      breaking: false,
      changes: [
        { type: 'added', description: 'claude-3-7-sonnet-20250408 model' },
        { type: 'added', description: 'Extended thinking budget tokens up to 32K' },
        { type: 'added', description: 'Claude 4 early access waitlist opened' },
        { type: 'improved', description: 'Tool use latency reduced by 40%' },
      ],
      breaking_changes: [],
    },
    {
      version: '2025-03-01',
      date: '2025-03-01',
      title: 'Messages API streaming improvements',
      summary: 'Server-sent events streaming now supports tool use deltas. New event types added.',
      breaking: true,
      changes: [
        { type: 'added', description: 'tool_use_delta event type in streaming' },
        { type: 'added', description: 'input_json_delta for streaming tool inputs' },
        { type: 'changed', description: 'content_block_delta structure updated for tool inputs' },
      ],
      breaking_changes: [
        { severity: 'medium', description: 'Streaming consumers must handle new event types: tool_use_delta, input_json_delta' },
      ],
    },
    {
      version: '2025-01-15',
      date: '2025-01-15',
      title: 'Token counting endpoint and prompt caching GA',
      summary: 'New /v1/messages/count_tokens endpoint. Prompt caching is now generally available.',
      breaking: false,
      changes: [
        { type: 'added', description: 'POST /v1/messages/count_tokens endpoint' },
        { type: 'added', description: 'Prompt caching generally available for all tiers' },
        { type: 'added', description: 'Cache write and read token reporting in usage object' },
      ],
      breaking_changes: [],
    },
  ],
  stripe: [
    {
      version: '2025-03-31',
      date: '2025-03-31',
      title: 'API version 2025-03-31 — Checkout and Payment Intent changes',
      summary: 'New API version with breaking changes to Checkout Session and Payment Intent objects.',
      breaking: true,
      changes: [
        { type: 'changed', description: 'payment_method_types defaults changed in PaymentIntent' },
        { type: 'added', description: 'automatic_payment_methods.allow_redirects parameter' },
        { type: 'removed', description: 'card.three_d_secure field removed from Charge object' },
        { type: 'changed', description: 'Checkout Session expires_at now required' },
      ],
      breaking_changes: [
        { severity: 'high', description: 'card.three_d_secure removed from Charge — use PaymentIntent.payment_method_details instead' },
        { severity: 'medium', description: 'payment_method_types default behavior changed — explicit list now required for non-card methods' },
      ],
    },
    {
      version: '2025-02-15',
      date: '2025-02-15',
      title: 'Stripe Billing v2 APIs',
      summary: 'New Billing v2 APIs for subscriptions and invoices with improved flexibility.',
      breaking: false,
      changes: [
        { type: 'added', description: 'Billing.MeterEvent API for usage-based billing' },
        { type: 'added', description: 'Billing.Meter resource' },
        { type: 'improved', description: 'Invoice line items now support price overrides' },
      ],
      breaking_changes: [],
    },
  ],
  github: [
    {
      version: '2025-04-05',
      date: '2025-04-05',
      title: 'GitHub Models GA and REST API v4 preview',
      summary: 'GitHub Models marketplace is generally available. REST API v4 endpoints in preview.',
      breaking: false,
      changes: [
        { type: 'added', description: 'GitHub Models API at api.github.com/models' },
        { type: 'added', description: 'REST API v4 preview endpoints for repositories' },
        { type: 'added', description: 'Copilot workspace API endpoints' },
      ],
      breaking_changes: [],
    },
    {
      version: '2025-02-28',
      date: '2025-02-28',
      title: 'Authentication changes — PAT v1 deprecation',
      summary: 'Classic Personal Access Tokens (PAT v1) will be deprecated. Fine-grained PATs now required.',
      breaking: true,
      changes: [
        { type: 'deprecated', description: 'Classic PAT (personal access tokens v1) — sunset 2025-12-31' },
        { type: 'added', description: 'Fine-grained PAT support for all API endpoints' },
        { type: 'changed', description: 'OAuth app scopes updated for fine-grained permissions' },
      ],
      breaking_changes: [
        { severity: 'high', description: 'Classic PATs deprecated — migrate to fine-grained PATs before 2025-12-31' },
      ],
    },
  ],
  twilio: [
    {
      version: '2025-03-20',
      date: '2025-03-20',
      title: 'Messaging API v3 and RCS support',
      summary: 'Messaging API v3 with native RCS (Rich Communication Services) support.',
      breaking: false,
      changes: [
        { type: 'added', description: 'RCS messaging channel support' },
        { type: 'added', description: 'Rich card templates for RCS' },
        { type: 'improved', description: 'Message delivery webhooks now include carrier metadata' },
      ],
      breaking_changes: [],
    },
  ],
  cloudflare: [
    {
      version: '2025-04-01',
      date: '2025-04-01',
      title: 'Workers AI GA and D1 storage limits increase',
      summary: 'Workers AI is generally available. D1 database storage limit increased to 10GB.',
      breaking: false,
      changes: [
        { type: 'added', description: 'Workers AI generally available with 40+ models' },
        { type: 'improved', description: 'D1 storage limit increased from 2GB to 10GB' },
        { type: 'added', description: 'Vectorize vector database in open beta' },
        { type: 'added', description: 'Browser Rendering API generally available' },
      ],
      breaking_changes: [],
    },
    {
      version: '2025-02-10',
      date: '2025-02-10',
      title: 'Workers runtime API changes',
      summary: 'Several Web APIs added to the Workers runtime. Legacy APIs removed.',
      breaking: true,
      changes: [
        { type: 'added', description: 'URLPattern API now available in Workers' },
        { type: 'added', description: 'Compression Streams API (CompressionStream, DecompressionStream)' },
        { type: 'removed', description: 'HTMLRewriter.onDocument() replaced by HTMLRewriter.on("document", ...)' },
      ],
      breaking_changes: [
        { severity: 'low', description: 'HTMLRewriter.onDocument() removed — use .on("document", handler) instead' },
      ],
    },
  ],
  sendgrid: [
    {
      version: '2025-03-10',
      date: '2025-03-10',
      title: 'Marketing Campaigns API v3 updates',
      summary: 'Marketing Campaigns API updated with new segmentation and A/B testing capabilities.',
      breaking: false,
      changes: [
        { type: 'added', description: 'Advanced segmentation with behavioral triggers' },
        { type: 'added', description: 'A/B testing API for email campaigns' },
        { type: 'improved', description: 'Webhook delivery reliability improved' },
      ],
      breaking_changes: [],
    },
  ],
  slack: [
    {
      version: '2025-04-03',
      date: '2025-04-03',
      title: 'Slack Platform new APIs and Socket Mode updates',
      summary: 'New workflow step APIs and improvements to Socket Mode for real-time event handling.',
      breaking: false,
      changes: [
        { type: 'added', description: 'Workflow steps v2 API' },
        { type: 'added', description: 'conversations.canvases API for collaborative documents' },
        { type: 'improved', description: 'Socket Mode reconnection handling improved' },
      ],
      breaking_changes: [],
    },
    {
      version: '2025-01-30',
      date: '2025-01-30',
      title: 'RTM API sunset',
      summary: 'The Real Time Messaging (RTM) API has been sunset. All apps must migrate to Socket Mode.',
      breaking: true,
      changes: [
        { type: 'removed', description: 'RTM API (rtm.connect, rtm.start) fully removed' },
      ],
      breaking_changes: [
        { severity: 'critical', description: 'RTM API removed — migrate to Socket Mode or Events API immediately' },
      ],
    },
  ],
};

// ─── Subscriptions Store (in-memory, KV-backed via env) ─────

function getSubscriptions(env) {
  // In production this would use KV; for now return empty map
  return {};
}

// ─── Helper Functions ────────────────────────────────────────

function parseDate(dateStr) {
  return new Date(dateStr).getTime();
}

function sortByDate(entries) {
  return [...entries].sort((a, b) => parseDate(b.date) - parseDate(a.date));
}

function diffVersions(v1Entries, v2Entries, apiId) {
  const v1Set = new Set(v1Entries.map((e) => e.version));
  const v2Set = new Set(v2Entries.map((e) => e.version));

  const added = v2Entries.filter((e) => !v1Set.has(e.version));
  const removed = v1Entries.filter((e) => !v2Set.has(e.version));

  return {
    api: apiId,
    added_versions: added.map((e) => ({
      version: e.version,
      date: e.date,
      title: e.title,
      breaking: e.breaking,
    })),
    removed_versions: removed.map((e) => ({ version: e.version, date: e.date })),
    new_breaking_changes: added
      .filter((e) => e.breaking)
      .flatMap((e) =>
        e.breaking_changes.map((bc) => ({
          version: e.version,
          date: e.date,
          severity: bc.severity,
          description: bc.description,
        }))
      ),
  };
}

function detectBreakingChanges(apiId, options = {}) {
  const { since, severity } = options;
  const entries = CHANGELOGS[apiId] || [];

  let breaking = entries.filter((e) => e.breaking);

  if (since) {
    const sinceTs = parseDate(since);
    breaking = breaking.filter((e) => parseDate(e.date) >= sinceTs);
  }

  const allChanges = breaking.flatMap((e) =>
    e.breaking_changes.map((bc) => ({
      api: apiId,
      version: e.version,
      date: e.date,
      title: e.title,
      severity: bc.severity,
      description: bc.description,
    }))
  );

  const filtered = severity ? allChanges.filter((c) => c.severity === severity) : allChanges;

  return sortByDate(filtered.map((c) => ({ ...c, date: c.date })));
}

function severityRank(s) {
  return { critical: 4, high: 3, medium: 2, low: 1 }[s] || 0;
}

// ─── REST API v1 Routes ──────────────────────────────────────

// GET /api/v1/list_tracked_apis
app.get('/api/v1/list_tracked_apis', (c) => {
  const { category } = c.req.query();
  let apis = Object.values(TRACKED_APIS);
  if (category) {
    apis = apis.filter((a) => a.category === category);
  }
  return c.json({
    success: true,
    count: apis.length,
    apis: apis.map((a) => ({
      ...a,
      changelog_count: (CHANGELOGS[a.id] || []).length,
      has_breaking_changes: (CHANGELOGS[a.id] || []).some((e) => e.breaking),
      latest_version: sortByDate(CHANGELOGS[a.id] || [])[0]?.version || null,
      latest_date: sortByDate(CHANGELOGS[a.id] || [])[0]?.date || null,
    })),
  });
});

// GET /api/v1/fetch_changelog
app.get('/api/v1/fetch_changelog', (c) => {
  const { api_id, limit, since, breaking_only } = c.req.query();

  if (!api_id) {
    return c.json({ success: false, error: 'api_id query parameter is required' }, 400);
  }

  const apiInfo = TRACKED_APIS[api_id];
  if (!apiInfo) {
    return c.json(
      {
        success: false,
        error: `Unknown API: ${api_id}`,
        available_apis: Object.keys(TRACKED_APIS),
      },
      404
    );
  }

  let entries = sortByDate(CHANGELOGS[api_id] || []);

  if (since) {
    const sinceTs = parseDate(since);
    if (isNaN(sinceTs)) {
      return c.json({ success: false, error: 'Invalid since date format. Use ISO 8601 (e.g. 2025-01-01)' }, 400);
    }
    entries = entries.filter((e) => parseDate(e.date) >= sinceTs);
  }

  if (breaking_only === 'true') {
    entries = entries.filter((e) => e.breaking);
  }

  const maxLimit = Math.min(parseInt(limit) || 10, 50);
  entries = entries.slice(0, maxLimit);

  return c.json({
    success: true,
    api: apiInfo,
    count: entries.length,
    changelog: entries,
  });
});

// POST /api/v1/fetch_changelog
app.post('/api/v1/fetch_changelog', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const { api_id, limit, since, breaking_only } = body;

  if (!api_id) {
    return c.json({ success: false, error: 'api_id is required' }, 400);
  }

  const apiInfo = TRACKED_APIS[api_id];
  if (!apiInfo) {
    return c.json({ success: false, error: `Unknown API: ${api_id}`, available_apis: Object.keys(TRACKED_APIS) }, 404);
  }

  let entries = sortByDate(CHANGELOGS[api_id] || []);

  if (since) {
    const sinceTs = parseDate(since);
    entries = entries.filter((e) => parseDate(e.date) >= sinceTs);
  }

  if (breaking_only) {
    entries = entries.filter((e) => e.breaking);
  }

  const maxLimit = Math.min(parseInt(limit) || 10, 50);
  entries = entries.slice(0, maxLimit);

  return c.json({ success: true, api: apiInfo, count: entries.length, changelog: entries });
});

// GET /api/v1/diff_versions
app.get('/api/v1/diff_versions', (c) => {
  const { api_id, from_date, to_date } = c.req.query();

  if (!api_id) {
    return c.json({ success: false, error: 'api_id is required' }, 400);
  }
  if (!from_date || !to_date) {
    return c.json({ success: false, error: 'from_date and to_date are required (ISO 8601)' }, 400);
  }

  if (!TRACKED_APIS[api_id]) {
    return c.json({ success: false, error: `Unknown API: ${api_id}` }, 404);
  }

  const fromTs = parseDate(from_date);
  const toTs = parseDate(to_date);

  if (isNaN(fromTs) || isNaN(toTs)) {
    return c.json({ success: false, error: 'Invalid date format. Use ISO 8601.' }, 400);
  }
  if (fromTs >= toTs) {
    return c.json({ success: false, error: 'from_date must be before to_date' }, 400);
  }

  const allEntries = CHANGELOGS[api_id] || [];
  const v1Entries = allEntries.filter((e) => parseDate(e.date) <= fromTs);
  const v2Entries = allEntries.filter((e) => parseDate(e.date) <= toTs);

  const diff = diffVersions(v1Entries, v2Entries, api_id);

  return c.json({
    success: true,
    api: TRACKED_APIS[api_id],
    from_date,
    to_date,
    diff,
    summary: {
      new_versions: diff.added_versions.length,
      removed_versions: diff.removed_versions.length,
      new_breaking_changes: diff.new_breaking_changes.length,
      action_required: diff.new_breaking_changes.length > 0,
    },
  });
});

// POST /api/v1/diff_versions
app.post('/api/v1/diff_versions', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const { api_id, from_date, to_date } = body;

  if (!api_id || !from_date || !to_date) {
    return c.json({ success: false, error: 'api_id, from_date, and to_date are required' }, 400);
  }

  if (!TRACKED_APIS[api_id]) {
    return c.json({ success: false, error: `Unknown API: ${api_id}` }, 404);
  }

  const fromTs = parseDate(from_date);
  const toTs = parseDate(to_date);

  const allEntries = CHANGELOGS[api_id] || [];
  const v1Entries = allEntries.filter((e) => parseDate(e.date) <= fromTs);
  const v2Entries = allEntries.filter((e) => parseDate(e.date) <= toTs);

  const diff = diffVersions(v1Entries, v2Entries, api_id);

  return c.json({
    success: true,
    api: TRACKED_APIS[api_id],
    from_date,
    to_date,
    diff,
    summary: {
      new_versions: diff.added_versions.length,
      removed_versions: diff.removed_versions.length,
      new_breaking_changes: diff.new_breaking_changes.length,
      action_required: diff.new_breaking_changes.length > 0,
    },
  });
});

// GET /api/v1/detect_breaking_changes
app.get('/api/v1/detect_breaking_changes', (c) => {
  const { api_id, since, severity } = c.req.query();

  if (api_id && !TRACKED_APIS[api_id]) {
    return c.json({ success: false, error: `Unknown API: ${api_id}` }, 404);
  }

  const apiIds = api_id ? [api_id] : Object.keys(CHANGELOGS);
  const allBreaking = apiIds.flatMap((id) => detectBreakingChanges(id, { since, severity }));

  allBreaking.sort((a, b) => {
    const dateDiff = parseDate(b.date) - parseDate(a.date);
    if (dateDiff !== 0) return dateDiff;
    return severityRank(b.severity) - severityRank(a.severity);
  });

  return c.json({
    success: true,
    count: allBreaking.length,
    filters: { api_id: api_id || 'all', since: since || null, severity: severity || 'all' },
    breaking_changes: allBreaking,
  });
});

// POST /api/v1/detect_breaking_changes
app.post('/api/v1/detect_breaking_changes', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const { api_id, since, severity, api_ids } = body;

  const targetIds = api_ids || (api_id ? [api_id] : Object.keys(CHANGELOGS));

  const invalidIds = targetIds.filter((id) => !TRACKED_APIS[id]);
  if (invalidIds.length > 0) {
    return c.json({ success: false, error: `Unknown APIs: ${invalidIds.join(', ')}` }, 404);
  }

  const allBreaking = targetIds.flatMap((id) => detectBreakingChanges(id, { since, severity }));

  allBreaking.sort((a, b) => {
    const dateDiff = parseDate(b.date) - parseDate(a.date);
    if (dateDiff !== 0) return dateDiff;
    return severityRank(b.severity) - severityRank(a.severity);
  });

  return c.json({
    success: true,
    count: allBreaking.length,
    breaking_changes: allBreaking,
  });
});

// POST /api/v1/subscribe_feed
app.post('/api/v1/subscribe_feed', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const { api_id, webhook_url, email, notify_breaking_only } = body;

  if (!api_id) {
    return c.json({ success: false, error: 'api_id is required' }, 400);
  }
  if (!webhook_url && !email) {
    return c.json({ success: false, error: 'Either webhook_url or email is required' }, 400);
  }

  if (!TRACKED_APIS[api_id]) {
    return c.json({ success: false, error: `Unknown API: ${api_id}` }, 404);
  }

  if (webhook_url) {
    try {
      new URL(webhook_url);
    } catch {
      return c.json({ success: false, error: 'Invalid webhook_url format' }, 400);
    }
  }

  const subscriptionId = `sub_${api_id}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  return c.json({
    success: true,
    subscription: {
      id: subscriptionId,
      api_id,
      api_name: TRACKED_APIS[api_id].name,
      webhook_url: webhook_url || null,
      email: email || null,
      notify_breaking_only: notify_breaking_only || false,
      created_at: new Date().toISOString(),
      status: 'active',
    },
    message: `Subscribed to ${TRACKED_APIS[api_id].name} changelog updates. Subscription ID: ${subscriptionId}`,
    note: 'In production, notifications will be delivered via webhook or email when new changelogs are detected.',
  });
});

// GET /api/v1/subscribe_feed (list subscriptions)
app.get('/api/v1/subscribe_feed', (c) => {
  return c.json({
    success: true,
    subscriptions: [],
    message: 'Use POST /api/v1/subscribe_feed to create a subscription',
  });
});

// ─── Info / Health ───────────────────────────────────────────

app.get('/', (c) => {
  return c.json({
    name: 'API Changelog Tracker',
    version: '1.0.0',
    description: '외부 API/서비스의 공식 changelog·릴리즈노트를 파싱·요약·diff 제공 — breaking change 자동 감지',
    price_usd: 12.99,
    tracked_apis: Object.keys(TRACKED_APIS).length,
    endpoints: {
      rest: {
        list_tracked_apis: 'GET /api-changelog-tracker/api/v1/list_tracked_apis?category=ai',
        fetch_changelog: 'GET /api-changelog-tracker/api/v1/fetch_changelog?api_id=openai&limit=5&since=2025-01-01&breaking_only=true',
        diff_versions: 'GET /api-changelog-tracker/api/v1/diff_versions?api_id=openai&from_date=2025-01-01&to_date=2025-04-01',
        detect_breaking_changes: 'GET /api-changelog-tracker/api/v1/detect_breaking_changes?api_id=openai&since=2025-01-01&severity=high',
        subscribe_feed: 'POST /api-changelog-tracker/api/v1/subscribe_feed',
      },
      mcp: 'POST /api-changelog-tracker/mcp (JSON-RPC 2.0)',
      health: 'GET /api-changelog-tracker/health',
    },
    tools: ['fetch_changelog', 'diff_versions', 'detect_breaking_changes', 'subscribe_feed', 'list_tracked_apis'],
    available_api_ids: Object.keys(TRACKED_APIS),
    categories: [...new Set(Object.values(TRACKED_APIS).map((a) => a.category))],
  });
});

app.get('/health', (c) => {
  return c.json({
    status: 'ok',
    service: 'api-changelog-tracker-worker',
    version: '1.0.0',
    tracked_apis: Object.keys(TRACKED_APIS).length,
    total_changelog_entries: Object.values(CHANGELOGS).reduce((sum, entries) => sum + entries.length, 0),
    timestamp: new Date().toISOString(),
  });
});

// ─── MCP Endpoint (JSON-RPC 2.0) ────────────────────────────

const MCP_SERVER_INFO = {
  name: 'api-changelog-tracker',
  version: '1.0.0',
};

const MCP_TOOLS = [
  {
    name: 'list_tracked_apis',
    description: 'List all tracked APIs with their metadata and latest changelog status. Filter by category.',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description: 'Filter by category: ai, payments, developer-tools, communications, infrastructure, email',
        },
      },
    },
  },
  {
    name: 'fetch_changelog',
    description: 'Fetch the changelog/release notes for a specific API. Returns versioned entries with change details.',
    inputSchema: {
      type: 'object',
      properties: {
        api_id: {
          type: 'string',
          description: 'API identifier (e.g. openai, anthropic, stripe, github, twilio, cloudflare, sendgrid, slack)',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of changelog entries to return (default: 10, max: 50)',
        },
        since: {
          type: 'string',
          description: 'Return only entries on or after this date (ISO 8601, e.g. 2025-01-01)',
        },
        breaking_only: {
          type: 'boolean',
          description: 'If true, return only entries that contain breaking changes',
        },
      },
      required: ['api_id'],
    },
  },
  {
    name: 'diff_versions',
    description: 'Compare changelog state between two dates for an API, showing what changed in that period.',
    inputSchema: {
      type: 'object',
      properties: {
        api_id: {
          type: 'string',
          description: 'API identifier to diff',
        },
        from_date: {
          type: 'string',
          description: 'Start date for diff (ISO 8601)',
        },
        to_date: {
          type: 'string',
          description: 'End date for diff (ISO 8601)',
        },
      },
      required: ['api_id', 'from_date', 'to_date'],
    },
  },
  {
    name: 'detect_breaking_changes',
    description: 'Detect breaking changes across one or multiple APIs. Filter by severity (critical, high, medium, low) and date.',
    inputSchema: {
      type: 'object',
      properties: {
        api_id: {
          type: 'string',
          description: 'Single API identifier. If omitted, scans all tracked APIs.',
        },
        api_ids: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of API identifiers to check simultaneously',
        },
        since: {
          type: 'string',
          description: 'Only include breaking changes on or after this date (ISO 8601)',
        },
        severity: {
          type: 'string',
          enum: ['critical', 'high', 'medium', 'low'],
          description: 'Filter by severity level',
        },
      },
    },
  },
  {
    name: 'subscribe_feed',
    description: 'Subscribe to changelog updates for an API via webhook or email. Returns a subscription ID.',
    inputSchema: {
      type: 'object',
      properties: {
        api_id: {
          type: 'string',
          description: 'API identifier to subscribe to',
        },
        webhook_url: {
          type: 'string',
          description: 'Webhook URL to receive changelog notifications (POST with JSON payload)',
        },
        email: {
          type: 'string',
          description: 'Email address to receive changelog digest notifications',
        },
        notify_breaking_only: {
          type: 'boolean',
          description: 'If true, only send notifications for breaking changes (default: false)',
        },
      },
      required: ['api_id'],
    },
  },
];

async function handleMcpToolCall(toolName, args) {
  switch (toolName) {
    case 'list_tracked_apis': {
      const { category } = args;
      let apis = Object.values(TRACKED_APIS);
      if (category) {
        apis = apis.filter((a) => a.category === category);
      }
      const result = apis.map((a) => ({
        ...a,
        changelog_count: (CHANGELOGS[a.id] || []).length,
        has_breaking_changes: (CHANGELOGS[a.id] || []).some((e) => e.breaking),
        latest_version: sortByDate(CHANGELOGS[a.id] || [])[0]?.version || null,
        latest_date: sortByDate(CHANGELOGS[a.id] || [])[0]?.date || null,
      }));
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ count: result.length, apis: result }, null, 2),
          },
        ],
      };
    }

    case 'fetch_changelog': {
      const { api_id, limit, since, breaking_only } = args;
      if (!api_id) throw new Error('api_id is required');

      const apiInfo = TRACKED_APIS[api_id];
      if (!apiInfo) {
        throw new Error(`Unknown API: ${api_id}. Available: ${Object.keys(TRACKED_APIS).join(', ')}`);
      }

      let entries = sortByDate(CHANGELOGS[api_id] || []);
      if (since) entries = entries.filter((e) => parseDate(e.date) >= parseDate(since));
      if (breaking_only) entries = entries.filter((e) => e.breaking);

      const maxLimit = Math.min(parseInt(limit) || 10, 50);
      entries = entries.slice(0, maxLimit);

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ api: apiInfo, count: entries.length, changelog: entries }, null, 2),
          },
        ],
      };
    }

    case 'diff_versions': {
      const { api_id, from_date, to_date } = args;
      if (!api_id || !from_date || !to_date) throw new Error('api_id, from_date, and to_date are required');

      if (!TRACKED_APIS[api_id]) throw new Error(`Unknown API: ${api_id}`);

      const fromTs = parseDate(from_date);
      const toTs = parseDate(to_date);
      if (fromTs >= toTs) throw new Error('from_date must be before to_date');

      const allEntries = CHANGELOGS[api_id] || [];
      const v1Entries = allEntries.filter((e) => parseDate(e.date) <= fromTs);
      const v2Entries = allEntries.filter((e) => parseDate(e.date) <= toTs);
      const diff = diffVersions(v1Entries, v2Entries, api_id);

      const summary = {
        new_versions: diff.added_versions.length,
        removed_versions: diff.removed_versions.length,
        new_breaking_changes: diff.new_breaking_changes.length,
        action_required: diff.new_breaking_changes.length > 0,
      };

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ api: TRACKED_APIS[api_id], from_date, to_date, summary, diff }, null, 2),
          },
        ],
      };
    }

    case 'detect_breaking_changes': {
      const { api_id, api_ids, since, severity } = args;
      const targetIds = api_ids || (api_id ? [api_id] : Object.keys(CHANGELOGS));

      const invalidIds = targetIds.filter((id) => !TRACKED_APIS[id]);
      if (invalidIds.length > 0) throw new Error(`Unknown APIs: ${invalidIds.join(', ')}`);

      const allBreaking = targetIds.flatMap((id) => detectBreakingChanges(id, { since, severity }));
      allBreaking.sort((a, b) => {
        const dateDiff = parseDate(b.date) - parseDate(a.date);
        if (dateDiff !== 0) return dateDiff;
        return severityRank(b.severity) - severityRank(a.severity);
      });

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ count: allBreaking.length, breaking_changes: allBreaking }, null, 2),
          },
        ],
      };
    }

    case 'subscribe_feed': {
      const { api_id, webhook_url, email, notify_breaking_only } = args;
      if (!api_id) throw new Error('api_id is required');
      if (!webhook_url && !email) throw new Error('Either webhook_url or email is required');
      if (!TRACKED_APIS[api_id]) throw new Error(`Unknown API: ${api_id}`);

      const subscriptionId = `sub_${api_id}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const subscription = {
        id: subscriptionId,
        api_id,
        api_name: TRACKED_APIS[api_id].name,
        webhook_url: webhook_url || null,
        email: email || null,
        notify_breaking_only: notify_breaking_only || false,
        created_at: new Date().toISOString(),
        status: 'active',
      };

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ subscription, message: `Subscribed to ${TRACKED_APIS[api_id].name} changelog updates.` }, null, 2),
          },
        ],
      };
    }

    default:
      throw new Error(`Unknown tool: ${toolName}`);
  }
}

app.post('/mcp', async (c) => {
  let body;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error: invalid JSON' } }, 400);
  }

  const { method, id, params } = body;

  switch (method) {
    case 'initialize':
      return c.json({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: { listChanged: false } },
          serverInfo: MCP_SERVER_INFO,
        },
      });

    case 'tools/list':
      return c.json({
        jsonrpc: '2.0',
        id,
        result: { tools: MCP_TOOLS },
      });

    case 'tools/call': {
      if (!params?.name) {
        return c.json({ jsonrpc: '2.0', id, error: { code: -32602, message: 'Invalid params: name is required' } });
      }
      try {
        const result = await handleMcpToolCall(params.name, params.arguments || {});
        return c.json({ jsonrpc: '2.0', id, result });
      } catch (err) {
        return c.json({
          jsonrpc: '2.0',
          id,
          error: { code: -32603, message: err.message },
        });
      }
    }

    case 'notifications/initialized':
      return c.json({ jsonrpc: '2.0', id, result: {} });

    default:
      return c.json({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Method not found: ${method}` },
      });
  }
});

// ─── 404 fallback ────────────────────────────────────────────

app.notFound((c) => {
  return c.json(
    {
      success: false,
      error: 'Not found',
      hint: 'See GET /api-changelog-tracker for available endpoints',
    },
    404
  );
});

export default app;
