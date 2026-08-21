export function readNumber(r) { if ("" === r || "number" != typeof r && "string" != typeof r) return null; var t = Number(r); return Number.isNaN(t) ? null : t }

export function isEmpty(x: any) {
  return (
    x === null ||
    x === undefined ||
    x === '' ||
    (typeof x == 'string' && x?.trim() === '')
  )
}

export function isEmptyObject(obj) {
  return Object.keys(obj).length === 0 && obj.constructor === Object
}


export function getPublicAsset(path) {
  return "./" + path
}

function isValidLink(value:string) {
  try {
    new URL(value);
    return true;
  } catch (error) {
    return false;
  }
}
export function isUrl(value:any) {
  return (
    typeof value === 'string' &&
    // A single URL token only — reject multi-line / whitespace-containing
    // blobs (e.g. "url\n[likely official]\nsource") so the whole cell isn't
    // swallowed into one <a>. new URL() otherwise accepts such blobs.
    !/\s/.test(value) &&
    (value.startsWith('http://') || value.startsWith('https://')) && isValidLink(value)
  )
}