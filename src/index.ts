#!/usr/bin/env node
import { Command } from 'commander';
import pc from 'picocolors';
import open from 'open';
import crypto from 'crypto';

const BASE_URL = 'https://opsecforge.com';
const TOOLS_URL = `${BASE_URL}/tools`;

// ---- UUID Command ----
function generateUUID(count: number = 1): string[] {
  const uuids: string[] = [];
  for (let i = 0; i < count; i++) {
    uuids.push(crypto.randomUUID());
  }
  return uuids;
}

// ---- Hash Command ----
function generateHash(input: string, algorithm: string): string {
  const algoMap: Record<string, string> = {
    'sha256': 'sha256',
    'sha512': 'sha512',
    'md5': 'md5',
  };
  const normalized = algoMap[algorithm.toLowerCase()] || 'sha256';
  return crypto.createHash(normalized).update(input).digest('hex');
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// ---- Open URL ----
async function openTool(path: string) {
  await open(`${BASE_URL}${path}`);
  console.log(pc.green(`✓ Opening ${BASE_URL}${path}`));
}

// ---- CLI Setup ----
const program = new Command();

program
  .name('opsecforge')
  .description('Privacy-first developer tools CLI. All operations run locally — no data sent anywhere.')
  .version('1.0.0');

// ---- UUID ----
program
  .command('uuid')
  .description('Generate UUID v4 identifiers')
  .option('-c, --count <number>', 'Number of UUIDs to generate', '1')
  .option('-o, --open', 'Open the UUID Generator web tool')
  .action(async (options) => {
    const count = Math.min(Math.max(parseInt(options.count as string), 1), 100);
    if (options.open) {
      await openTool('/tools/uuid-generator');
      return;
    }
    const uuids = generateUUID(count);
    uuids.forEach(uuid => console.log(pc.cyan(uuid)));
    console.log(pc.dim(`\n${count} UUID(s) generated locally.`));
    console.log(pc.dim(`Open in browser: ${BASE_URL}/tools/uuid-generator`));
  });

// ---- Hash ----
program
  .command('hash')
  .description('Generate cryptographic hashes (SHA-256, SHA-512, MD5)')
  .argument('<text>', 'Text to hash')
  .option('-a, --algorithm <algo>', 'Hash algorithm: sha256, sha512, md5', 'sha256')
  .option('-o, --open', 'Open the Hash Generator web tool')
  .action(async (text: string, options) => {
    if (options.open) {
      await openTool('/tools/hash-generator');
      return;
    }
    const algo = options.algorithm.toLowerCase();
    if (!['sha256', 'sha512', 'md5'].includes(algo)) {
      console.error(pc.red('✗ Supported algorithms: sha256, sha512, md5'));
      process.exit(1);
    }
    const hash = generateHash(text, algo);
    console.log(pc.cyan(hash));
    console.log(pc.dim(`Algorithm: ${algo.toUpperCase()}`));
    console.log(pc.dim(`Open in browser: ${BASE_URL}/tools/hash-generator`));
  });

// ---- Password ----
program
  .command('password')
  .description('Generate a secure random password')
  .option('-l, --length <number>', 'Password length', '24')
  .option('-o, --open', 'Open the Password Generator web tool')
  .action(async (options) => {
    if (options.open) {
      await openTool('/tools/password-generator');
      return;
    }
    const length = Math.min(Math.max(parseInt(options.length as string), 8), 128);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars[array[i] % chars.length];
    }
    console.log(pc.cyan(password));
    console.log(pc.dim(`Length: ${length}`));
    console.log(pc.dim(`Open in browser: ${BASE_URL}/tools/password-generator`));
  });

// ---- Base64 ----
program
  .command('base64')
  .description('Encode or decode Base64 strings')
  .argument('<text>', 'Text to encode/decode')
  .option('-d, --decode', 'Decode Base64 instead of encoding')
  .option('-o, --open', 'Open the Base64 Converter web tool')
  .action(async (text: string, options) => {
    if (options.open) {
      await openTool('/tools/base64-converter');
      return;
    }
    if (options.decode) {
      try {
        const decoded = Buffer.from(text, 'base64').toString('utf-8');
        console.log(pc.cyan(decoded));
      } catch {
        console.error(pc.red('✗ Invalid Base64 input'));
        process.exit(1);
      }
    } else {
      const encoded = Buffer.from(text).toString('base64');
      console.log(pc.cyan(encoded));
    }
  });

// ---- URL Encode ----
program
  .command('url')
  .description('URL encode or decode a string')
  .argument('<text>', 'Text to URL encode/decode')
  .option('-d, --decode', 'Decode URL-encoded string')
  .option('-o, --open', 'Open the URL Encoder web tool')
  .action(async (text: string, options) => {
    if (options.open) {
      await openTool('/tools/url-encoder');
      return;
    }
    if (options.decode) {
      console.log(pc.cyan(decodeURIComponent(text)));
    } else {
      console.log(pc.cyan(encodeURIComponent(text)));
    }
  });

// ---- Open Web Tool ----
program
  .command('open')
  .description('Open a tool page in your browser')
  .argument('[tool]', 'Tool name (e.g., jwt-decoder, hash-generator)')
  .action(async (tool?: string) => {
    if (!tool) {
      console.log(pc.green(`\n🔒 OpsecForge CLI — Privacy-first Developer Tools\n`));
      console.log(pc.dim(`Visit: ${BASE_URL}`));
      console.log(pc.dim(`\nAvailable tools:`));
      console.log(pc.cyan(`  jwt-decoder      → ${BASE_URL}/tools/jwt-decoder`));
      console.log(pc.cyan(`  jwt-encoder      → ${BASE_URL}/tools/jwt-encoder`));
      console.log(pc.cyan(`  hash-generator   → ${BASE_URL}/tools/hash-generator`));
      console.log(pc.cyan(`  env-sanitizer    → ${BASE_URL}/tools/env-sanitizer`));
      console.log(pc.cyan(`  uuid-generator   → ${BASE_URL}/tools/uuid-generator`));
      console.log(pc.cyan(`  password-gen     → ${BASE_URL}/tools/password-generator`));
      console.log(pc.cyan(`  base64-converter → ${BASE_URL}/tools/base64-converter`));
      console.log(pc.cyan(`  url-encoder      → ${BASE_URL}/tools/url-encoder`));
      console.log(pc.dim(`\nRun: opsecforge open jwt-decoder`));
      return;
    }
    const toolMap: Record<string, string> = {
      'jwt-decoder': '/tools/jwt-decoder',
      'jwt-encoder': '/tools/jwt-encoder',
      'hash-generator': '/tools/hash-generator',
      'env-sanitizer': '/tools/env-sanitizer',
      'uuid-generator': '/tools/uuid-generator',
      'password-generator': '/tools/password-generator',
      'base64-converter': '/tools/base64-converter',
      'url-encoder': '/tools/url-encoder',
      'qr-generator': '/tools/qr-generator',
      'sql-formatter': '/tools/sql-formatter',
      'json-formatter': '/tools/json-formatter',
    };
    const path = toolMap[tool];
    if (!path) {
      console.error(pc.red(`✗ Unknown tool: ${tool}`));
      console.log(pc.dim(`Run: opsecforge open`));
      process.exit(1);
    }
    await openTool(path);
  });

program.parse();
