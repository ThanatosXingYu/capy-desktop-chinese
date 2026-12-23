import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

export function parseAsar(file) {
  const fd = fs.openSync(file, "r");
  try {
    const head = Buffer.alloc(16);
    fs.readSync(fd, head, 0, 16, 0);
    const headerPickleSize = head.readUInt32LE(4);
    const jsonSize = head.readUInt32LE(12);
    const jsonBuf = Buffer.alloc(jsonSize);
    fs.readSync(fd, jsonBuf, 0, jsonSize, 16);
    const header = JSON.parse(jsonBuf.toString("utf8"));
    const dataOffset = 8 + headerPickleSize;
    return { header, dataOffset, fileSize: fs.statSync(file).size };
  } finally {
    fs.closeSync(fd);
  }
}

export function readFileFromAsar(file, parsed, relPath) {
  const parts = relPath.split("/").filter(Boolean);
  let node = parsed.header;
  for (const p of parts) {
    if (!node.files || !node.files[p]) return null;
    node = node.files[p];
  }
  if (node.files) return null;
  const fd = fs.openSync(file, "r");
  try {
    const buf = Buffer.alloc(node.size);
    fs.readSync(fd, buf, 0, node.size, parsed.dataOffset + Number(node.offset));
    return buf;
  } finally {
    fs.closeSync(fd);
  }
}

export function listFiles(header, prefix = "") {
  const out = [];
  for (const [k, v] of Object.entries(header.files || {})) {
    const p = prefix ? `${prefix}/${k}` : k;
    if (v.files) out.push(...listFiles(v, p));
    else out.push({ path: p, entry: v });
  }
  return out;
}

function integrityFor(buf) {
  const blockSize = 4194304;
  const blocks = [];
  for (let i = 0; i < buf.length; i += blockSize) {
    blocks.push(crypto.createHash("sha256").update(buf.subarray(i, i + blockSize)).digest("hex"));
  }
  if (blocks.length === 0) blocks.push(crypto.createHash("sha256").update(Buffer.alloc(0)).digest("hex"));
  return { algorithm: "SHA256", hash: blocks[0], blockSize, blocks };
}

/**
 * Rebuild an asar archive from a map of relPath -> Buffer.
 * Preserves the original header tree shape where possible.
 */
export function writeAsar(outFile, header, files) {
  const newHeader = JSON.parse(JSON.stringify(header));
  // Remove integrity fields; recompute below.
  const entries = [];
  function walk(node, prefix) {
    for (const [k, v] of Object.entries(node.files || {})) {
      const p = prefix ? `${prefix}/${k}` : k;
      if (v.files) walk(v, p);
      else entries.push({ path: p, entry: v });
    }
  }
  walk(newHeader, "");
  let offset = 0;
  for (const { path: p, entry } of entries) {
    const buf = files.get(p);
    if (!buf) throw new Error(`missing file in asar map: ${p}`);
    entry.size = buf.length;
    entry.offset = String(offset);
    entry.integrity = integrityFor(buf);
    offset += buf.length;
  }
  const json = Buffer.from(JSON.stringify(newHeader), "utf8");
  const payloadSize = 4 + json.length;
  const pad = (4 - (payloadSize % 4)) % 4;
  const paddedPayload = payloadSize + pad;
  const headerPickleSize = 4 + paddedPayload;
  const head = Buffer.alloc(16);
  head.writeUInt32LE(4, 0);
  head.writeUInt32LE(headerPickleSize, 4);
  head.writeUInt32LE(paddedPayload, 8);
  head.writeUInt32LE(json.length, 12);
  const fd = fs.openSync(outFile, "w");
  try {
    fs.writeSync(fd, head);
    fs.writeSync(fd, json);
    if (pad) fs.writeSync(fd, Buffer.alloc(pad));
    for (const { path: p } of entries) {
      fs.writeSync(fd, files.get(p));
    }
  } finally {
    fs.closeSync(fd);
  }
  return { size: fs.statSync(outFile).size, header: newHeader };
}

export function readAllFiles(file, parsed) {
  const map = new Map();
  for (const { path: p } of listFiles(parsed.header)) {
    map.set(p, readFileFromAsar(file, parsed, p));
  }
  return map;
}
