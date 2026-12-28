'use strict';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const contentEl = document.getElementById('content');
const refreshBtn = document.getElementById('refreshBtn');

function el(tag, attrs, ...children) {
  const node = document.createElement(tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined) continue;
      if (k === 'class') node.className = v;
      else node.setAttribute(k, String(v));
    }
  }
  for (const child of children) {
    if (child === null || child === undefined) continue;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

function isChatGptUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && u.hostname === 'chatgpt.com';
  } catch {
    return false;
  }
}

/**
 * Executed locally inside the user's active https://chatgpt.com tab.
 * Reads ONLY account.id, user.email, and account.planType.
 * Explicitly NEVER reads, returns, logs, or transmits accessToken or cookies.
 */
async function readLocalAccountInfo() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch('/api/auth/session', {
      credentials: 'same-origin',
      cache: 'no-store',
      redirect: 'error',
      signal: controller.signal,
    });
    if (!res.ok) {
      return { ok: false, reason: 'http_error', status: res.status };
    }
    const data = await res.json();
    const accountId = typeof data?.account?.id === 'string' ? data.account.id.trim() : '';
    const email = typeof data?.user?.email === 'string' ? data.user.email.trim() : '';
    const planType = typeof data?.account?.planType === 'string' ? data.account.planType.trim() : '';
    if (!accountId) {
      return { ok: false, reason: 'not_logged_in' };
    }
    return { ok: true, accountId, email, planType };
  } catch (err) {
    return {
      ok: false,
      reason: err && err.name === 'AbortError' ? 'timeout' : 'network_error',
    };
  } finally {
    clearTimeout(timer);
  }
}

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
}

function renderNotOnChatGpt() {
  const openBtn = el('button', { class: 'btn pri', type: 'button' }, '打开 chatgpt.com 并登录 ↗');
  openBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: 'https://chatgpt.com/' });
  });

  const card = el(
    'div',
    { class: 'state-card is-warn' },
    el('div', { class: 'status-row' }, el('span', { class: 'pill warn' }, '请先切到 ChatGPT 页面')),
    el(
      'div',
      { class: 'state-text' },
      '当前标签页不是 chatgpt.com。请先在浏览器中打开并登录你的 ChatGPT 账号，然后再点击右上角插件图标，即可本地一键提取 36 位 Account ID。',
    ),
    openBtn,
  );
  contentEl.replaceChildren(card);
}

function renderError(title, desc, showOpenChatGpt = false) {
  const children = [
    el('div', { class: 'status-row' }, el('span', { class: 'pill err' }, title)),
    el('div', { class: 'state-text' }, desc),
  ];
  if (showOpenChatGpt) {
    const openBtn = el('button', { class: 'btn pri', type: 'button' }, '前往 chatgpt.com 登录 ↗');
    openBtn.addEventListener('click', () => {
      chrome.tabs.create({ url: 'https://chatgpt.com/' });
    });
    children.push(openBtn);
  }
  contentEl.replaceChildren(el('div', { class: 'state-card is-err' }, ...children));
}

function renderSuccess(info) {
  const validUuid = UUID_RE.test(info.accountId);
  const copyBtn = el('button', { class: 'btn pri', type: 'button' }, '一键复制 36 位 Account ID');
  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    try {
      await copyText(info.accountId);
      copyBtn.textContent = '已复制 Account ID ✓';
      copyBtn.classList.add('is-copied');
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.textContent = '一键复制 36 位 Account ID';
        copyBtn.classList.remove('is-copied');
      }, 2200);
    } catch {
      copyBtn.textContent = '复制失败，请手动选中上方 ID';
    }
  });

  const planBadge = info.planType
    ? el('span', { class: 'plan-tag' }, `当前套餐: ${info.planType}`)
    : null;

  const emailRow = info.email
    ? el(
        'div',
        { class: 'meta-line' },
        el('span', null, '当前登录邮箱'),
        el('span', { class: 'meta-val', title: info.email }, info.email),
      )
    : null;

  const card = el(
    'div',
    { class: 'state-card is-ok' },
    el(
      'div',
      { class: 'status-row' },
      el('span', { class: validUuid ? 'pill ok' : 'pill warn' }, validUuid ? '已识别标准 36 位 ID' : '已读取 Account ID'),
      planBadge,
    ),
    el('div', { class: 'id-label' }, 'ChatGPT Account ID（不含双引号）'),
    el('div', { class: 'id-box' }, info.accountId),
    emailRow,
    copyBtn,
    el('p', { class: 'hint' }, '请核对上方登录邮箱无误后再粘贴充值。本插件仅在本地提取 Account ID，绝不读取密码或 Session Token。'),
  );
  contentEl.replaceChildren(card);
}

async function runCheck() {
  refreshBtn.disabled = true;
  contentEl.replaceChildren(
    el('div', { class: 'state-card is-loading' }, el('div', { class: 'state-text' }, '正在本地读取 Account ID…')),
  );

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id || !tab.url || !isChatGptUrl(tab.url)) {
      renderNotOnChatGpt();
      return;
    }

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: readLocalAccountInfo,
    });
    const res = results && results[0] ? results[0].result : null;

    if (!res) {
      renderError('读取失败', '无法从当前页面获取响应，请刷新 chatgpt.com 页面后重试。');
      return;
    }

    if (!res.ok) {
      if (res.reason === 'not_logged_in') {
        renderError('未检测到登录态', '当前 chatgpt.com 页面尚未登录账号。请先登录目标账号，再点右上角「刷新」。', true);
      } else if (res.reason === 'timeout') {
        renderError('读取超时', '请求 /api/auth/session 超时，请检查当前网络环境后点击「刷新」重试。');
      } else {
        renderError('读取失败', '请确认当前浏览器已正常登录 chatgpt.com 且网络畅通，刷新页面后重试。');
      }
      return;
    }

    renderSuccess(res);
  } catch {
    renderError('暂无法读取当前页面', '请确保当前打开的是普通网页版 https://chatgpt.com/ 标签页，再点击「刷新」。', true);
  } finally {
    refreshBtn.disabled = false;
  }
}

refreshBtn.addEventListener('click', () => {
  void runCheck();
});

void runCheck();
