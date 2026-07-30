const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

function buildUrl(url) {
  if (!url) return url;

  if (/^https?:\/\//i.test(url)) {
    return url;
  }

  if (API_URL) {
    return `${API_URL}${url.startsWith('/') ? url : `/${url}`}`;
  }

  return `/api/proxy${url.startsWith('/') ? url : `/${url}`}`;
}

export async function api(url, options = {}) {
  try {
    const requestUrl = buildUrl(url);
    const res = await fetch(requestUrl, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });

    const contentType = res.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const payload = isJson ? await res.json().catch(() => ({})) : await res.text().catch(() => '');

    if (!res.ok) {
      throw { ...payload, status: res.status };
    }

    return payload;
  } catch (error) {
    console.error(error);
    throw error;
  }
}