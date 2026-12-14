/*
 * Adaptador para usar la app fuera de Claude (por ejemplo en GitHub Pages).
 *
 * Dentro de Claude la página recibe "window.claude.use(...)" con la base de
 * datos sincronizada, las descargas, la lectura de fotos, etc. Fuera de Claude
 * eso no existe, así que este archivo crea un sustituto sencillo:
 *
 *   - db        -> guarda los datos en este navegador (localStorage).
 *                  La primera vez arranca con los datos de data/seed.json.
 *   - downloads -> descarga el archivo normal del navegador.
 *   - el resto (sample, assets, desktop...) -> no disponible (null),
 *                  y la app ya sabe funcionar sin ellos.
 *
 * Si la página se abre dentro de Claude, este archivo no hace nada.
 */
(function () {
  if (window.claude && typeof window.claude.use === "function") return;

  var PREFIX = "ghdb:";
  var seedPromise = null;

  function loadSeed() {
    if (!seedPromise) {
      seedPromise = fetch("data/seed.json", { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : {}; })
        .catch(function () { return {}; });
    }
    return seedPromise;
  }

  function idOf(path) { var p = path.split("/"); return p[p.length - 1]; }
  function clone(v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); }
  function snap(path, value) {
    return { exists: true, id: idOf(path), data: function () { return clone(value); } };
  }
  function missing(path) {
    return { exists: false, id: idOf(path), data: function () { return undefined; } };
  }

  function readLocal(path) {
    try {
      var raw = localStorage.getItem(PREFIX + path);
      if (raw === null) return { has: false };
      return { has: true, value: JSON.parse(raw) };
    } catch (e) { return { has: false }; }
  }

  async function getDoc(path) {
    var l = readLocal(path);
    if (l.has) return l.value === null ? missing(path) : snap(path, l.value);
    var seed = await loadSeed();
    return Object.prototype.hasOwnProperty.call(seed, path) ? snap(path, seed[path]) : missing(path);
  }

  function writeLocal(path, value) {
    try { localStorage.setItem(PREFIX + path, JSON.stringify(value)); }
    catch (e) { throw { code: "quota", message: "No queda espacio en este navegador." }; }
  }

  function docRef(path) {
    return {
      id: idOf(path),
      path: path,
      get: function () { return getDoc(path); },
      set: async function (value) { writeLocal(path, value); },
      update: async function (patch) {
        var cur = await getDoc(path);
        writeLocal(path, Object.assign({}, cur.exists ? cur.data() : {}, patch));
      },
      delete: async function () { writeLocal(path, null); }
    };
  }

  function collectionRef(name) {
    var depth = name.split("/").length + 1;
    return {
      doc: function (id) { return docRef(name + "/" + id); },
      get: async function () {
        var seed = await loadSeed(), paths = {};
        Object.keys(seed).forEach(function (k) {
          if (k.indexOf(name + "/") === 0 && k.split("/").length === depth) paths[k] = 1;
        });
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf(PREFIX + name + "/") === 0) {
            var p = k.slice(PREFIX.length);
            if (p.split("/").length === depth) paths[p] = 1;
          }
        }
        var docs = [];
        for (var p2 in paths) { var d = await getDoc(p2); if (d.exists) docs.push(d); }
        return { docs: docs, empty: docs.length === 0, size: docs.length };
      }
    };
  }

  var db = { doc: docRef, collection: collectionRef };

  var downloads = {
    save: async function (o) {
      var data = o && o.data;
      var blob = data instanceof Blob ? data : new Blob([data == null ? "" : data]);
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = (o && o.filename) || "archivo";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    }
  };

  window.claude = {
    use: function (name) {
      if (name === "db") return Promise.resolve(db);
      if (name === "downloads") return Promise.resolve(downloads);
      return Promise.resolve(null);
    }
  };
})();
