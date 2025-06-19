function unsafeMerge(target, source) {
  for (let key in source) {
    if (typeof source[key] === "object" && source[key] !== null) {
      if (!target[key]) target[key] = {};
      unsafeMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
}

function getQueryParams() {
  const params = new URLSearchParams(window.location.search);
  const obj = {};
  for (const [k, v] of params.entries()) {
    try {
      obj[k] = JSON.parse(v);
    } catch {
      obj[k] = v;
    }
  }
  return obj;
}

const config = Object.create(null);

unsafeMerge(config, getQueryParams());
if (config.transport_url) {
  const s = document.createElement("script");
  s.src = config.transport_url;
  document.body.appendChild(s);
}
